import type { MlsConnection } from "@prisma/client";
import { saveMlsConnection } from "@/actions/mls-connection";
import { MLS_VENDOR_OPTIONS } from "@/lib/mls-vendors";

type Props = {
  connection?: MlsConnection;
  heading?: string;
};

export function MlsConnectionForm({ connection, heading }: Props) {
  const isEdit = Boolean(connection);

  return (
    <div className="card">
      {heading ? <h2 className="text-2xl font-semibold text-ink">{heading}</h2> : null}
      <p className="mt-2 text-base text-slate-600">
        This does not store MLS passwords or API secrets. Those belong in secure environment
        variables once your broker and vendor approve access.
      </p>

      <form action={saveMlsConnection} className="mt-8 space-y-6">
        {connection ? <input type="hidden" name="id" value={connection.id} /> : null}

        <label className="label-easy">
          Vendor / API path
          <select
            name="vendor"
            className="input-easy"
            defaultValue={connection?.vendor ?? "unknown"}
            required
          >
            {MLS_VENDOR_OPTIONS.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        </label>

        <label className="label-easy">
          Short label (you will see this in your dashboard)
          <input
            className="input-easy"
            name="label"
            placeholder='e.g. "Las Vegas REALTORS MLS"'
            defaultValue={connection?.label ?? ""}
            required
            minLength={2}
          />
        </label>

        <div className="grid gap-6 md:grid-cols-2">
          <label className="label-easy">
            MLS or board name (optional)
            <input
              className="input-easy"
              name="mlsOrBoardName"
              placeholder="Official name helps our onboarding team"
              defaultValue={connection?.mlsOrBoardName ?? ""}
            />
          </label>
          <label className="label-easy">
            State / region (optional)
            <input
              className="input-easy"
              name="stateOrRegion"
              placeholder="NV, multi-state, etc."
              defaultValue={connection?.stateOrRegion ?? ""}
            />
          </label>
        </div>

        <label className="label-easy">
          MLS software you click through today (optional)
          <input
            className="input-easy"
            name="origSystemName"
            placeholder="Matrix, Flexmls, Paragon, Rapattoni…"
            defaultValue={connection?.origSystemName ?? ""}
          />
        </label>

        <label className="label-easy">
          Tech or compliance contact email (optional)
          <input
            className="input-easy"
            name="contactEmail"
            type="email"
            autoComplete="email"
            placeholder="person@brokerage.com"
            defaultValue={connection?.contactEmail ?? ""}
          />
        </label>

        <label className="label-easy">
          Notes for FillMyMLS onboarding (optional)
          <textarea
            className="input-easy min-h-[120px]"
            name="notes"
            placeholder="Deadlines, data share agreements in progress, who introduced you to the MLS…"
            defaultValue={connection?.notes ?? ""}
          />
        </label>

        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-primary px-8">
            {isEdit ? "Save changes" : "Save MLS vendor profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
