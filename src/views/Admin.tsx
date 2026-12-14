import { useEffect, useMemo, useState, type FormEvent } from "react";
import { LogOut, Lock, HandCoins, Users, Wallet, Clock } from "lucide-react";
import { FormInput } from "@/components/FormFields";
import { adminDemo } from "@/data/admin";
import {
  DONATION_STATUSES,
  STATUS_NOT_UPDATED,
  addSampleDonations,
  computeStats,
  formatDate,
  loadDonations,
  updateDonationStatus,
  type Donation,
  type DonationStatus,
} from "@/utils/donations";

const SESSION_KEY = "bwf_admin_demo_session";

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    setAuthed(window.sessionStorage.getItem(SESSION_KEY) === "1");
  }, []);

  if (!authed) return <Login onSuccess={() => setAuthed(true)} />;
  return (
    <Dashboard
      onLogout={() => {
        window.sessionStorage.removeItem(SESSION_KEY);
        setAuthed(false);
      }}
    />
  );
}

function Login({ onSuccess }: { onSuccess: () => void }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (user.trim() === adminDemo.username && pass === adminDemo.password) {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      onSuccess();
    } else {
      setError("Incorrect username or password.");
    }
  }

  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="container-site">
        <form onSubmit={submit} noValidate className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-lg ring-1 ring-neutral-100 sm:p-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-center text-2xl font-bold text-primary sm:text-3xl">Admin Login</h1>
          <div className="mt-6 space-y-5">
            <FormInput label="Username" autoComplete="username" value={user} onChange={(e) => setUser(e.target.value)} />
            <FormInput label="Password" type="password" autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} />
          </div>
          {error && (
            <p role="alert" className="mt-4 rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-primary">{error}</p>
          )}
          <button type="submit" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-secondary px-8 py-3.5 text-base font-bold text-white transition-colors duration-300 hover:bg-primary">
            Sign In
          </button>
          <p className="mt-5 rounded-xl bg-gold/15 px-4 py-3 text-xs font-semibold text-primary">
            Demo access only — this login runs in the browser and is not secure. Do not use it for real donor data.
          </p>
        </form>
      </div>
    </section>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [list, setList] = useState<Donation[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [savedId, setSavedId] = useState("");

  const refresh = () => setList(loadDonations());
  useEffect(refresh, []);

  const stats = computeStats(list);
  const shown = useMemo(
    () =>
      list.filter((d) => {
        if (query.trim() && !d.id.toUpperCase().includes(query.trim().toUpperCase())) return false;
        if (filter === "All") return true;
        if (filter === STATUS_NOT_UPDATED) return d.status === null;
        return d.status === filter;
      }),
    [list, query, filter],
  );

  function changeStatus(id: string, status: DonationStatus) {
    if (updateDonationStatus(id, status)) {
      refresh();
      setSavedId(id);
      window.setTimeout(() => setSavedId(""), 2000);
    }
  }

  const cards = [
    { icon: HandCoins, label: "Total Donations", value: stats.totalDonations.toLocaleString() },
    { icon: Users, label: "Total Donors", value: stats.totalDonors.toLocaleString() },
    { icon: Wallet, label: "Total Donation Amount", value: `PKR ${stats.totalAmount.toLocaleString()}` },
    { icon: Clock, label: "Recent Donations (7 days)", value: stats.recent.toLocaleString() },
  ];

  const selectCls =
    "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base text-charcoal focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/30";

  return (
    <section className="bg-cream py-12 sm:py-16">
      <div className="container-site">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-3xl font-bold text-primary sm:text-4xl">Foundation Admin Dashboard</h1>
          <button type="button" onClick={onLogout} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-secondary bg-white px-6 py-2.5 text-base font-bold text-secondary transition-colors hover:bg-secondary hover:text-white">
            <LogOut className="h-5 w-5" aria-hidden="true" />
            Log Out
          </button>
        </div>
        <p className="mt-4 rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-primary">
          Demo dashboard: it shows donations saved in this browser only. Status changes here appear on the Track Your Donation page in this same browser.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c.label} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-white">
                <c.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mt-4 text-sm font-semibold">{c.label}</p>
              <p className="mt-1 font-heading text-2xl font-bold text-primary">{c.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-neutral-100 sm:p-8">
          <h2 className="text-2xl font-bold text-primary">Recent Donations</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <FormInput label="Search by Receipt ID" placeholder="e.g. BWF-DEMO-1234" value={query} onChange={(e) => setQuery(e.target.value)} />
            <div>
              <label htmlFor="status-filter" className="mb-2 block text-sm font-semibold text-charcoal">Filter by Status</label>
              <select id="status-filter" value={filter} onChange={(e) => setFilter(e.target.value)} className={selectCls}>
                {["All", ...DONATION_STATUSES, STATUS_NOT_UPDATED].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {list.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-cream p-8 text-center">
              <p className="text-lg font-semibold text-primary">No donation records available yet.</p>
              <button type="button" onClick={() => { addSampleDonations(); refresh(); }} className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full border-2 border-secondary bg-white px-6 py-2.5 text-sm font-bold text-secondary transition-colors hover:bg-secondary hover:text-white">
                Add 2 sample demo records
              </button>
            </div>
          ) : shown.length === 0 ? (
            <p className="mt-8 rounded-2xl bg-cream p-8 text-center font-semibold text-primary">No donations match your search.</p>
          ) : (
            <>
              {/* Desktop table */}
              <div className="mt-6 hidden lg:block">
                <table className="w-full text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-neutral-200 text-sm text-primary">
                      {["Receipt ID", "Donor Name", "Donation Type", "Amount (PKR)", "Donation Date", "Status"].map((h) => (
                        <th key={h} className="px-3 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((d) => (
                      <tr key={d.id} className="border-b border-neutral-100">
                        <td className="px-3 py-3 font-semibold text-charcoal">
                          {d.id}
                          {d.demo && <span className="ml-2 rounded-full bg-gold/20 px-2 py-0.5 text-xs font-bold text-primary">Sample</span>}
                        </td>
                        <td className="px-3 py-3">{d.name || "—"}</td>
                        <td className="px-3 py-3">{d.type || "—"}</td>
                        <td className="px-3 py-3">{d.amount.toLocaleString()}</td>
                        <td className="px-3 py-3">{formatDate(d.createdAt)}</td>
                        <td className="px-3 py-3"><StatusSelect d={d} onChange={changeStatus} saved={savedId === d.id} cls={selectCls} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Mobile cards */}
              <ul className="mt-6 space-y-4 lg:hidden">
                {shown.map((d) => (
                  <li key={d.id} className="rounded-2xl bg-cream p-5">
                    <p className="font-bold text-primary">
                      {d.id}
                      {d.demo && <span className="ml-2 rounded-full bg-gold/20 px-2 py-0.5 text-xs font-bold text-primary">Sample</span>}
                    </p>
                    <dl className="mt-3 space-y-1.5 text-[15px]">
                      {[["Donor", d.name || "—"], ["Type", d.type || "—"], ["Amount", `PKR ${d.amount.toLocaleString()}`], ["Date", formatDate(d.createdAt)]].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4">
                          <dt className="font-semibold text-primary">{k}</dt>
                          <dd className="text-right text-charcoal">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-4"><StatusSelect d={d} onChange={changeStatus} saved={savedId === d.id} cls={selectCls} /></div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function StatusSelect({ d, onChange, saved, cls }: { d: Donation; onChange: (id: string, s: DonationStatus) => void; saved: boolean; cls: string }) {
  return (
    <div>
      <select
        aria-label={`Status for ${d.id}`}
        value={d.status ?? ""}
        onChange={(e) => e.target.value && onChange(d.id, e.target.value as DonationStatus)}
        className={cls}
      >
        {!d.status && <option value="">{STATUS_NOT_UPDATED}</option>}
        {DONATION_STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      {saved && <p className="mt-1 text-xs font-semibold text-secondary" role="status">Saved</p>}
    </div>
  );
}
