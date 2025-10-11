import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileJson, Sparkles } from "lucide-react";
import { TransactionWithProfile } from "@/types/fraud";
import { demoDataTemplate, generateDemoTransaction } from "@/lib/demoData";
import { useToast } from "@/hooks/use-toast";

interface TransactionUploadProps {
  onAnalyze: (transaction: TransactionWithProfile) => void;
}

export const TransactionUpload = ({ onAnalyze }: TransactionUploadProps) => {
  const [jsonInput, setJsonInput] = useState("");
  const { toast } = useToast();

  const handleAnalyze = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      
      // Walidacja podstawowych pól
      if (!parsed.client_id || !parsed.amount || !parsed.profile) {
        throw new Error("Brakujące wymagane pola: client_id, amount, profile");
      }

      onAnalyze(parsed as TransactionWithProfile);
      toast({
        title: "Analiza rozpoczęta",
        description: "Przetwarzanie transakcji...",
      });
    } catch (error) {
      toast({
        title: "Błąd parsowania JSON",
        description: error instanceof Error ? error.message : "Nieprawidłowy format danych",
        variant: "destructive",
      });
    }
  };

  const loadDemo = (risk: "low" | "medium" | "high") => {
    const demo = generateDemoTransaction(risk);
    setJsonInput(JSON.stringify(demo, null, 2));
    toast({
      title: "Załadowano demo",
      description: `Przykładowa transakcja: ${risk} risk`,
    });
  };

  const loadTemplate = () => {
    setJsonInput(demoDataTemplate);
    toast({
      title: "Załadowano szablon",
      description: "Możesz teraz edytować dane",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileJson className="w-5 h-5 text-primary" />
          Dane transakcji (JSON)
        </CardTitle>
        <CardDescription>
          Wklej JSON z danymi transakcji lub wczytaj przykład
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={loadTemplate}>
            <Upload className="w-4 h-4 mr-2" />
            Szablon
          </Button>
          <Button variant="outline" size="sm" onClick={() => loadDemo("low")}>
            <Sparkles className="w-4 h-4 mr-2" />
            Demo: Niskie ryzyko
          </Button>
          <Button variant="outline" size="sm" onClick={() => loadDemo("medium")}>
            <Sparkles className="w-4 h-4 mr-2" />
            Demo: Średnie ryzyko
          </Button>
          <Button variant="outline" size="sm" onClick={() => loadDemo("high")}>
            <Sparkles className="w-4 h-4 mr-2" />
            Demo: Wysokie ryzyko
          </Button>
        </div>

        <Textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Wklej JSON tutaj..."
          className="font-mono text-sm min-h-[300px]"
        />

        <Button 
          onClick={handleAnalyze} 
          className="w-full"
          disabled={!jsonInput.trim()}
        >
          <Upload className="w-4 h-4 mr-2" />
          Analizuj transakcję
        </Button>
      </CardContent>
    </Card>
  );
};
