import { useMemo, useState } from "react";
import { TransactionUpload } from "@/components/TransactionUpload";
import { RiskGauge } from "@/components/RiskGauge";
import { AlertsList } from "@/components/AlertsList";
import { FeatureImportance } from "@/components/FeatureImportance";
import { TransactionDetails } from "@/components/TransactionDetails";
import { TransactionWithProfile, AnalysisResult } from "@/types/fraud";
import {
  evaluateHardRules,
  evaluateSoftRules,
  calculateRiskScore,
  calculateFeatureImportance,
} from "@/lib/fraudRules";
import { generateDemoTransaction } from "@/lib/demoData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Download,
  Sparkles,
  Radar,
  Activity,
  AlertTriangle,
  BarChart3,
  LineChart,
  ArrowUpRight,
  Clock,
} from "lucide-react";

const Index = () => {
  const [results, setResults] = useState<AnalysisResult[]>([]);

  const stats = useMemo(() => {
    const total = results.length;
    if (total === 0) {
      return {
        total,
        blocked: 0,
        review: 0,
        safe: 0,
        avgScore: 0,
        triggeredRules: 0,
        internationalCount: 0,
        lastUpdated: null as string | null,
      };
    }

    const blocked = results.filter((result) => result.decision === "BLOCK").length;
    const review = results.filter((result) => result.decision === "REVIEW").length;
    const safe = total - blocked - review;
    const avgScore =
      results.reduce((acc, result) => acc + result.risk_score, 0) / total;
    const triggeredRules = results.reduce(
      (acc, result) => acc + result.rules_triggered.filter((rule) => rule.triggered).length,
      0,
    );
    const internationalCount = results.filter((result) => result.transaction.international).length;

    return {
      total,
      blocked,
      review,
      safe,
      avgScore,
      triggeredRules,
      internationalCount,
      lastUpdated: results[0]?.timestamp ?? null,
    };
  }, [results]);

  const latestResult = results[0];
  const latestTriggered = useMemo(
    () => latestResult?.rules_triggered.filter((rule) => rule.triggered) ?? [],
    [latestResult],
  );

  const handleAnalyze = (transactions: TransactionWithProfile | TransactionWithProfile[]) => {
    const txArray = Array.isArray(transactions) ? transactions : [transactions];

    const analyses: AnalysisResult[] = txArray.map((transaction) => {
      const hardRules = evaluateHardRules(transaction);
      const softRules = evaluateSoftRules(transaction);
      const { score, decision } = calculateRiskScore(hardRules, softRules);
      const features = calculateFeatureImportance(transaction);

      return {
        transaction,
        risk_score: score,
        decision,
        rules_triggered: [...hardRules, ...softRules],
        features,
        timestamp: new Date().toISOString(),
      };
    });

    setResults(analyses);
  };

  const handleQuickScenario = (risk: "low" | "medium" | "high") => {
    const demo = generateDemoTransaction(risk);
    handleAnalyze(demo);
  };

  const handleExport = () => {
    if (results.length === 0) return;
    const dataStr = JSON.stringify(results, null, 2);
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = `fraud-analysis-batch-${Date.now()}.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const resolveSeverityVariant = (severity: string) => {
    if (severity === "BLOCK") return "destructive";
    if (severity === "HOLD") return "default";
    return "secondary";
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_hsla(262,83%,65%,0.18),_transparent_55%),radial-gradient(circle_at_25%_125%,_hsla(199,94%,62%,0.18),_transparent_60%),hsl(var(--background))] text-foreground">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(120deg,hsla(233,62%,9%,0.85),hsla(233,62%,6%,0.95))]" />
      <div className="pointer-events-none absolute -top-40 left-[-10%] h-72 w-72 rounded-full bg-primary/35 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-15%] top-0 h-96 w-96 rounded-full bg-accent/40 blur-[140px]" />
      <header className="relative z-20 border-b border-white/10 bg-[hsla(233,52%,7%,0.8)]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/35 via-primary/10 to-accent/30 shadow-soft">
              <img src="/vortex-logo.svg" alt="Vortex Analytica" className="h-8 w-8" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.36em] text-muted-foreground/80">
                Vortex Analytica
              </p>
              <h1 className="text-lg font-semibold text-foreground">Risk Shield Command Center</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {results.length > 0 && (
              <Button
                onClick={handleExport}
                variant="outline"
                className="border-white/20 bg-white/5 text-white hover:bg-white/10"
              >
                <Download className="mr-2 h-4 w-4" />
                Eksportuj raport
              </Button>
            )}
            <Button
              variant="vortex"
              className="hidden sm:inline-flex"
              onClick={() => handleQuickScenario("medium")}
            >
              <Sparkles className="h-4 w-4" />
              Szybka symulacja
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                LIVE DASHBOARD
                <span className="flex h-2.5 w-2.5 animate-pulse rounded-full bg-success" />
              </div>
              <div className="space-y-5">
                <h2 className="text-4xl font-semibold leading-[1.1] text-white md:text-5xl">
                  Wizualny pulpit ryzyka zgodny z identyfikacją Vortex Analytica
                </h2>
                <p className="max-w-xl text-base text-muted-foreground">
                  Zarządzaj alertami oszustw, śledź wskaźniki skuteczności modeli i podejmuj decyzje
                  w oparciu o dane w czasie rzeczywistym. Interaktywny dashboard wspiera kluczowe
                  procesy oceny ryzyka.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button variant="vortex" onClick={() => handleQuickScenario("high")}>
                  <Activity className="mr-2 h-4 w-4" />
                  Uruchom analizę krytyczną
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleQuickScenario("low")}
                  className="border-white/20 bg-transparent text-white hover:bg-white/10"
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Tryb testowy
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  {
                    label: "Przetworzone transakcje",
                    value: stats.total ? stats.total.toString().padStart(2, "0") : "00",
                    meta: stats.total
                      ? `${stats.blocked} blokad · ${stats.review} do weryfikacji`
                      : "Czekamy na pierwszą analizę",
                  },
                  {
                    label: "Średni wynik ryzyka",
                    value: stats.total ? `${stats.avgScore.toFixed(1)}%` : "—",
                    meta:
                      stats.total && stats.triggeredRules > 0
                        ? `${stats.triggeredRules} reguł aktywnych`
                        : "Brak aktywnych reguł",
                  },
                  {
                    label: "Zasięg międzynarodowy",
                    value: stats.total ? stats.internationalCount.toString() : "0",
                    meta:
                      stats.total && stats.internationalCount > 0
                        ? `${Math.round((stats.internationalCount / stats.total) * 100)}% całego wolumenu`
                        : "Brak transakcji cross-border",
                  },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-4 shadow-soft"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                      {metric.label}
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-white">{metric.value}</p>
                    <p className="mt-2 text-xs text-muted-foreground">{metric.meta}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[hsla(233,52%,12%,0.65)] p-8 shadow-soft">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsla(262,83%,65%,0.35),transparent_55%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,hsla(199,94%,62%,0.25),transparent_45%)]" />
              <div className="relative space-y-6">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Ostatnia analiza</span>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {stats.lastUpdated
                      ? new Date(stats.lastUpdated).toLocaleString("pl-PL")
                      : "brak danych"}
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Wynik</p>
                  <p className="mt-3 text-6xl font-semibold text-white">
                    {latestResult ? `${latestResult.risk_score.toFixed(1)}%` : "—"}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {latestResult
                      ? `Decyzja systemu: ${latestResult.decision}`
                      : "Wczytaj dane transakcji, aby zobaczyć wynik."}
                  </p>
                </div>
                <div className="grid gap-3">
                  {(latestTriggered.length > 0
                    ? latestTriggered
                    : [
                        {
                          id: "placeholder",
                          name: "Brak alertów",
                          reason: "Brak aktywnych reguł dla ostatniego przetwarzania.",
                          type: "INFO",
                        },
                      ]
                  )
                    .slice(0, 3)
                    .map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                      >
                        <span className="font-medium">
                          {"name" in item ? item.name : item.title}
                        </span>
                        <Badge variant={resolveSeverityVariant(item.type ?? "INFO")}>
                          {item.type ?? "INFO"}
                        </Badge>
                      </div>
                    ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full border-white/20 bg-white/5 text-white hover:bg-white/10"
                  onClick={() => handleQuickScenario("medium")}
                >
                  <ArrowUpRight className="mr-2 h-4 w-4" />
                  Analizuj nowy pakiet danych
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-12">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="glow-border rounded-3xl border-none bg-[hsla(233,52%,12%,0.65)] p-6 backdrop-blur">
              <h3 className="text-lg font-semibold text-white">Panel działań</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Wybierz scenariusz ryzyka i uruchom analizę dopasowaną do potrzeb zespołu.
              </p>
              <div className="mt-6 grid gap-4">
                {[
                  {
                    id: "qa-low",
                    label: "Symulacja niskiego ryzyka",
                    description: "Zaufany klient, przelew krajowy",
                    risk: "low" as const,
                    accent: "from-success/30 via-success/15",
                    icon: Sparkles,
                  },
                  {
                    id: "qa-medium",
                    label: "Scenariusz do weryfikacji",
                    description: "Anomalia kwotowa lub nieszablonowy schemat",
                    risk: "medium" as const,
                    accent: "from-warning/25 via-warning/15",
                    icon: Radar,
                  },
                  {
                    id: "qa-high",
                    label: "Symulacja krytyczna",
                    description: "Wykryj potencjalne oszustwo z kilku reguł",
                    risk: "high" as const,
                    accent: "from-destructive/30 via-destructive/20",
                    icon: Activity,
                  },
                ].map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      onClick={() => handleQuickScenario(action.risk)}
                      className="group rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-left transition-all duration-200 hover:-translate-y-[2px] hover:border-accent/40 hover:bg-white/10"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span
                            className={`flex size-12 items-center justify-center rounded-xl bg-gradient-to-br ${action.accent} to-transparent text-white shadow-inner shadow-black/30`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-base font-semibold text-white">{action.label}</p>
                            <p className="text-xs text-muted-foreground">{action.description}</p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-white" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="glow-border rounded-3xl border-none bg-[hsla(233,52%,12%,0.65)] p-6 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">Raporty i insighty</h3>
                  <p className="text-sm text-muted-foreground">
                    Zestawienie wyników i rekomendacji w ujęciu alertów, wydajności i zgodności.
                  </p>
                </div>
              </div>
              <Tabs defaultValue="alerts" className="mt-6">
                <TabsList className="flex w-full justify-start gap-2 rounded-xl border border-white/10 bg-white/5 p-1 backdrop-blur">
                  <TabsTrigger value="alerts" className="flex-1 rounded-lg px-4 py-2 text-sm text-muted-foreground data-[state=active]:bg-white/15 data-[state=active]:text-white">
                    Alerty
                  </TabsTrigger>
                  <TabsTrigger value="performance" className="flex-1 rounded-lg px-4 py-2 text-sm text-muted-foreground data-[state=active]:bg-white/15 data-[state=active]:text-white">
                    Wydajność
                  </TabsTrigger>
                  <TabsTrigger value="compliance" className="flex-1 rounded-lg px-4 py-2 text-sm text-muted-foreground data-[state=active]:bg-white/15 data-[state=active]:text-white">
                    Zgodność
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="alerts" className="mt-5 space-y-3">
                  {(latestTriggered.length > 0
                    ? latestTriggered.map((rule) => ({
                        id: rule.id,
                        title: rule.name,
                        description: rule.reason,
                        severity: rule.type,
                      }))
                    : [
                        {
                          id: "no-alerts",
                          title: "Brak alertów dla ostatniej analizy",
                          description:
                            "Wczytaj kolejną transakcję, aby zidentyfikować wzorce ryzyka w czasie rzeczywistym.",
                          severity: "INFO",
                        },
                      ]
                  ).map((alert) => (
                    <div
                      key={alert.id}
                      className="rounded-xl border border-white/10 bg-white/5 p-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-white">{alert.title}</p>
                          <p className="text-xs text-muted-foreground">{alert.description}</p>
                        </div>
                        <Badge variant={resolveSeverityVariant(alert.severity)}>
                          {alert.severity}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </TabsContent>
                <TabsContent value="performance" className="mt-5 grid gap-4 md:grid-cols-3">
                  {[
                    {
                      id: "avg-score",
                      title: "Średni wynik ryzyka",
                      value: stats.total ? `${stats.avgScore.toFixed(1)}%` : "—",
                      description:
                        stats.total > 0
                          ? `Aktywnych reguł: ${stats.triggeredRules}`
                          : "Oczekiwanie na pierwszą serię pomiarów.",
                      icon: LineChart,
                    },
                    {
                      id: "blocked",
                      title: "Blokady automatyczne",
                      value: stats.total ? `${Math.round((stats.blocked / stats.total) * 100)}%` : "0%",
                      description: `${stats.blocked} transakcji oznaczonych jako BLOCK`,
                      icon: AlertTriangle,
                    },
                    {
                      id: "international",
                      title: "Transakcje międzynarodowe",
                      value: stats.total ? stats.internationalCount.toString() : "0",
                      description:
                        stats.total && stats.internationalCount > 0
                          ? `${Math.round((stats.internationalCount / stats.total) * 100)}% wszystkich transakcji`
                          : "Brak aktywności międzynarodowej",
                      icon: BarChart3,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex size-10 items-center justify-center rounded-lg bg-white/10 text-white">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                              {item.title}
                            </p>
                            <p className="text-2xl font-semibold text-white">{item.value}</p>
                          </div>
                        </div>
                        <p className="mt-3 text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    );
                  })}
                </TabsContent>
                <TabsContent value="compliance" className="mt-5 grid gap-4 md:grid-cols-3">
                  {[
                    {
                      id: "review",
                      title: "Kolejka do weryfikacji",
                      value: stats.review,
                      description: "Transakcje wymagające decyzji analityka.",
                    },
                    {
                      id: "safe",
                      title: "Podejrzenia odparte",
                      value: stats.safe,
                      description: "Liczba transakcji zwolnionych po analizie reguł.",
                    },
                    {
                      id: "runtime",
                      title: "Czas ostatniej analizy",
                      value: stats.lastUpdated
                        ? new Date(stats.lastUpdated).toLocaleTimeString("pl-PL")
                        : "--:--",
                      description: stats.lastUpdated
                        ? "Aktualny wskaźnik SLA utrzymany"
                        : "Brak danych o SLA",
                    },
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-white/10 bg-white/5 p-4"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {item.title}
                      </p>
                      <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <TransactionUpload onAnalyze={handleAnalyze} className="relative overflow-hidden" />
            </div>
            <div className="space-y-6">
              {results.length > 0 ? (
                results.map((result, idx) => (
                  <div key={idx} className="space-y-6">
                    {results.length > 1 && (
                      <div className="px-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        Transakcja {idx + 1} / {results.length}
                      </div>
                    )}
                    <TransactionDetails transaction={result.transaction} />
                    <RiskGauge score={result.risk_score} decision={result.decision} />
                    <AlertsList rules={result.rules_triggered} />
                    <FeatureImportance features={result.features} />
                    {idx < results.length - 1 && <div className="border-t border-white/10 pt-5" />}
                  </div>
                ))
              ) : (
                <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/20 bg-white/5 p-10 text-center">
                  <div className="flex size-16 items-center justify-center rounded-full border border-white/20 bg-white/5">
                    <Shield className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">Panel oczekuje na dane</h3>
                  <p className="mt-3 max-w-md text-sm text-muted-foreground">
                    Wklej JSON po lewej stronie lub wybierz jeden z przygotowanych scenariuszy,
                    aby zobaczyć pełne metryki ryzyka i insighty raportowe.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="rounded-3xl border border-white/10 bg-[hsla(233,52%,12%,0.7)] p-8 backdrop-blur">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-white">Dlaczego Vortex Analytica?</h3>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  Kompletny nadzór nad ryzykiem finansowym: od reguł hard/soft po analizę atrybutów
                  i raportowanie audytowe. Interfejs dopasowany do brandbooka przenosi doświadczenie
                  pracy zespołów analitycznych na nowy poziom.
                </p>
              </div>
              <Button variant="vortex" onClick={() => handleQuickScenario("medium")}>
                <ArrowUpRight className="mr-2 h-4 w-4" />
                Rozpocznij kolejną analizę
              </Button>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Reguły Hard
                </p>
                <p className="mt-3 text-lg font-semibold text-white">6 krytycznych blokad</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Natychmiast zatrzymują oszustwa z wysokim prawdopodobieństwem.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Reguły Soft
                </p>
                <p className="mt-3 text-lg font-semibold text-white">8 alertów do weryfikacji</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Priorytetyzują pracę analityków i umożliwiają działania prewencyjne.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Analiza cech
                </p>
                <p className="mt-3 text-lg font-semibold text-white">Top 6 atrybutów</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Transparentne wyjaśnienia modeli wspierają decyzje biznesowe i audyt.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
