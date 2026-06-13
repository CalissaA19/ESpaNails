import { useState } from "react";
import { Gift, Sparkles, Calendar, Star } from "lucide-react";
import { toast } from "sonner";
import { createVIPSignup } from "@/lib/api";

const perks = [
  { icon: Gift, title: "Birthday Reward", desc: "A special treat on your big day." },
  { icon: Sparkles, title: "Exclusive Promotions", desc: "Members-only specials throughout the year." },
  { icon: Calendar, title: "Seasonal Inspiration", desc: "First look at trends, colors & designs." },
  { icon: Star, title: "Early Access", desc: "Priority booking for new launches." },
];

export default function VIPMembership() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.email && !form.phone) {
      toast.error("Please share an email or phone to join.");
      return;
    }
    setLoading(true);
    try {
      await createVIPSignup({ ...form, source: "vip_section" });
      toast.success("Welcome to the E Spa VIP Club ✨");
      setForm({ name: "", email: "", phone: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="vip" data-testid="vip-section" className="py-24 md:py-32 bg-ivory/60">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-6">
          <span className="overline">Members Only</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-charcoal">
            Join The <em className="text-gold not-italic">E Spa VIP Club</em>
          </h2>
          <p className="mt-6 text-base md:text-lg text-charcoal/70 leading-relaxed max-w-md">
            A small token of thanks to the guests who make our salon what it is.
            Receive thoughtful perks, early access, and a little something for your
            birthday.
          </p>

          <ul className="mt-10 grid sm:grid-cols-2 gap-6">
            {perks.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.title} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 border border-gold/40 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <div className="font-display text-lg text-charcoal">{p.title}</div>
                    <div className="mt-1 text-sm text-charcoal/65 leading-relaxed">{p.desc}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:pl-10">
          <form
            data-testid="vip-form"
            onSubmit={onSubmit}
            className="bg-white border border-ivory p-8 md:p-10 space-y-5"
          >
            <div className="font-display text-2xl text-charcoal">Become A Member</div>
            <p className="text-sm text-charcoal/60">Free to join. No spam, ever.</p>

            <div>
              <label className="text-xs uppercase tracking-widest text-charcoal/60">Name</label>
              <input
                data-testid="vip-name-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full bg-transparent border-b border-charcoal/15 focus:border-gold outline-none py-3 text-charcoal"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-charcoal/60">Email</label>
              <input
                data-testid="vip-email-input"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full bg-transparent border-b border-charcoal/15 focus:border-gold outline-none py-3 text-charcoal"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-charcoal/60">Phone</label>
              <input
                data-testid="vip-phone-input"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-2 w-full bg-transparent border-b border-charcoal/15 focus:border-gold outline-none py-3 text-charcoal"
                placeholder="(___) ___-____"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              data-testid="vip-submit-button"
              className="w-full mt-4 px-8 py-4 bg-gold text-white hover:bg-gold-dark transition-colors rounded-sm tracking-wide text-sm font-medium disabled:opacity-60"
            >
              {loading ? "Joining…" : "Join The VIP Club"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
