import { Card } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface RiskGaugeProps {
  score: number;
  decision: "SAFE" | "REVIEW" | "BLOCK";
  className?: string;
}

export const RiskGauge = ({ score, decision, className }: RiskGaugeProps) => {
  const getColor = () => {
    if (decision === "BLOCK") return "text-destructive";
    if (decision === "REVIEW") return "text-warning";
    return "text-success";
  };

  const getIcon = () => {
    if (decision === "BLOCK") return <AlertTriangle className="w-12 h-12" />;
    if (decision === "REVIEW") return <Shield className="w-12 h-12" />;
    return <CheckCircle className="w-12 h-12" />;
  };

  const getLabel = () => {
    if (decision === "BLOCK") return "ZABLOKUJ";
    if (decision === "REVIEW") return "WERYFIKACJA";
    return "BEZPIECZNA";
  };

  const getBgGradient = () => {
    if (decision === "BLOCK") return "from-destructive/30 via-destructive/15";
    if (decision === "REVIEW") return "from-warning/30 via-warning/15";
    return "from-success/30 via-success/15";
  };

  return (
    <Card
      className={cn(
        "glow-border relative overflow-hidden rounded-2xl border-none bg-[hsla(233,52%,14%,0.65)] p-8 backdrop-blur",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br to-transparent opacity-80 blur-xl",
          getBgGradient(),
        )}
      />
      <div className="relative flex flex-col items-center justify-center space-y-6">
        <span className="text-xs uppercase tracking-[0.32em] text-muted-foreground">
          Wskaźnik ryzyka
        </span>
        <div className={cn("flex size-24 items-center justify-center rounded-full bg-white/5 text-white shadow-inner", getColor())}>
          {getIcon()}
        </div>
        <div className="text-center">
          <h3 className="text-5xl font-semibold tracking-tight">{score.toFixed(1)}%</h3>
          <p className={cn("mt-2 text-base font-semibold uppercase tracking-wide", getColor())}>
            {getLabel()}
          </p>
        </div>
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>0</span>
            <span>100</span>
          </div>
          <div className="relative h-3 overflow-hidden rounded-full bg-black/25">
            <div
              className={cn(
                "absolute inset-y-0 left-0 rounded-full transition-all duration-500",
                decision === "BLOCK"
                  ? "bg-destructive"
                  : decision === "REVIEW"
                  ? "bg-warning"
                  : "bg-success",
              )}
              style={{ width: `${Math.min(score, 100)}%` }}
            />
            <div
              className={cn(
                "absolute inset-y-0 left-0 w-full bg-gradient-to-r from-white/20 via-transparent to-transparent",
                decision === "BLOCK" ? "opacity-30" : "opacity-20",
              )}
              style={{ width: `${Math.min(score, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
};
