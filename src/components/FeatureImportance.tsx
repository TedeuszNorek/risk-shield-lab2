import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

interface Feature {
  name: string;
  value: number;
  importance: number;
}

interface FeatureImportanceProps {
  features: Feature[];
}

export const FeatureImportance = ({ features }: FeatureImportanceProps) => {
  const topFeatures = features.slice(0, 6);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Najważniejsze cechy
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {topFeatures.map((feature, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">{feature.name}</span>
              <span className="text-muted-foreground">
                {feature.value.toFixed(2)}
              </span>
            </div>
            <div className="relative h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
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
