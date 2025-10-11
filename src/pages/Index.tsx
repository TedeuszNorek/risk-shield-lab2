import { useState } from "react";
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
import { Shield, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [results, setResults] = useState<AnalysisResult[]>([]);

  const handleAnalyze = (transactions: TransactionWithProfile | TransactionWithProfile[]) => {
    const txArray = Array.isArray(transactions) ? transactions : [transactions];
    
    const analyses: AnalysisResult[] = txArray.map(transaction => {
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

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">AntiFraud Analyzer</h1>
                <p className="text-sm text-muted-foreground">
                  System analizy transakcji bankowych
                </p>
              </div>
            </div>
            {results.length > 0 && (
              <Button onClick={handleExport} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Eksportuj wyniki ({results.length})
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left column - Input */}
          <div className="space-y-6">
            <TransactionUpload onAnalyze={handleAnalyze} />
          </div>

          {/* Right column - Results */}
          <div className="space-y-6">
            {results.length > 0 ? (
              results.map((result, idx) => (
                <div key={idx} className="space-y-6">
                  {results.length > 1 && (
                    <div className="text-sm font-semibold text-muted-foreground px-2">
                      Transakcja {idx + 1} / {results.length}
                    </div>
                  )}
                  <TransactionDetails transaction={result.transaction} />
                  <RiskGauge score={result.risk_score} decision={result.decision} />
                  <AlertsList rules={result.rules_triggered} />
                  <FeatureImportance features={result.features} />
                  {idx < results.length - 1 && (
                    <div className="border-t pt-6" />
                  )}
                </div>
              ))
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <div className="inline-block p-4 bg-primary/10 rounded-full">
                    <Shield className="w-12 h-12 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Gotowy do analizy
                    </h3>
                    <p className="text-muted-foreground max-w-md">
                      Wczytaj dane transakcji z lewej strony aby rozpocząć analizę
                      ryzyka fraudu. System wykorzystuje 6 reguł hard i 8 reguł soft
                      do wykrywania podejrzanych wzorców.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-12 p-6 border rounded-lg bg-card/50">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            O systemie
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
            <div>
              <p className="font-medium text-foreground mb-1">Hard Rules (6)</p>
              <p>Automatyczne blokady dla transakcji wysokiego ryzyka</p>
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">Soft Rules (8)</p>
              <p>Alerty wymagające weryfikacji manualnej</p>
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">Feature Analysis</p>
              <p>Analiza 6 najważniejszych cech transakcji</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
