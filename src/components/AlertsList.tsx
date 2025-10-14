import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Rule } from "@/types/fraud";
import { AlertTriangle, Shield, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface AlertsListProps {
  rules: Rule[];
  className?: string;
}

export const AlertsList = ({ rules, className }: AlertsListProps) => {
  const triggeredRules = rules.filter(r => r.triggered);

  if (triggeredRules.length === 0) {
    return (
      <Card className={cn("glow-border border-none bg-[hsla(233,52%,12%,0.6)] backdrop-blur", className)}>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-lg">
            <span className="flex size-9 items-center justify-center rounded-lg bg-success/15 text-success">
              <Shield className="w-5 h-5" />
            </span>
            Brak alertów
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Nie wykryto podejrzanych wzorców w transakcji.
          </p>
        </CardContent>
      </Card>
    );
  }

  const getIcon = (type: string) => {
    if (type === "BLOCK") return <AlertTriangle className="w-4 h-4" />;
    if (type === "HOLD") return <Shield className="w-4 h-4" />;
    return <Info className="w-4 h-4" />;
  };

  const getBadgeVariant = (type: string) => {
    if (type === "BLOCK") return "destructive";
    if (type === "HOLD") return "default";
    return "secondary";
  };

  return (
    <Card className={cn("glow-border border-none bg-[hsla(233,52%,12%,0.6)] backdrop-blur", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-lg">
          <span className="flex size-9 items-center justify-center rounded-lg bg-warning/20 text-warning">
            <AlertTriangle className="w-5 h-5" />
          </span>
          Wykryte alerty ({triggeredRules.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-2">
        {triggeredRules.map((rule) => (
          <div
            key={rule.id}
            className="rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:-translate-y-[2px] hover:bg-white/10"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                {getIcon(rule.type)}
                <span className="font-semibold">{rule.name}</span>
              </div>
              <Badge variant={getBadgeVariant(rule.type)}>
                {rule.type}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{rule.reason}</p>
            <div className="mt-2 text-xs text-muted-foreground">
              Waga: {rule.weight} | ID: {rule.id}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
