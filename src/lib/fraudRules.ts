import { TransactionWithProfile, Rule, RuleType } from "@/types/fraud";

const HIGH_RISK_COUNTRIES = [
  "AF", "KP", "IR", "SY", "YE", "SO", "SD", "LY", "IQ"
];

const HIGH_RISK_KEYWORDS = [
  "kryptowalut",
  "bitcoin",
  "btc",
  "crypto",
  "inwestycja gwarantowana",
  "szybki zysk",
  "pilne",
  "natychmiast",
  "zwrot podatku",
  "wygrana",
  "nagroda",
  "weryfikacja konta"
];

export function evaluateHardRules(tx: TransactionWithProfile): Rule[] {
  const rules: Rule[] = [];
  const hist_max = tx.profile.historical_max || 0;

  // HR1: Spike 10x + duża kwota
  if (tx.amount > 10 * hist_max && tx.amount > 50000) {
    rules.push({
      id: "HR1",
      name: "Spike 10x + duża kwota",
      type: "BLOCK",
      triggered: true,
      reason: "Transakcja przekracza 10x historyczne maximum i > 50k PLN",
      weight: 100
    });
  }

  // HR2: Jurysdykcje wysokiego ryzyka + przekroczenie limitu
  if (
    tx.international &&
    tx.country &&
    HIGH_RISK_COUNTRIES.includes(tx.country) &&
    tx.amount > (tx.profile.limits.international || 0)
  ) {
    rules.push({
      id: "HR2",
      name: "Kraj wysokiego ryzyka + limit",
      type: "HOLD",
      triggered: true,
      reason: "Przelew międzynarodowy do kraju wysokiego ryzyka z przekroczeniem limitu",
      weight: 90
    });
  }

  // HR3: Nowy odbiorca + wysoka kwota (symulacja)
  const avg_amount = tx.profile.avg_amount_last_year || tx.amount;
  if (tx.amount > 5 * avg_amount && tx.direction === "outcome") {
    rules.push({
      id: "HR3",
      name: "Nowy odbiorca + duża kwota",
      type: "HOLD",
      triggered: true,
      reason: "Wysoka kwota do potencjalnie nowego odbiorcy (5x średnia)",
      weight: 80
    });
  }

  // HR4: IP mismatch (symulacja - brak danych country w profile)
  if (tx.ip_address && tx.country && tx.international) {
    rules.push({
      id: "HR4",
      name: "Geo/device mismatch",
      type: "BLOCK",
      triggered: true,
      reason: "Wykryto niezgodność lokalizacji IP z krajem transakcji",
      weight: 85
    });
  }

  // HR5: Burst wypłat (symulowana heurystyka)
  const daily_limit = tx.profile.limits.daily || 50000;
  if (tx.amount > 0.8 * daily_limit && tx.direction === "outcome") {
    rules.push({
      id: "HR5",
      name: "Burst nowych odbiorców",
      type: "HOLD",
      triggered: true,
      reason: "Transakcja zbliżona do limitu dziennego, możliwy burst",
      weight: 70
    });
  }

  // HR6: Anonimizacja sieci (symulacja - sprawdzenie IP)
  if (tx.ip_address && (
    tx.ip_address.startsWith("10.") ||
    tx.ip_address.startsWith("172.") ||
    tx.ip_address.includes("vpn") ||
    tx.ip_address.includes("proxy")
  )) {
    rules.push({
      id: "HR6",
      name: "Anonimizowana sieć",
      type: "HOLD",
      triggered: true,
      reason: "Wykryto połączenie przez VPN/Proxy/TOR",
      weight: 75
    });
  }

  return rules;
}

