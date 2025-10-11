import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Rule } from "@/types/fraud";
import { AlertTriangle, Shield, Info } from "lucide-react";

interface AlertsListProps {
  rules: Rule[];
}

export const AlertsList = ({ rules }: AlertsListProps) => {
  const triggeredRules = rules.filter(r => r.triggered);

  if (triggeredRules.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-success" />
            Brak alertów
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-warning" />
          Wykryte alerty ({triggeredRules.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {triggeredRules.map((rule) => (
          <div
            key={rule.id}
            className="p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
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
