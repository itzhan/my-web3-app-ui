"use client";

import { useEffect, useMemo, useState } from "react";
import { chainsToTsSender, erc20Abi } from "@/constants";
import { useChainId, useConfig, useAccount, useWriteContract } from "wagmi";
import { readContract } from "wagmi/actions";
import { calculateTotalAmount } from "@/utils/calculateTotal";
import { waitForTransactionReceipt } from "wagmi/actions";

interface TransactionDetails {
  tokenName: string;
  amountWei: string;
  amountTokens: string;
}

export default function TokenSenderForm() {
  const [tokenAddress, setTokenAddress] = useState("");
  const [recipients, setRecipients] = useState("");
  const [amounts, setAmounts] = useState("");
  const [transactionDetails, setTransactionDetails] =
    useState<TransactionDetails>({
      tokenName: "",
      amountWei: "",
      amountTokens: "",
    });

  const totalAmount = useMemo(() => {
    return calculateTotalAmount(amounts);
  }, [amounts]);

  const account = useAccount();
  const chainId = useChainId();
  const config = useConfig();
  const {
    data: hash,
    isPending,
    error,
    writeContractAsync,
  } = useWriteContract();

  // mount localStorge
  useEffect(() => {
    const savedAddress = localStorage.getItem('tSenderTokenAddress');
    const savedRecipients = localStorage.getItem('tSenderRecipients');
    const savedAmounts = localStorage.getItem('tSenderAmounts');
    if (savedAddress) {
      setTokenAddress(savedAddress);
    }
    if (savedRecipients) {
      setRecipients(savedRecipients);
    }
    if (savedAmounts) {
      setAmounts(savedAmounts);
    }
  }, []);

  // update localStorge
  useEffect(() => {
    localStorage.setItem('tSenderTokenAddress', tokenAddress);
  }, [tokenAddress])
  useEffect(() => {
    localStorage.setItem('tSenderRecipients', recipients);
  }, [recipients])
  useEffect(() => {
    localStorage.setItem('tSenderAmounts', amounts);
  }, [amounts])

  

  function parseWeiListToBigIntTotal(input: string): bigint {
    const parts = input
      .split(/[\,\n]/)
      .map((p) => p.trim())
      .filter(Boolean);
    return parts.reduce((acc, part) => {
      try {
        return acc + BigInt(part);
      } catch {
        return acc;
      }
    }, 0n);
  }
  
  async function executeAirDrop(tSenderAddress: string, totalAmount: string) {
    // 执行空投函数
    const recipientAddresses = recipients // Assuming 'recipients' is a string like "addr1, addr2\naddr3"
      .split(/[, \n]+/) // Split by comma, space, or newline
      .map((addr) => addr.trim()) // Remove whitespace
      .filter((addr) => addr !== "") // Remove empty entries
      .map((addr) => addr as `0x${string}`); // Cast to address type

    const transferAmounts = amounts // Assuming 'amounts' is a string like "10, 20\n30"
      .split(/[, \n]+/)
      .map((amt) => amt.trim())
      .filter((amt) => amt !== "")
      .map((amount) => BigInt(amount)); // Convert amounts to BigInt
    return await writeContractAsync({
      abi: erc20Abi,
      address: tSenderAddress as `0x${string}`,
      functionName: "airdropERC20",
      args: [
        tokenAddress as `0x${string}`,
        recipientAddresses,
        transferAmounts,
      ],
    });
  }

  async function handleSubmit() {
    const tSenderAddress = chainsToTsSender[chainId]?.tsender as
      | `0x${string}`
      | undefined;
    if (!account.address) {
      alert("Please connect your wallet");
      return;
    }
    if (!tSenderAddress) {
      alert(
        "TSender contract not found for the connected network. Please switch networks."
      );
      return;
    }
    if (!tokenAddress || !/^0x[a-fA-F0-9]{40}$/.test(tokenAddress)) {
      alert("Please enter a valid ERC20 token address (0x...).");
      return;
    }

    try {
      // 读取合约结果
      const approveAmount = (await readContract(config, {
        abi: erc20Abi,
        address: tokenAddress as `0x${string}`, // The address of the ERC20 token contract
        functionName: "allowance",
        args: [account.address as `0x${string}`, tSenderAddress], // Arguments: owner, spender
      })) as bigint;

      const totalAmountWei = parseWeiListToBigIntTotal(amounts);
      if (approveAmount < totalAmountWei) {
        // 调用approve函数
        const approveHash = await writeContractAsync({
          abi: erc20Abi,
          address: tokenAddress as `0x${string}`,
          functionName: "approve",
          args: [tSenderAddress, totalAmountWei],
        });
        // 等待区块链计算结果
        const approvalReceipt = await waitForTransactionReceipt(config, {
          hash: approveHash,
        });
        if (approvalReceipt.status == "success") {
          executeAirDrop(tSenderAddress, amounts);
        }
      } else {
        executeAirDrop(tSenderAddress, amounts);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to read allowance");
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div
        className="bg-white dark:bg-neutral-900 rounded-2xl
        border-4 border-blue-400 p-6 font-mono
        transition-all duration-300
        shadow-[0_0_20px_rgba(96,165,250,0.3)]
        focus-within:border-blue-500 focus-within:shadow-[0_0_40px_rgba(96,165,250,0.6)]"
      >
        <h2 className="text-xl font-bold mb-6 text-center text-neutral-900 dark:text-white" >
          TOKEN SENDER
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Token Address */}
          <div className="space-y-2">
            <label
              htmlFor="tokenAddress"
              className="block text-sm font-semibold text-neutral-900 dark:text-white"
            >
              TOKEN ADDRESS
            </label>
            <input
              id="tokenAddress"
              type="text"
              value={tokenAddress}
              onChange={(e) => setTokenAddress(e.target.value)}
              placeholder="0x..."
              className="w-full px-4 py-3 border-2 border-neutral-800 rounded-xl bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-500 focus:ring-2 focus:ring-gray-400 focus:border-gray-500 transition-colors duration-200 font-mono focus:outline-none"
            />
          </div>

          {/* Recipients */}
          <div className="space-y-2">
            <label
              htmlFor="recipients"
              className="block text-sm font-semibold text-neutral-900 dark:text-white"
            >
              RECIPIENTS (comma or newline separated)
            </label>
            <textarea
              id="recipients"
              value={recipients}
              onChange={(e) => setRecipients(e.target.value)}
              placeholder="0x123..., 0x456...&#10;or one per line"
              rows={4}
              className="w-full px-4 py-3 border-2 border-neutral-800 rounded-xl bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-500 focus:ring-2 focus:ring-gray-400 focus:border-gray-500 transition-colors duration-200 font-mono resize-vertical focus:outline-none"
            />
          </div>

          {/* Amounts */}
          <div className="space-y-2">
            <label
              htmlFor="amounts"
              className="block text-sm font-semibold text-neutral-900 dark:text-white"
            >
              AMOUNTS (wei; comma or newline separated)
            </label>
            <textarea
              id="amounts"
              value={amounts}
              onChange={(e) => setAmounts(e.target.value)}
              placeholder="1000000000000000000, 2000000000000000000&#10;or one per line"
              rows={4}
              className="w-full px-4 py-3 border-2 border-neutral-800 rounded-xl bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-500 focus:ring-2 focus:ring-gray-400 focus:border-gray-500 transition-colors duration-200 font-mono resize-vertical focus:outline-none"
            />
          </div>
        </form>

        {/* Transaction Details Summary */}
        <div className="mt-8 p-4 bg-neutral-100 dark:bg-neutral-800 rounded-xl border-2 border-neutral-300 dark:border-neutral-600">
          <h3 className="text-lg font-bold mb-4 text-neutral-900 dark:text-white flex items-center gap-2">
            TRANSACTION DETAILS
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-neutral-600 dark:text-neutral-400">
                Token Name:
              </span>
              <span className="font-semibold text-neutral-900 dark:text-white">
                {transactionDetails.tokenName || "---"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-neutral-600 dark:text-neutral-400">
                Total Amount (wei):
              </span>
              <span className="font-semibold text-neutral-900 dark:text-white">
                {calculateTotalAmount(amounts) || "---"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-neutral-600 dark:text-neutral-400">
                Total Amount (tokens):
              </span>
              <span className="font-semibold text-neutral-900 dark:text-white">
                {transactionDetails.amountTokens || "---"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-neutral-600 dark:text-neutral-400">
                Recipients:
              </span>
              <span className="font-semibold text-neutral-900 dark:text-white">
                {recipients.split(/[,\n]/).filter((r) => r.trim()).length ||
                  "0"}
              </span>
            </div>
          </div>
        </div>

        {/* Send Button */}
        <button
          disabled={isPending}
          type="submit"
          onClick={handleSubmit}
          className="w-full mt-6 px-6 py-4 bg-blue-900 text-white font-bold rounded-2xl
                   shadow-[8px_8px_16px_rgba(0,0,0,0.3),-8px_-8px_16px_rgba(255,255,255,0.1)]
                   border border-blue-700
                   transition-all duration-150 ease-in-out
                   hover:shadow-[6px_6px_12px_rgba(0,0,0,0.4),-6px_-6px_12px_rgba(255,255,255,0.15)]
                   hover:bg-blue-800
                   active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.4),inset_-4px_-4px_8px_rgba(255,255,255,0.1)]
                   active:scale-98 active:bg-blue-950
                   focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
        >
          {isPending ? "SENDING..." : "SEND TOKENS"}
        </button>
      </div>
    </div>
  );
}
