import { useState } from "react";
import { Lock } from "lucide-react";
import { adminFetch } from "@/lib/api";
import { toast } from "sonner";

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem("espa_admin_token") || "");
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [vip, setVip] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadAll = async (t) => {
    setLoading(true);
    try {
      const [b, v, s] = await Promise.all([
        adminFetch("/admin/bookings", t),
        adminFetch("/admin/vip-signups", t),
        adminFetch("/admin/stats", t),
      ]);
      setBookings(b); setVip(v); setStats(s);
      setAuthed(true);
      localStorage.setItem("espa_admin_token", t);
    } catch {
      toast.error("Invalid token");
      setAuthed(false);
    } finally {
      setLoading(false);
    }
  };

  const onLogin = (e) => {
    e.preventDefault();
    if (!token) return;
    loadAll(token);
  };

  if (!authed) {
    return (
      <div data-testid="admin-login" className="min-h-screen bg-warm flex items-center justify-center px-6">
        <form onSubmit={onLogin} className="w-full max-w-sm bg-white border border-ivory p-10">
          <Lock className="w-6 h-6 text-gold" />
          <h1 className="mt-4 font-display text-3xl text-charcoal">Admin</h1>
          <p className="mt-2 text-sm text-charcoal/60">Enter your admin token to view submissions.</p>
          <input
            data-testid="admin-token-input"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            type="password"
            placeholder="Admin token"
            className="mt-6 w-full bg-transparent border-b border-charcoal/15 focus:border-gold outline-none py-3"
          />
          <button
            data-testid="admin-login-button"
            type="submit"
            disabled={loading}
            className="mt-6 w-full px-6 py-3 bg-charcoal text-warm hover:bg-gold transition-colors text-sm rounded-sm disabled:opacity-60"
          >
            {loading ? "…" : "Enter"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div data-testid="admin-page" className="min-h-screen bg-warm">
      <header className="border-b border-ivory bg-white">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="font-display text-2xl text-charcoal">E Spa Nails · Admin</div>
          <button
            onClick={() => { localStorage.removeItem("espa_admin_token"); setAuthed(false); setToken(""); }}
            data-testid="admin-logout"
            className="text-sm text-charcoal/60 hover:text-gold"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {stats && (
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <Stat label="Booking Requests" value={stats.bookings} />
            <Stat label="VIP Signups" value={stats.vip_signups} />
          </div>
        )}

        <div className="flex gap-2 border-b border-ivory">
          <TabBtn active={tab === "bookings"} onClick={() => setTab("bookings")} testId="tab-bookings">
            Bookings ({bookings.length})
          </TabBtn>
          <TabBtn active={tab === "vip"} onClick={() => setTab("vip")} testId="tab-vip">
            VIP Signups ({vip.length})
          </TabBtn>
        </div>

        <div className="mt-8">
          {tab === "bookings" ? (
            <Table
              testId="bookings-table"
              cols={["Date", "Name", "Phone", "Email", "Service", "When", "Notes"]}
              rows={bookings.map((b) => [
                fmt(b.created_at), b.name, b.phone, b.email || "—", b.service,
                [b.preferred_date, b.preferred_time].filter(Boolean).join(" ") || "—",
                b.notes || "—",
              ])}
            />
          ) : (
            <Table
              testId="vip-table"
              cols={["Date", "Name", "Phone", "Email", "Source"]}
              rows={vip.map((s) => [fmt(s.created_at), s.name || "—", s.phone || "—", s.email || "—", s.source || "—"])}
            />
          )}
        </div>
      </main>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white border border-ivory p-6">
      <div className="overline">{label}</div>
      <div className="mt-2 font-display text-4xl text-charcoal">{value}</div>
    </div>
  );
}

function TabBtn({ active, onClick, children, testId }) {
  return (
    <button
      data-testid={testId}
      onClick={onClick}
      className={`px-5 py-3 text-sm tracking-wide border-b-2 -mb-px ${
        active ? "border-gold text-charcoal" : "border-transparent text-charcoal/55 hover:text-charcoal"
      }`}
    >
      {children}
    </button>
  );
}

function Table({ cols, rows, testId }) {
  if (!rows.length) {
    return <div className="bg-white border border-ivory p-8 text-center text-charcoal/55">No entries yet.</div>;
  }
  return (
    <div data-testid={testId} className="overflow-x-auto bg-white border border-ivory">
      <table className="w-full text-sm">
        <thead className="bg-ivory/60">
          <tr>
            {cols.map((c) => (
              <th key={c} className="text-left px-4 py-3 text-xs uppercase tracking-widest text-charcoal/60">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-ivory">
              {r.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-charcoal/85 align-top">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function fmt(iso) {
  if (!iso) return "—";
  try { return new Date(iso).toLocaleString(); } catch { return iso; }
}
