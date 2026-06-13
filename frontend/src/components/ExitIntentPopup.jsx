import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { createVIPSignup } from "@/lib/api";

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("espa_exit_seen")) return;

    const onLeave = (e) => {
      if (e.clientY <= 0) {
        setShow(true);
        sessionStorage.setItem("espa_exit_seen", "1");
        window.removeEventListener("mouseout", onLeave);
        window.clearTimeout(fallback);
      }
    };
    // mobile fallback after 25s if no exit intent
    const fallback = window.setTimeout(() => {
      if (!sessionStorage.getItem("espa_exit_seen")) {
        setShow(true);
        sessionStorage.setItem("espa_exit_seen", "1");
      }
    }, 25000);

    window.addEventListener("mouseout", onLeave);
    return () => {
      window.removeEventListener("mouseout", onLeave);
      window.clearTimeout(fallback);
    };
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!phone) {
      toast.error("Please enter your phone number.");
      return;
    }
    setLoading(true);
    try {
      await createVIPSignup({ phone, source: "exit_intent" });
      setSubmitted(true);
      toast.success("Your 10% off offer is on its way!");
    } catch {
      toast.error("Couldn't save. Try again?");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div
      data-testid="exit-intent-popup"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-up"
    >
      <div className="relative max-w-md w-full bg-warm border border-gold/40 p-8 md:p-10 shadow-2xl">
        <button
          data-testid="exit-popup-close"
          onClick={() => setShow(false)}
          aria-label="Close"
          className="absolute top-4 right-4 text-charcoal/50 hover:text-charcoal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="overline text-gold">You&apos;re In</div>
            <h3 className="mt-4 font-display text-3xl text-charcoal">
              See you <em className="text-gold not-italic">soon</em>
            </h3>
            <p className="mt-4 text-charcoal/70">
              We&apos;ll text your 10% off offer shortly. Can&apos;t wait to pamper you.
            </p>
          </div>
        ) : (
          <>
            <span className="overline">Wait! A Gift For You</span>
            <h3 className="mt-3 font-display text-3xl md:text-4xl leading-tight text-charcoal">
              Enjoy <em className="text-gold not-italic">10% Off</em><br />Your First Visit
            </h3>
            <p className="mt-4 text-sm text-charcoal/70 leading-relaxed">
              Enter your phone number and we&apos;ll send your offer directly.
            </p>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <input
                data-testid="exit-popup-phone-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(___) ___-____"
                className="w-full bg-transparent border-b border-charcoal/20 focus:border-gold outline-none py-3 text-charcoal"
              />
              <button
                type="submit"
                disabled={loading}
                data-testid="exit-popup-submit"
                className="w-full px-8 py-4 bg-gold text-white hover:bg-gold-dark transition-colors rounded-sm text-sm font-medium tracking-wide disabled:opacity-60"
              >
                {loading ? "Sending…" : "Claim My 10% Off"}
              </button>
              <p className="text-[11px] text-center text-charcoal/45">
                New clients only. No spam, ever.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
