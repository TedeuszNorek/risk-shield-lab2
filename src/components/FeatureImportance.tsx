import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface Feature {
  name: string;
  value: number;
  importance: number;
}

interface FeatureImportanceProps {
  features: Feature[];
  className?: string;
}

export const FeatureImportance = ({ features, className }: FeatureImportanceProps) => {
  const topFeatures = features.slice(0, 6);

  return (
    <Card className={cn("glow-border border-none bg-[hsla(233,52%,12%,0.6)] backdrop-blur", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-lg">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <TrendingUp className="w-5 h-5" />
          </span>
          Najważniejsze cechy
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-2">
        {topFeatures.map((feature, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">{feature.name}</span>
              <span className="text-muted-foreground">
                {feature.value.toFixed(2)}
              </span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-black/25">
              <div
                className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-primary via-primary/80 to-accent transition-all duration-500"
                style={{ width: `${feature.importance}%` }}
              />
            </div>
            <div className="text-xs text-muted-foreground text-right">
              Istotność: {feature.importance}%
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
