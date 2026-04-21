"use client";

import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { SignOutButton } from "@/components/sign-out-button";

export function SiteHeader() {
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 text-lg font-semibold tracking-tight text-ink"
          aria-label="FillMyMLS home"
        >
          <Image
            src="/brand-mark.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-xl shadow-sm"
            priority
          />
          <span className="hidden sm:inline">FillMyMLS</span>
        </Link>
        <nav
          className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-base font-medium text-slate-700"
          aria-label="Primary"
        >
          <Link className="min-h-[44px] min-w-[44px] px-1 py-2 hover:text-ink sm:min-w-0" href="/how-it-works">
            How it works
          </Link>
          <Link className="min-h-[44px] min-w-[44px] px-1 py-2 hover:text-ink sm:min-w-0" href="/pricing">
            Pricing
          </Link>
          {status === "loading" ? (
            <span className="px-2 py-2 text-slate-400">…</span>
          ) : session?.user ? (
            <>
              <Link
                className="min-h-[44px] min-w-[44px] px-1 py-2 hover:text-ink sm:min-w-0"
                href="/dashboard"
              >
                Dashboard
              </Link>
              <Link
                className="min-h-[44px] min-w-[44px] px-1 py-2 hover:text-ink sm:min-w-0"
                href="/settings/extension"
              >
                Extension
              </Link>
              <Link
                className="min-h-[44px] min-w-[44px] px-1 py-2 hover:text-ink sm:min-w-0"
                href="/settings/integrations"
              >
                Integrations
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link
                className="min-h-[44px] min-w-[44px] px-1 py-2 hover:text-ink sm:min-w-0"
                href="/login"
              >
                Log in
              </Link>
              <Link href="/register" className="btn-primary px-6 py-2 text-base sm:px-7">
                Start
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
