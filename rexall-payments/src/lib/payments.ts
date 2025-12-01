import { ResultSetHeader } from "mysql2";
import { getPool } from "./db";

export type PaymentPayload = {
  invoiceNumber: string;
  storeNumber?: string;
  customerName: string;
  email: string;
  phone?: string;
  amount: number;
  paymentMethod: string;
  notes?: string;
};

export const savePayment = async (payload: PaymentPayload) => {
  const pool = getPool();

  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO payments (
        invoice_number,
        store_number,
        customer_name,
        email,
        phone,
        amount_cents,
        payment_method,
        notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      payload.invoiceNumber,
      payload.storeNumber ?? null,
      payload.customerName,
      payload.email,
      payload.phone ?? null,
      Math.round(payload.amount * 100),
      payload.paymentMethod,
      payload.notes ?? null,
    ],
  );

  return result.insertId;
};
