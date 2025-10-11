import { Card } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, Shield } from "lucide-react";

interface RiskGaugeProps {
  score: number;
  decision: "SAFE" | "REVIEW" | "BLOCK";
}

export const RiskGauge = ({ score, decision }: RiskGaugeProps) => {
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
    if (decision === "BLOCK") return "bg-gradient-to-br from-destructive/10 to-destructive/5";
    if (decision === "REVIEW") return "bg-gradient-to-br from-warning/10 to-warning/5";
    return "bg-gradient-to-br from-success/10 to-success/5";
  };

  return (
    <Card className={`p-8 ${getBgGradient()} border-2`}>
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className={getColor()}>
          {getIcon()}
        </div>
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-2">{score.toFixed(1)}%</h3>
          <p className={`text-lg font-semibold ${getColor()}`}>{getLabel()}</p>
        </div>
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              decision === "BLOCK"
                ? "bg-destructive"
                : decision === "REVIEW"
                ? "bg-warning"
                : "bg-success"
            }`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    </Card>
  );
};
