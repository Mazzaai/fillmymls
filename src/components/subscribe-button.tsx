"use client";

import { useState } from "react";

export function SubscribeButton() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onClick() {
    setPending(true);
    setMessage(null);
    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok) {
        setMessage(data.error || "Unable to start checkout.");
        setPending(false);
        return;
      }
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setMessage("Unexpected response from checkout.");
    } catch {
      setMessage("Network error starting checkout.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex w-full flex-col items-stretch gap-2 md:w-auto md:items-end">
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Starting checkout…" : "Subscribe ($99/mo)"}
      </button>
      {message ? <p className="text-xs text-rose-700">{message}</p> : null}
    </div>
  );
}
