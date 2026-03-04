import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertCircle,
  ArrowDown,
  CheckCircle2,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ExchangeStatus } from "../backend.d";
import {
  useExchangeUSDTToINR,
  useGetCallerUserProfile,
} from "../hooks/useQueries";

const EXCHANGE_RATE = 118;

export default function ExchangePage() {
  const [amount, setAmount] = useState("");
  const [lastResult, setLastResult] = useState<ExchangeStatus | null>(null);
  const { data: profile } = useGetCallerUserProfile();
  const exchange = useExchangeUSDTToINR();

  const amountNum = Number.parseFloat(amount);
  const usdtBalance = profile?.usdtBalance ?? 0;
  const isValidAmount =
    !Number.isNaN(amountNum) && amountNum >= 10 && amountNum <= usdtBalance;
  const inrToReceive = isValidAmount ? amountNum * EXCHANGE_RATE : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidAmount) {
      if (amountNum < 10) toast.error("Minimum exchange is 10 USDT");
      else toast.error("Insufficient USDT balance");
      return;
    }

    try {
      const result = await exchange.mutateAsync(amountNum);
      setLastResult(result);
      if (result === ExchangeStatus.success) {
        toast.success(
          `Exchanged ${amountNum} USDT for ₹${inrToReceive.toLocaleString("en-IN")} INR!`,
        );
        setAmount("");
      } else {
        toast.error("Exchange failed. Please try again.");
      }
    } catch {
      toast.error("Exchange failed. Please check your balance.");
    }
  };

  const handleReset = () => {
    setAmount("");
    setLastResult(null);
    exchange.reset();
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl gradient-teal flex items-center justify-center">
            <RefreshCw className="h-4 w-4 text-background" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Exchange USDT
          </h1>
        </div>
        <p className="text-muted-foreground text-sm ml-12">
          Convert your USDT to INR at ₹{EXCHANGE_RATE} per USDT
        </p>
      </motion.div>

      {lastResult === ExchangeStatus.success ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          data-ocid="exchange.success_state"
          className="glass border border-success/30 rounded-2xl p-8 text-center card-glow-success"
        >
          <CheckCircle2 className="h-14 w-14 text-success mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-foreground mb-2">
            Exchange Successful!
          </h2>
          <p className="text-muted-foreground text-sm mb-2">
            ₹{(amountNum * EXCHANGE_RATE).toLocaleString("en-IN")} INR has been
            added to your balance.
          </p>
          <Button
            onClick={handleReset}
            className="mt-4 gradient-teal text-background font-semibold hover:opacity-90"
          >
            Exchange More
          </Button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass border border-border rounded-2xl p-6 space-y-5"
        >
          {/* Balance Info */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-gold/5 border border-gold/20">
            <span className="text-sm text-muted-foreground">
              Available Balance
            </span>
            <span className="font-display font-bold text-gold text-lg">
              {usdtBalance.toFixed(2)} USDT
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* From */}
            <div className="space-y-2">
              <Label
                htmlFor="exchange-amount"
                className="text-foreground font-medium"
              >
                USDT Amount to Exchange
              </Label>
              <Input
                id="exchange-amount"
                type="number"
                placeholder="Enter USDT amount (min. 10)"
                min={10}
                max={usdtBalance}
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                data-ocid="exchange.amount_input"
                className="bg-muted border-border focus:border-teal h-11 font-mono"
                required
              />
              {amount && !Number.isNaN(amountNum) && amountNum < 10 && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Minimum exchange is 10 USDT
                </p>
              )}
              {amount &&
                !Number.isNaN(amountNum) &&
                amountNum > usdtBalance && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Insufficient balance
                  </p>
                )}
            </div>

            {/* Arrow */}
            {inrToReceive > 0 && (
              <div className="flex flex-col items-center py-2">
                <div className="w-8 h-8 rounded-full bg-teal/10 border border-teal/30 flex items-center justify-center">
                  <ArrowDown className="h-4 w-4 text-teal" />
                </div>
              </div>
            )}

            {/* Preview */}
            {inrToReceive > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-success/5 border border-success/20"
              >
                <p className="text-xs text-muted-foreground mb-1">
                  You will receive
                </p>
                <p className="font-display text-3xl font-bold text-success">
                  ₹{inrToReceive.toLocaleString("en-IN")}
                  <span className="text-base font-normal text-muted-foreground ml-2">
                    INR
                  </span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Rate: 1 USDT = ₹{EXCHANGE_RATE}
                </p>
              </motion.div>
            )}

            {exchange.isPending && (
              <div
                data-ocid="exchange.loading_state"
                className="flex items-center gap-2 text-muted-foreground text-sm"
              >
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing exchange...
              </div>
            )}

            {(exchange.isError || lastResult === ExchangeStatus.failed) && (
              <div
                data-ocid="exchange.error_state"
                className="flex items-center gap-2 text-destructive text-sm p-3 rounded-lg bg-destructive/10 border border-destructive/20"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                Exchange failed. Please check your balance and try again.
              </div>
            )}

            <Button
              type="submit"
              disabled={exchange.isPending || !isValidAmount}
              data-ocid="exchange.submit_button"
              className="w-full gradient-teal text-background font-semibold h-11 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {exchange.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Exchanging...
                </>
              ) : (
                `Exchange for ₹${isValidAmount ? inrToReceive.toLocaleString("en-IN") : "—"}`
              )}
            </Button>
          </form>
        </motion.div>
      )}
    </div>
  );
}
