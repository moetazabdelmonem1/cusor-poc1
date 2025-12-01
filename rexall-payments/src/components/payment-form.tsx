"use client";

import { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, LockKeyhole, ShieldCheck } from "lucide-react";

const defaultFormState = {
  invoiceNumber: "",
  storeNumber: "",
  customerName: "",
  email: "",
  phone: "",
  amount: "",
  paymentMethod: "credit_card",
  notes: "",
};

type FormState = typeof defaultFormState;

const paymentMethods = [
  { label: "Corporate credit card", value: "credit_card" },
  { label: "Electronic funds transfer (EFT)", value: "eft" },
  { label: "Online banking bill payment", value: "online_banking" },
];

export default function PaymentForm() {
  const [formData, setFormData] = useState<FormState>(defaultFormState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const isSubmitDisabled = useMemo(() => {
    return (
      !formData.invoiceNumber ||
      !formData.customerName ||
      !formData.email ||
      !formData.amount ||
      Number(formData.amount) <= 0 ||
      status === "loading"
    );
  }, [formData, status]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitDisabled) {
      setStatus("error");
      setMessage("Please complete all required fields and include a valid amount.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          amount: Number(formData.amount),
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.message ?? "Unable to submit payment right now.");
      }

      setStatus("success");
      setMessage(payload?.message ?? "Payment submitted successfully.");
      setFormData(defaultFormState);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  };

  return (
    <div className="glass-panel shadow-soft-xl">
      <div className="border-b border-slate-100 px-8 pb-6 pt-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Payment Portal
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">Submit payment details</h2>
            <p className="text-sm text-slate-500">
              Securely encrypted and stored inside Cloud SQL.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--rexall-cream)] px-4 py-2 text-xs font-semibold text-[var(--rexall-teal)]">
            <ShieldCheck className="h-4 w-4" aria-hidden />
            PCI compliant
          </span>
        </div>
      </div>

      <form className="space-y-5 px-8 py-8" onSubmit={handleSubmit}>
        <div className="grid gap-5">
          <label className="space-y-2 text-sm font-medium text-slate-700">
            Invoice or account number *
            <input
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none ring-[var(--rexall-teal)]/40 focus:ring-2"
              name="invoiceNumber"
              value={formData.invoiceNumber}
              onChange={handleChange}
              placeholder="Enter the invoice reference"
              autoComplete="off"
            />
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Store / location number
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none ring-[var(--rexall-teal)]/40 focus:ring-2"
                name="storeNumber"
                value={formData.storeNumber}
                onChange={handleChange}
                placeholder="Optional, helps us route faster"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Remitter name *
              <input
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none ring-[var(--rexall-teal)]/40 focus:ring-2"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Your business or pharmacy name"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Email for confirmation *
              <input
                type="email"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none ring-[var(--rexall-teal)]/40 focus:ring-2"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="finance@example.ca"
                autoComplete="email"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Contact phone
              <input
                type="tel"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none ring-[var(--rexall-teal)]/40 focus:ring-2"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 123-4567"
                autoComplete="tel"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Amount owing (CAD) *
              <input
                type="number"
                step="0.01"
                min="0"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none ring-[var(--rexall-teal)]/40 focus:ring-2"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0.00"
                inputMode="decimal"
              />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Payment method *
              <select
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none ring-[var(--rexall-teal)]/40 focus:ring-2"
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
              >
                {paymentMethods.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700">
            Notes for Rexall credit team
            <textarea
              className="min-h-[120px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base outline-none ring-[var(--rexall-teal)]/40 focus:ring-2"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add PO numbers, remit advice, or special instructions."
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitDisabled}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--rexall-teal)] px-6 py-4 text-base font-semibold text-white transition hover:bg-[var(--rexall-teal-dark)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
              Sending
            </>
          ) : (
            <>Submit secure payment</>
          )}
        </button>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm text-slate-500">
          <LockKeyhole className="h-4 w-4 text-[var(--rexall-teal)]" aria-hidden />
          We only store payment metadata in Cloud SQL. Card details are handled by our payment
          processor.
        </div>

        <div aria-live="polite" className="min-h-[28px] text-sm">
          {status === "success" && (
            <p className="flex items-center gap-2 text-[var(--rexall-teal)]">
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              {message || "Payment submitted successfully."}
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-rose-600">
              <AlertCircle className="h-4 w-4" aria-hidden />
              {message || "We could not submit your payment. Please try again."}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
