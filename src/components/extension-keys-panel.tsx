"use client";

import { useState, useTransition } from "react";
import { createExtensionApiKey, revokeExtensionApiKey } from "@/actions/extension-api-key";

type KeyRow = {
  id: string;
  name: string;
  keyPrefix: string;
  createdAt: string;
  lastUsedAt: string | null;
};

export function ExtensionKeysPanel({ keys }: { keys: KeyRow[] }) {
  const [name, setName] = useState("Browser extension");
  const [onceToken, setOnceToken] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <div className="space-y-8">
      {onceToken ? (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-6 py-5 text-base text-emerald-950">
          <p className="font-semibold text-ink">Copy this key now — it will not be shown again.</p>
          <pre className="mt-3 overflow-x-auto rounded-2xl bg-white p-4 font-mono text-sm text-ink shadow-inner">
            {onceToken}
          </pre>
          <button
            type="button"
            className="btn-primary mt-4 px-6"
            onClick={async () => {
              await navigator.clipboard.writeText(onceToken);
            }}
          >
            Copy to clipboard
          </button>
          <button type="button" className="btn-secondary ml-3 mt-4 px-6" onClick={() => setOnceToken(null)}>
            Done
          </button>
        </div>
      ) : null}

      <section className="card">
        <h2 className="text-xl font-semibold text-ink">Create a new API key</h2>
        <p className="mt-2 text-base text-slate-600">
          Paste the key into the browser extension (or any HTTPS client). Keys are stored hashed; we
          never keep the raw value after this screen.
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end">
          <label className="label-easy flex-1">
            Label
            <input
              className="input-easy"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={80}
              autoComplete="off"
            />
          </label>
          <button
            type="button"
            className="btn-primary px-8"
            disabled={pending}
            onClick={() => {
              startTransition(async () => {
                const r = await createExtensionApiKey(name);
                if (r.ok) setOnceToken(r.plainToken);
              });
            }}
          >
            {pending ? "Creating…" : "Create key"}
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-ink">Active keys</h2>
        {keys.length === 0 ? (
          <p className="text-base text-slate-600">No keys yet. Create one to use the extension.</p>
        ) : (
          <ul className="space-y-3">
            {keys.map((k) => (
              <li
                key={k.id}
                className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-lg font-semibold text-ink">{k.name}</p>
                  <p className="text-base text-slate-600">
                    {k.keyPrefix}… · created {k.createdAt}
                    {k.lastUsedAt ? ` · last used ${k.lastUsedAt}` : ""}
                  </p>
                </div>
                <form action={revokeExtensionApiKey.bind(null, k.id)}>
                  <button
                    type="submit"
                    className="btn-secondary border-rose-200 px-6 text-rose-900 hover:bg-rose-50"
                  >
                    Revoke
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
