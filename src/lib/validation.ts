import { z } from "zod";

const ProfileSchema = z.object({
  client_type: z.string(),
  risk_level: z.string(),
  products: z.array(z.string()).optional(),
  limits: z.object({
    daily: z.number().optional(),
    blik: z.number().optional(),
    withdraw: z.number().optional(),
    international: z.number().optional()
  }).optional(),
  age_bucket: z.string().optional(),
  historical_max: z.number().optional(),
  repeat_rate: z.number().optional(),
  avg_amount_last_year: z.number().optional(),
  median_amount_last_year: z.number().optional(),
  mode_amount_last_year: z.number().optional()
});

const TransactionSchema = z.object({
  client_id: z.string(),
  amount: z.number(),
  profile: ProfileSchema,
  tx_ts: z.string().optional(),
  originator_name: z.string().optional(),
  originator_account: z.string().optional(),
  beneficiary_name: z.string().optional(),
  beneficiary_account: z.string().optional(),
  txn_kind: z.string().optional(),
  balance: z.number().optional(),
  direction: z.enum(["income", "outcome"]).optional(),
  title: z.string().optional(),
  international: z.boolean().optional(),
  country: z.string().optional(),
  ip_address: z.string().optional()
});

function normalizeKeys(obj: any): any {
  const out: any = { ...obj };
  
  // Aliasy client_id
  if (out.client) out.client_id = out.client_id ?? out.client;
  if (out.clientId) out.client_id = out.client_id ?? out.clientId;
  
  // Aliasy amount
  if (out.value !== undefined) out.amount = out.amount ?? out.value;
  if (out.amt !== undefined) out.amount = out.amount ?? out.amt;
  
  return out;
}

export interface ValidationResult {
  ok: boolean;
  errors?: string[];
  data?: any;
  isArray?: boolean;
}

export function validateTransactionInput(jsonText: string): ValidationResult {
  let data: any;
  
  try {
    data = JSON.parse(jsonText);
  } catch (e) {
    return { 
      ok: false, 
      errors: [`Niepoprawny JSON: ${e instanceof Error ? e.message : String(e)}`] 
    };
  }

  const items = Array.isArray(data) ? data : [data];
  const errors: string[] = [];
  const valid: any[] = [];

  items.forEach((raw, idx) => {
    const item = normalizeKeys(raw);
    const res = TransactionSchema.safeParse(item);
    
    if (!res.success) {
      const missing = res.error.issues.map(issue => {
        const path = issue.path.join(".");
        return path || issue.message;
      });
      errors.push(`item[${idx}]: brakujące/nieprawidłowe pola: ${missing.join(", ")}`);
    } else {
      valid.push(res.data);
    }
  });

  if (errors.length) {
    return { ok: false, errors, isArray: Array.isArray(data) };
  }
  
  return { 
    ok: true, 
    data: Array.isArray(data) ? valid : valid[0],
    isArray: Array.isArray(data)
  };
}

export const minimalValidExample = {
  client_id: "CL001",
  amount: 1000,
  profile: {
    client_type: "retail",
    risk_level: "low"
  }
};
