"use client";

import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { SignOutButton } from "@/components/sign-out-button";

export function SiteHeader() {
  const { data: session, status } = useSession();

  return (
    <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-ink"
          aria-label="FillMyMLS home"
        >
          <Image
            src="/brand-mark.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg"
            priority
          />
          FillMyMLS
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700">
          <Link href="/how-it-works" className="hover:text-ink">
            How filling works
          </Link>
          <Link href="/pricing" className="hover:text-ink">
            Pricing
          </Link>
          {status === "loading" ? (
            <span className="text-slate-400">…</span>
          ) : session?.user ? (
            <>
              <Link href="/dashboard" className="hover:text-ink">
                Dashboard
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-ink">
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-accent px-4 py-2 text-white shadow-sm hover:bg-blue-600"
              >
                Start
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
