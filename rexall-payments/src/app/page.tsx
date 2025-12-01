import PaymentForm from "@/components/payment-form";
import { Building2, Clock3, CreditCard, Headphones, ShieldCheck } from "lucide-react";

const steps = [
  "Enter your Rexall invoice or account number exactly as it appears on your statement.",
  "Confirm the remit-to store and the amount owing before proceeding to payment.",
  "Submit your secure payment request. We will log it instantly and route it to our credit team.",
  "Receive a confirmation email once the transaction posts to your account.",
];

const supportCards = [
  {
    title: "Pharmacy & Store Support",
    content: "1-877-378-4100 (Option 3)",
    subtext: "Mon–Fri • 8:00 AM–8:00 PM ET",
    icon: Headphones,
  },
  {
    title: "Accounts Receivable",
    content: "ar@rexall.ca",
    subtext: "Response within one business day",
    icon: Building2,
  },
];

const assuranceHighlights = [
  {
    icon: ShieldCheck,
    title: "Bank-level encryption",
    body: "All submissions are encrypted in transit and stored in Cloud SQL with role-based access.",
  },
  {
    icon: Clock3,
    title: "< 24 hour posting",
    body: "Payments received before 6 PM ET typically post to your account the next business day.",
  },
  {
    icon: CreditCard,
    title: "Multiple tenders",
    body: "Support for credit card, EFT, and business banking remittance from one centralized form.",
  },
];

export default function Home() {
  return (
    <div className="pb-20">
      <div className="relative isolate overflow-hidden border-b border-white/40 bg-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(0,118,129,0.15),transparent_55%)]" />
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-16 pt-12 lg:flex-row lg:items-start lg:gap-16">
          <section className="flex-1 space-y-8">
            <div className="gradient-pill inline-flex items-center gap-2 rounded-full px-4 py-1 text-sm font-semibold tracking-tight">
              <span className="h-2 w-2 rounded-full bg-[var(--rexall-teal)]" />
              Rexall Secure Payments
            </div>
            <div className="space-y-6">
              <h1 className="text-balance text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
                Pay your Rexall Pharmacy invoices online in minutes.
              </h1>
              <p className="text-lg leading-relaxed text-slate-600">
                Submit corporate, franchise, or wholesale payments through our secure portal. Every
                transaction is recorded in Cloud SQL so Rexall credit services can reconcile your
                account without delay.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white/80 p-6 shadow-soft-xl">
              <h2 className="text-base font-semibold tracking-tight text-slate-900">
                How online payments work
              </h2>
              <ol className="mt-5 space-y-4 text-sm text-slate-600">
                {steps.map((step, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="mt-1 h-7 w-7 shrink-0 rounded-full border border-[var(--rexall-teal)] bg-[var(--rexall-cream)] text-center text-sm font-semibold text-[var(--rexall-teal)]">
                      {index + 1}
                    </span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {supportCards.map(({ title, content, subtext, icon: Icon }) => (
                <article
                  key={title}
                  className="flex flex-col rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-[var(--rexall-cream)] p-2 text-[var(--rexall-teal)]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                  </div>
                  <p className="mt-3 text-lg font-semibold text-slate-900">{content}</p>
                  <p className="text-sm text-slate-500">{subtext}</p>
                </article>
              ))}
            </div>
          </section>

          <aside className="w-full max-w-xl lg:sticky lg:top-8 lg:w-1/2">
            <PaymentForm />
          </aside>
        </div>
      </div>

      <section className="mx-auto mt-12 max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {assuranceHighlights.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-100 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--rexall-cream)] text-[var(--rexall-teal)]">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
