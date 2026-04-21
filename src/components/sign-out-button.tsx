"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
      className="min-h-[44px] px-2 text-base font-medium text-slate-600 hover:text-ink"
    >
      Sign out
    </button>
  );
}
