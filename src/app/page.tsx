"use client";
import TokenSenderForm from "@/components/TokenSenderForm";
import { useAccount } from "wagmi";

export default function Home() {
  const { isConnected } = useAccount();
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      <main className="py-16 max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
            Multi-Token Sender
          </h1>
          <p className="text-base text-neutral-600 dark:text-neutral-400">
            Send tokens to multiple recipients in one transaction
          </p>
        </div>
        {(isConnected && <TokenSenderForm />) || (
          <div className="text-center">
            <p className="text-base text-neutral-600 dark:text-neutral-400">
              Please connect your wallet
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
