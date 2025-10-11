import { TransactionWithProfile } from "@/types/fraud";

export const generateDemoTransaction = (risk: "low" | "medium" | "high"): TransactionWithProfile => {
  const baseProfile = {
    client_type: "individual",
    risk_level: risk === "high" ? "high" : risk === "medium" ? "medium" : "low",
    products: ["savings", "debit_card"],
    limits: {
      daily: 50000,
      blik: 5000,
      withdraw: 10000,
      international: 20000
    },
    age_bucket: "30-45",
    historical_max: 15000,
    repeat_rate: 0.3,
    avg_amount_last_year: 3500,
    median_amount_last_year: 2500,
    mode_amount_last_year: 1000
  };

  if (risk === "low") {
    return {
      client_id: "CLIENT_001",
      tx_ts: new Date().toISOString(),
      originator_name: "Jan Kowalski",
      originator_account: "PL61109010140000071219812874",
      beneficiary_name: "Energia Polska",
      beneficiary_account: "PL27114020040000300201355387",
      amount: 450.50,
      txn_kind: "przelew",
      balance: 12500,
      direction: "outcome",
      title: "Opłata za prąd 11/2025",
      international: false,
      country: "PL",
      ip_address: "83.23.45.67",
      profile: baseProfile
    };
  }

  if (risk === "medium") {
    return {
      client_id: "CLIENT_002",
      tx_ts: new Date().toISOString(),
      originator_name: "Anna Nowak",
      originator_account: "PL84124000130000000123456789",
      beneficiary_name: "Michał Wiśniewski",
      beneficiary_account: "PL37102055581000000987654321",
      amount: 12500,
      txn_kind: "przelew",
      balance: 18000,
      direction: "outcome",
      title: "Inwestycja - kryptowaluty Bitcoin",
      international: false,
      country: "PL",
      ip_address: "10.0.1.45",
      profile: {
        ...baseProfile,
        risk_level: "medium"
      }
    };
  }

  // high risk
  return {
    client_id: "CLIENT_003",
    tx_ts: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 AM
    originator_name: "Piotr Zieliński",
    originator_account: "PL14102055581000000234567890",
    beneficiary_name: "Investment Group LLC",
    beneficiary_account: "AE070331234567890123456",
    amount: 185000,
    txn_kind: "przelew",
    balance: 200000,
    direction: "outcome",
    title: "PILNE! Szybki zysk - zwrot podatku - nagroda",
    international: true,
    country: "AE",
    ip_address: "172.16.0.1",
    profile: {
      ...baseProfile,
      risk_level: "high",
      historical_max: 8000,
      avg_amount_last_year: 2200
    }
  };
};

export const demoDataTemplate = `{
  "client_id": "CLIENT_001",
  "tx_ts": "${new Date().toISOString()}",
  "originator_name": "Jan Kowalski",
  "originator_account": "PL61109010140000071219812874",
  "beneficiary_name": "Sklep ABC",
  "beneficiary_account": "PL27114020040000300201355387",
  "amount": 450.50,
  "txn_kind": "przelew",
  "balance": 12500,
  "direction": "outcome",
  "title": "Zakup online",
  "international": false,
  "country": "PL",
  "ip_address": "83.23.45.67",
  "profile": {
    "client_type": "individual",
    "risk_level": "low",
    "products": ["savings", "debit_card"],
    "limits": {
      "daily": 50000,
      "blik": 5000,
      "withdraw": 10000,
      "international": 20000
    },
    "age_bucket": "30-45",
    "historical_max": 15000,
    "repeat_rate": 0.3,
    "avg_amount_last_year": 3500,
    "median_amount_last_year": 2500,
    "mode_amount_last_year": 1000
  }
}`;
