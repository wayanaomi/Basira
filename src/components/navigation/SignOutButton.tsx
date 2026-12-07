"use client";

import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

export function SignOutButton({ className, label = "Log out" }: { className?: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => signOut({ redirectTo: "/" })}
      className={cn("block", className)}
    >
      {label}
    </button>
  );
}
