export interface Transaction {
  client_id: string;
  tx_ts: string;
  originator_name: string;
  originator_account: string;
  beneficiary_name: string;
  beneficiary_account: string;
  amount: number;
  txn_kind: string;
  balance: number;
  direction: "income" | "outcome";
  title: string;
  international: boolean;
  country?: string;
  ip_address?: string;
}

export interface CustomerProfile {
  client_type: string;
  risk_level: string;
  products: string[];
  limits: {
    daily?: number;
    blik?: number;
    withdraw?: number;
    international?: number;
  };
  age_bucket: string;
  historical_max?: number;
  repeat_rate?: number;
  avg_amount_last_year?: number;
  median_amount_last_year?: number;
  mode_amount_last_year?: number;
}

export interface TransactionWithProfile extends Transaction {
  profile: CustomerProfile;
}

export type RuleType = "BLOCK" | "HOLD" | "ALERT";

export interface Rule {
  id: string;
  name: string;
  type: RuleType;
  triggered: boolean;
  reason: string;
  weight: number;
}

export interface AnalysisResult {
  transaction: TransactionWithProfile;
  risk_score: number;
  decision: "SAFE" | "REVIEW" | "BLOCK";
  rules_triggered: Rule[];
  features: {
    name: string;
    value: number;
    importance: number;
  }[];
  timestamp: string;
}
