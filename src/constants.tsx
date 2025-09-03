interface ContractsConfig {
  [chainId: number]: {
    tsender: string;
    // Other contract addresses if needed
  };
}

// Map chain IDs to deployed tsender contract addresses
export const chainsToTsSender: ContractsConfig = {
  31337: { // Example: Anvil local network
    tsender: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  },
  1: { // Example: Ethereum Mainnet
    tsender: "0x...",
  },
  // Add other supported chains
};

// Standard ERC20 ABI (partial example)
export const erc20Abi = [
  { constant: true, inputs: [{ name: "_owner", type: "address" }, { name: "_spender", type: "address" }], name: "allowance", outputs: [{ name: "remaining", type: "uint256" }], type: "function" },
  { constant: false, inputs: [{ name: "_spender", type: "address" }, { name: "_value", type: "uint256" }], name: "approve", outputs: [{ name: "success", type: "bool" }], type: "function" },
  // ... other ERC20 functions
] as const; // Using 'as const' for better type inference with wagmi/viem

// ABI for the tsender contract (partial example)
export const tsenderAbi = [
  { type: "function", name: "airdropERC20", inputs: [/*...*/], outputs: [], stateMutability: "payable" },
  // ... other tsender functions
] as const;