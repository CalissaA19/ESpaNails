import { useState } from "react";
import { Phone } from "lucide-react";
import { toast } from "sonner";
import { createBooking } from "@/lib/api";
import { SALON, SERVICES } from "@/data/content";

const SERVICE_OPTIONS = SERVICES.map((s) => s.title).concat(["Other / Not Sure"]);

export default function Booking() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", service: SERVICE_OPTIONS[0],
    preferred_date: "", preferred_time: "", notes: "",
  });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service) {
      toast.error("Please fill in your name, phone, and service.");
      return;
    }
    setLoading(true);
    try {
      await createBooking(form);
      toast.success("Booking request received — we'll be in touch soon!");
      setForm({
        name: "", phone: "", email: "", service: SERVICE_OPTIONS[0],
        preferred_date: "", preferred_time: "", notes: "",
      });
    } catch {
      toast.error("Couldn't submit. Please try again or call us.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" data-testid="booking-section" className="py-24 md:py-32 bg-charcoal text-warm relative overflow-hidden">
      <div className="absolute inset-0 grain opacity-[0.05] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 relative grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="overline text-gold">Reserve Your Time</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-warm">
            Ready For Your<br />Next <em className="text-gold not-italic">Appointment?</em>
          </h2>
          <p className="mt-6 text-base md:text-lg text-warm/70 leading-relaxed max-w-md">
            Treat yourself to beautiful nails and a relaxing experience. Fill out
            the form and our team will confirm your booking shortly.
          </p>

          <div className="mt-10 space-y-5 border-t border-warm/15 pt-8">
            <a
              href={SALON.phoneHref}
              data-testid="booking-call-button"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 border border-gold/40 flex items-center justify-center group-hover:bg-gold transition-colors">
                <Phone className="w-4 h-4 text-gold group-hover:text-white" />
              </div>
              <div>
                <div className="overline text-warm/50">Or call now</div>
                <div className="font-display text-xl text-warm group-hover:text-gold transition-colors">
                  {SALON.phone}
                </div>
              </div>
            </a>
            <div className="text-sm text-warm/55">
              {SALON.hoursWeekday}<br />{SALON.hoursSunday}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            data-testid="booking-form"
            onSubmit={onSubmit}
            className="bg-warm/[0.03] border border-warm/15 p-8 md:p-10 backdrop-blur-sm space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <Field
                testId="booking-name"
                label="Full Name *"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                placeholder="Your name"
              />
              <Field
                testId="booking-phone"
                label="Phone *"
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
                placeholder="(___) ___-____"
              />
              <Field
                testId="booking-email"
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                placeholder="you@email.com"
              />
              <div>
                <label className="text-xs uppercase tracking-widest text-warm/55">Service *</label>
                <select
                  data-testid="booking-service-select"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="mt-2 w-full bg-transparent border-b border-warm/20 focus:border-gold outline-none py-3 text-warm"
                >
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s} className="bg-charcoal">{s}</option>
                  ))}
                </select>
              </div>
              <Field
                testId="booking-date"
                label="Preferred Date"
                type="date"
                value={form.preferred_date}
                onChange={(v) => setForm({ ...form, preferred_date: v })}
              />
              <Field
                testId="booking-time"
                label="Preferred Time"
                type="time"
                value={form.preferred_time}
                onChange={(v) => setForm({ ...form, preferred_time: v })}
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-warm/55">Notes</label>
              <textarea
                data-testid="booking-notes"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="mt-2 w-full bg-transparent border-b border-warm/20 focus:border-gold outline-none py-3 text-warm resize-none"
                placeholder="Anything we should know? (preferred technician, design ideas…)"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              data-testid="booking-submit-button"
              className="w-full md:w-auto px-10 py-4 bg-gold text-white hover:bg-gold-dark transition-colors rounded-sm tracking-wide text-sm font-medium disabled:opacity-60"
            >
              {loading ? "Sending…" : "Book Appointment"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ testId, label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-warm/55">{label}</label>
      <input
        data-testid={testId}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full bg-transparent border-b border-warm/20 focus:border-gold outline-none py-3 text-warm placeholder:text-warm/30"
      />
    </div>
  );
}