export function evaluateSoftRules(tx: TransactionWithProfile): Rule[] {
  const rules: Rule[] = [];
  const median = tx.profile.median_amount_last_year || 1000;
  const avg = tx.profile.avg_amount_last_year || 1000;

  // SR1: Amount > 3x średnia
  if (tx.amount > 3 * avg) {
    rules.push({
      id: "SR1",
      name: "Kwota > 3x średnia",
      type: "ALERT",
      triggered: true,
      reason: `Kwota ${tx.amount} PLN przekracza 3x średnią (${avg.toFixed(2)} PLN)`,
      weight: 40
    });
  }

  // SR2: Słowa kluczowe wysokiego ryzyka
  const titleLower = tx.title.toLowerCase();
  const matchedKeywords = HIGH_RISK_KEYWORDS.filter(kw => titleLower.includes(kw));
  if (matchedKeywords.length > 0) {
    rules.push({
      id: "SR2",
      name: "Słowa kluczowe ryzyka",
      type: "ALERT",
      triggered: true,
      reason: `Wykryto słowa kluczowe: ${matchedKeywords.join(", ")}`,
      weight: 50
    });
  }

  // SR3: Geo-velocity (międzynarodowa)
  if (tx.international && tx.country) {
    rules.push({
      id: "SR3",
      name: "Geo-velocity",
      type: "ALERT",
      triggered: true,
      reason: "Transakcja międzynarodowa, weryfikacja lokalizacji",
      weight: 30
    });
  }

  // SR4: Godziny nocne (symulacja)
  const hour = new Date(tx.tx_ts).getHours();
  if (hour >= 0 && hour < 6) {
    rules.push({
      id: "SR4",
      name: "Godziny nocne",
      type: "ALERT",
      triggered: true,
      reason: "Transakcja wykonana w nietypowych godzinach (00:00-06:00)",
      weight: 25
    });
  }

  // SR5: Wysokie ryzyko klienta
  if (tx.profile.risk_level === "high" || tx.profile.risk_level === "very_high") {
    rules.push({
      id: "SR5",
      name: "Wysoki profil ryzyka",
      type: "ALERT",
      triggered: true,
      reason: `Klient ma poziom ryzyka: ${tx.profile.risk_level}`,
      weight: 45
    });
  }

  // SR6: Duża część salda
  if (tx.direction === "outcome" && tx.amount > 0.7 * tx.balance) {
    rules.push({
      id: "SR6",
      name: "Duża część salda",
      type: "ALERT",
      triggered: true,
      reason: `Wypłata ${((tx.amount / tx.balance) * 100).toFixed(1)}% salda`,
      weight: 35
    });
  }

  // SR7: Brak historii (niskie limity wykorzystane)
  if (!tx.profile.historical_max || tx.profile.historical_max < tx.amount * 0.5) {
    rules.push({
      id: "SR7",
      name: "Nietypowa wysokość",
      type: "ALERT",
      triggered: true,
      reason: "Kwota znacząco wyższa niż historyczne maximum",
      weight: 30
    });
  }

  // SR8: Przelew międzynarodowy + brak flagi w profilu
  if (tx.international && !tx.profile.products.includes("international_transfers")) {
    rules.push({
      id: "SR8",
      name: "Brak produktu międzynarodowego",
      type: "ALERT",
      triggered: true,
      reason: "Przelew międzynarodowy bez aktywnego produktu",
      weight: 40
    });
  }

  return rules;
}

export function calculateRiskScore(
  hardRules: Rule[],
  softRules: Rule[]
): { score: number; decision: "SAFE" | "REVIEW" | "BLOCK" } {
  const totalWeight = [...hardRules, ...softRules]
    .filter(r => r.triggered)
    .reduce((sum, rule) => sum + rule.weight, 0);

  // Normalizacja do 0-100
  const maxPossibleWeight = 600; // aproksymacja max możliwej wagi
  let score = Math.min(100, (totalWeight / maxPossibleWeight) * 100);

  // Jeśli są hard rules typu BLOCK -> automatyczny BLOCK
  if (hardRules.some(r => r.triggered && r.type === "BLOCK")) {
    return { score: 100, decision: "BLOCK" };
  }

  // Jeśli są hard rules typu HOLD lub score > 60 -> REVIEW
  if (hardRules.some(r => r.triggered && r.type === "HOLD") || score > 60) {
    return { score: Math.max(score, 60), decision: "REVIEW" };
  }

  // Jeśli score > 40 -> REVIEW, inaczej SAFE
  if (score > 40) {
    return { score, decision: "REVIEW" };
  }

  return { score, decision: "SAFE" };
}

export function calculateFeatureImportance(tx: TransactionWithProfile): {
  name: string;
  value: number;
  importance: number;
}[] {
  const features = [];
  const median = tx.profile.median_amount_last_year || 1000;
  const avg = tx.profile.avg_amount_last_year || 1000;

  // Feature 1: Relative amount
  features.push({
    name: "Kwota względem mediany",
    value: tx.amount / median,
    importance: 95
  });

  // Feature 2: Amount to avg
  features.push({
    name: "Kwota względem średniej",
    value: tx.amount / avg,
    importance: 90
  });

  // Feature 3: International flag
  features.push({
    name: "Przelew międzynarodowy",
    value: tx.international ? 1 : 0,
    importance: 85
  });

  // Feature 4: Balance ratio
  features.push({
    name: "Stosunek kwoty do salda",
    value: tx.balance > 0 ? tx.amount / tx.balance : 0,
    importance: 80
  });

  // Feature 5: Risk level
  const riskMap: Record<string, number> = {
    low: 0.2,
    medium: 0.5,
    high: 0.8,
    very_high: 1.0
  };
  features.push({
    name: "Poziom ryzyka klienta",
    value: riskMap[tx.profile.risk_level] || 0.3,
    importance: 75
  });

  // Feature 6: Title keywords
  const titleLower = tx.title.toLowerCase();
  const keywordCount = HIGH_RISK_KEYWORDS.filter(kw => titleLower.includes(kw)).length;
  features.push({
    name: "Słowa kluczowe w tytule",
    value: keywordCount,
    importance: 70
  });

  return features.sort((a, b) => b.importance - a.importance);
}
