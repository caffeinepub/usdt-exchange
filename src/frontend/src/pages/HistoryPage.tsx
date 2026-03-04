import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Clock,
  RefreshCw,
} from "lucide-react";
import { motion } from "motion/react";
import { Variant_deposit_withdrawal_exchange } from "../backend.d";
import { useGetTransactionHistory } from "../hooks/useQueries";

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function TransactionIcon({
  type,
}: { type: Variant_deposit_withdrawal_exchange }) {
  switch (type) {
    case Variant_deposit_withdrawal_exchange.deposit:
      return (
        <div className="w-9 h-9 rounded-xl gradient-gold flex items-center justify-center shrink-0">
          <ArrowDownToLine className="h-4 w-4 text-background" />
        </div>
      );
    case Variant_deposit_withdrawal_exchange.exchange:
      return (
        <div className="w-9 h-9 rounded-xl gradient-teal flex items-center justify-center shrink-0">
          <RefreshCw className="h-4 w-4 text-background" />
        </div>
      );
    case Variant_deposit_withdrawal_exchange.withdrawal:
      return (
        <div className="w-9 h-9 rounded-xl gradient-success flex items-center justify-center shrink-0">
          <ArrowUpFromLine className="h-4 w-4 text-background" />
        </div>
      );
  }
}

function TransactionBadge({
  type,
}: { type: Variant_deposit_withdrawal_exchange }) {
  switch (type) {
    case Variant_deposit_withdrawal_exchange.deposit:
      return (
        <Badge className="bg-gold/15 text-gold border-gold/30 text-xs font-medium">
          Deposit
        </Badge>
      );
    case Variant_deposit_withdrawal_exchange.exchange:
      return (
        <Badge className="bg-teal/15 text-teal border-teal/30 text-xs font-medium">
          Exchange
        </Badge>
      );
    case Variant_deposit_withdrawal_exchange.withdrawal:
      return (
        <Badge className="bg-success/15 text-success border-success/30 text-xs font-medium">
          Withdrawal
        </Badge>
      );
  }
}

function AmountDisplay({
  type,
  amount,
}: {
  type: Variant_deposit_withdrawal_exchange;
  amount: number;
}) {
  switch (type) {
    case Variant_deposit_withdrawal_exchange.deposit:
      return (
        <span className="font-mono font-semibold text-gold">
          +{amount.toFixed(2)} USDT
        </span>
      );
    case Variant_deposit_withdrawal_exchange.exchange:
      return (
        <span className="font-mono font-semibold text-teal">
          {amount.toFixed(2)} USDT
        </span>
      );
    case Variant_deposit_withdrawal_exchange.withdrawal:
      return (
        <span className="font-mono font-semibold text-success">
          -₹{amount.toLocaleString("en-IN")}
        </span>
      );
  }
}

export default function HistoryPage() {
  const { data: transactions, isLoading } = useGetTransactionHistory();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-muted border border-border flex items-center justify-center">
            <Clock className="h-4 w-4 text-muted-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Transaction History
          </h1>
        </div>
        <p className="text-muted-foreground text-sm ml-12">
          All your deposits, exchanges, and withdrawals
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {isLoading ? (
          <div
            className="glass border border-border rounded-2xl overflow-hidden"
            data-ocid="history.table"
          >
            {["sk-1", "sk-2", "sk-3", "sk-4", "sk-5"].map((k) => (
              <div
                key={k}
                className="flex items-center gap-4 p-4 border-b border-border last:border-0"
              >
                <Skeleton className="w-9 h-9 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
        ) : !transactions || transactions.length === 0 ? (
          <div
            data-ocid="history.empty_state"
            className="glass border border-border rounded-2xl p-16 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center mx-auto mb-4">
              <Clock className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              No Transactions Yet
            </h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
              Your transaction history will appear here once you make a deposit
              or exchange.
            </p>
          </div>
        ) : (
          <div
            className="glass border border-border rounded-2xl overflow-hidden"
            data-ocid="history.table"
          >
            {transactions.map((tx, i) => (
              <motion.div
                key={tx.id.toString()}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="flex items-center gap-4 p-4 border-b border-border last:border-0 hover:bg-accent/5 transition-colors"
                data-ocid={"history.row"}
              >
                <TransactionIcon type={tx.transactionType} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <TransactionBadge type={tx.transactionType} />
                  </div>
                  <p className="text-sm text-foreground truncate">
                    {tx.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                    {formatDate(tx.timestamp)}
                  </p>
                </div>
                <AmountDisplay type={tx.transactionType} amount={tx.amount} />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
