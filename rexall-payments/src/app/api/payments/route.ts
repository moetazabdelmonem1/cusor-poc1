import { NextResponse } from "next/server";
import { z } from "zod";
import { savePayment } from "@/lib/payments";

const optionalString = z
  .string()
  .trim()
  .transform((value) => value || undefined)
  .optional();

const PaymentSchema = z.object({
  invoiceNumber: z
    .string()
    .trim()
    .min(3, "Invoice number is required.")
    .max(64, "Invoice number is too long."),
  storeNumber: optionalString,
  customerName: z.string().trim().min(3, "Remitter name is required.").max(120),
  email: z.string().trim().email("Provide a valid email."),
  phone: optionalString,
  amount: z
    .number({
      required_error: "Amount is required.",
      invalid_type_error: "Amount must be numeric.",
    })
    .positive("Amount must be greater than zero.")
    .max(5_000_000, "Amount exceeds online payment limit."),
  paymentMethod: z.string().trim().min(2).max(40),
  notes: optionalString,
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = PaymentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Please correct the highlighted fields.",
        issues: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }

  try {
    const insertedId = await savePayment(parsed.data);
    return NextResponse.json(
      {
        message: "Payment details received. Check your email for confirmation shortly.",
        reference: insertedId,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Unable to save payment request", error);
    return NextResponse.json(
      {
        message:
          "We could not reach the payment ledger. Please try again later or call Rexall credit services.",
      },
      { status: 500 },
    );
  }
}
