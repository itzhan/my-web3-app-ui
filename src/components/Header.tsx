"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import React from "react";

type HeaderProps = {
  title?: string;
  right?: React.ReactNode;
  sticky?: boolean;
  className?: string;
  showConnectButton?: boolean;
};

export default function Header({
  title = "TSender",
  right,
  showConnectButton = true,
}: HeaderProps) {
  return (
    <header
      className={[
        "w-full border-b border-neutral-200 bg-white/70 backdrop-blur h-15"
      ]
        .filter(Boolean)
        .join(" ")}
   >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-neutral-900">
          {title}
        </Link>
        <div className="flex items-center gap-3">
          {right ?? (showConnectButton ? <ConnectButton /> : null)}
        </div>
      </div>
    </header>
  );
}
