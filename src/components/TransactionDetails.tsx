import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TransactionWithProfile } from "@/types/fraud";
import { User, Building, ArrowRightLeft, Globe, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface TransactionDetailsProps {
  transaction: TransactionWithProfile;
  className?: string;
}

export const TransactionDetails = ({ transaction, className }: TransactionDetailsProps) => {
  return (
    <Card className={cn("glow-border border-none bg-[hsla(233,52%,12%,0.6)] backdrop-blur", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-lg">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <ArrowRightLeft className="w-5 h-5" />
          </span>
          Szczegóły transakcji
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-2">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User className="w-4 h-4" />
              <span>Nadawca</span>
            </div>
            <p className="font-medium">{transaction.originator_name}</p>
            <p className="text-xs text-muted-foreground font-mono">
              {transaction.originator_account}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building className="w-4 h-4" />
              <span>Odbiorca</span>
            </div>
            <p className="font-medium">{transaction.beneficiary_name}</p>
            <p className="text-xs text-muted-foreground font-mono">
              {transaction.beneficiary_account}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Kwota</p>
            <p className="text-2xl font-bold text-primary">
              {transaction.amount.toLocaleString("pl-PL", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              PLN
            </p>
            <div className="flex gap-2">
              <Badge variant={transaction.direction === "outcome" ? "destructive" : "default"}>
                {transaction.direction === "outcome" ? "Wychodzące" : "Przychodzące"}
              </Badge>
              {transaction.international && (
                <Badge variant="outline">
                  <Globe className="w-3 h-3 mr-1" />
                  {transaction.country}
                </Badge>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4" />
              <span>Profil klienta</span>
            </div>
            <div className="space-y-1">
              <p className="text-sm">
                <span className="text-muted-foreground">Typ:</span>{" "}
                {transaction.profile.client_type}
              </p>
              <p className="text-sm">
                <span className="text-muted-foreground">Poziom ryzyka:</span>{" "}
                <Badge
                  variant={
                    transaction.profile.risk_level === "high" ||
                    transaction.profile.risk_level === "very_high"
                      ? "destructive"
                      : transaction.profile.risk_level === "medium"
                      ? "default"
                      : "secondary"
                  }
                >
                  {transaction.profile.risk_level}
                </Badge>
              </p>
              <p className="text-sm">
                <span className="text-muted-foreground">Wiek:</span>{" "}
                {transaction.profile.age_bucket}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4">
          <p className="mb-2 text-sm text-muted-foreground">Tytuł przelewu:</p>
          <p className="text-sm font-medium">{transaction.title}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div>
            <p className="text-xs text-muted-foreground">Saldo</p>
            <p className="font-semibold">
              {transaction.balance.toLocaleString("pl-PL")} PLN
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Data</p>
            <p className="font-semibold">
              {new Date(transaction.tx_ts).toLocaleString("pl-PL")}
            </p>
          </div>
          {transaction.ip_address && (
            <div>
              <p className="text-xs text-muted-foreground">IP Address</p>
              <p className="font-mono text-sm">{transaction.ip_address}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
