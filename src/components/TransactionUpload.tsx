import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, FileJson, Sparkles, CheckCircle2 } from "lucide-react";
import { TransactionWithProfile } from "@/types/fraud";
import { demoDataTemplate, generateDemoTransaction } from "@/lib/demoData";
import { validateTransactionInput, minimalValidExample } from "@/lib/validation";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface TransactionUploadProps {
  onAnalyze: (transactions: TransactionWithProfile | TransactionWithProfile[]) => void;
  className?: string;
}

export const TransactionUpload = ({ onAnalyze, className }: TransactionUploadProps) => {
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
      // Dla tablicy analizuj wszystkie elementy
      onAnalyze(result.data as TransactionWithProfile[]);
      toast({
        title: "Analiza rozpoczęta",
        description: `Przetwarzanie ${result.data.length} transakcji...`,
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
      title: "Załadowano scenariusz",
      description: `Symulacja: ${risk} risk`,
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
    <Card className={cn("glow-border border-none bg-[hsla(233,52%,12%,0.6)]/60 backdrop-blur-xl", className)}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-xl font-semibold">
          <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 via-primary/15 to-accent/20 text-primary shadow-inner shadow-primary/20">
            <FileJson className="w-5 h-5" />
          </span>
          Dane transakcji (JSON)
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Wklej JSON z danymi transakcji lub wczytaj przygotowany scenariusz i uruchom analizę w czasie rzeczywistym.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <Button
            variant="outline"
            onClick={loadMinimalExample}
            className="min-h-[48px] w-full justify-start whitespace-normal bg-white/5 px-3 text-left text-sm leading-tight hover:bg-white/10"
          >
            <CheckCircle2 className="mr-2 h-4 w-4 text-success" />
            Przykład
          </Button>
          <Button
            variant="outline"
            onClick={loadTemplate}
            className="min-h-[48px] w-full justify-start whitespace-normal bg-white/5 px-3 text-left text-sm leading-tight hover:bg-white/10"
          >
            <Upload className="mr-2 h-4 w-4 text-accent" />
            Szablon
          </Button>
          <Button
            variant="outline"
            onClick={() => loadDemo("low")}
            className="min-h-[48px] w-full justify-start whitespace-normal bg-white/5 px-3 text-left text-sm leading-tight hover:bg-white/10"
          >
            <Sparkles className="mr-2 h-4 w-4 text-success" />
            Niskie ryzyko
          </Button>
          <Button
            variant="outline"
            onClick={() => loadDemo("medium")}
            className="min-h-[48px] w-full justify-start whitespace-normal bg-white/5 px-3 text-left text-sm leading-tight hover:bg-white/10"
          >
            <Sparkles className="mr-2 h-4 w-4 text-warning" />
            Średnie ryzyko
          </Button>
          <Button
            variant="outline"
            onClick={() => loadDemo("high")}
            className="min-h-[48px] w-full justify-start whitespace-normal bg-white/5 px-3 text-left text-sm leading-tight hover:bg-white/10"
          >
            <Sparkles className="mr-2 h-4 w-4 text-destructive" />
            Wysokie ryzyko
          </Button>
          <Button
            variant="outline"
            onClick={handleAnalyze}
            disabled={!jsonInput.trim()}
            className="min-h-[48px] w-full justify-start whitespace-normal bg-gradient-to-r from-primary/80 to-accent/70 px-3 text-left text-sm leading-tight text-white hover:from-primary hover:to-accent disabled:from-primary/20 disabled:to-accent/20 disabled:text-muted-foreground"
          >
            <Upload className="mr-2 h-4 w-4" />
            Analiza
          </Button>
        </div>

        {isArray && jsonInput.trim() && (
          <Alert className="border-success/30 bg-success/5 text-success-foreground/80">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertDescription className="text-success-foreground/80">
              Wklejono tablicę – przetworzymy wszystkie elementy.
            </AlertDescription>
          </Alert>
        )}

        <Textarea
          ref={textareaRef}
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Wklej JSON tutaj (pojedynczy obiekt lub tablica)..."
          className="min-h-[300px] max-h-[600px] resize-none overflow-auto rounded-xl border border-white/10 bg-black/20 font-mono text-sm text-white shadow-inner shadow-black/30 focus:border-primary/60 focus:ring-2 focus:ring-primary/40"
        />

        <Button
          onClick={handleAnalyze}
          className="w-full"
          disabled={!jsonInput.trim()}
          variant="vortex"
        >
          <Upload className="w-4 h-4" />
          Uruchom analizę JSON
        </Button>
      </CardContent>
    </Card>
  );
};
