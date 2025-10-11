import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, FileJson, Sparkles, CheckCircle2, AlertTriangle } from "lucide-react";
import { TransactionWithProfile } from "@/types/fraud";
import { demoDataTemplate, generateDemoTransaction } from "@/lib/demoData";
import { validateTransactionInput, minimalValidExample } from "@/lib/validation";
import { useToast } from "@/hooks/use-toast";

interface TransactionUploadProps {
  onAnalyze: (transaction: TransactionWithProfile) => void;
}

export const TransactionUpload = ({ onAnalyze }: TransactionUploadProps) => {
  const [jsonInput, setJsonInput] = useState("");
  const [isArray, setIsArray] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  }, [jsonInput]);

  // Detect array input
  useEffect(() => {
    try {
      const parsed = JSON.parse(jsonInput);
      setIsArray(Array.isArray(parsed));
    } catch {
      setIsArray(false);
    }
  }, [jsonInput]);

  const handleAnalyze = () => {
    const result = validateTransactionInput(jsonInput);
    
    if (!result.ok) {
      toast({
        title: "Błąd walidacji JSON",
        description: (
          <div className="space-y-1">
            {result.errors?.map((err, i) => (
              <div key={i} className="text-sm">{err}</div>
            ))}
          </div>
        ),
        variant: "destructive",
      });
      return;
    }

    if (result.isArray) {
      // Dla tablicy analizuj pierwszy element
      const firstTransaction = result.data[0];
      onAnalyze(firstTransaction as TransactionWithProfile);
      toast({
        title: "Analiza rozpoczęta",
        description: `Przetwarzanie pierwszej transakcji z ${result.data.length} elementów tablicy...`,
      });
    } else {
      onAnalyze(result.data as TransactionWithProfile);
      toast({
        title: "Analiza rozpoczęta",
        description: "Przetwarzanie transakcji...",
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

  const loadMinimalExample = () => {
    setJsonInput(JSON.stringify(minimalValidExample, null, 2));
    toast({
      title: "Załadowano minimalny przykład",
      description: "Obiekt z wymaganymi polami",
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
          <Button variant="outline" size="sm" onClick={loadMinimalExample}>
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Przykład (valid)
          </Button>
          <Button variant="outline" size="sm" onClick={loadTemplate}>
            <Upload className="w-4 h-4 mr-2" />
            Pełny szablon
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

        {isArray && jsonInput.trim() && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Wklejono tablicę – przetworzymy każdy element. Analiza obejmie pierwszy element z tablicy.
            </AlertDescription>
          </Alert>
        )}

        <Textarea
          ref={textareaRef}
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Wklej JSON tutaj (pojedynczy obiekt lub tablica)..."
          className="font-mono text-sm min-h-[300px] max-h-[600px] overflow-auto resize-none"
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
