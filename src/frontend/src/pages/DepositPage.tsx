import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertCircle,
  ArrowDownToLine,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateDeposit } from "../hooks/useQueries";

export default function DepositPage() {
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const createDeposit = useCreateDeposit();

  const amountNum = Number.parseFloat(amount);
  const isValidAmount = !Number.isNaN(amountNum) && amountNum >= 10;
  const inrPreview = isValidAmount
    ? (amountNum * 118).toLocaleString("en-IN")
    : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidAmount) {
      toast.error("Minimum deposit is 10 USDT");
      return;
    }
    if (!reference.trim()) {
      toast.error("Transaction reference is required");
      return;
    }

    try {
      await createDeposit.mutateAsync({
        amount: amountNum,
        reference: reference.trim(),
      });
      setSubmitted(true);
      toast.success("Deposit request submitted!");
    } catch {
      toast.error("Failed to submit deposit. Please try again.");
    }
  };

  const handleReset = () => {
    setAmount("");
    setReference("");
    setSubmitted(false);
    createDeposit.reset();
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl gradient-gold flex items-center justify-center">
            <ArrowDownToLine className="h-4 w-4 text-background" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Deposit USDT
          </h1>
        </div>
        <p className="text-muted-foreground text-sm ml-12">
          Submit your deposit for admin review
        </p>
      </motion.div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          data-ocid="deposit.success_state"
          className="glass border border-success/30 rounded-2xl p-8 text-center card-glow-success"
        >
          <CheckCircle2 className="h-14 w-14 text-success mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-foreground mb-2">
            Deposit Submitted!
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Your deposit of{" "}
            <span className="text-gold font-semibold">{amountNum} USDT</span>{" "}
            has been submitted for review. USDT will be credited to your account
            after admin approval.
          </p>
          <Button
            onClick={handleReset}
            className="gradient-gold text-background font-semibold hover:opacity-90"
          >
            Make Another Deposit
          </Button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass border border-border rounded-2xl p-6"
        >
          {/* Deposit Address Section */}
          <div className="flex flex-col items-center gap-4 p-5 mb-5 rounded-xl border border-teal/30 bg-teal/5">
            <p className="text-sm font-semibold text-foreground">
              Send USDT to this address
            </p>
            <img
              src="/assets/uploads/Screenshot-2026-03-04-201019-1.png"
              alt="USDT Deposit QR Code"
              className="w-40 h-40 rounded-xl object-contain border border-border"
            />
            <div className="flex items-center gap-2 w-full">
              <code className="flex-1 text-xs font-mono text-teal bg-muted rounded-lg px-3 py-2 break-all select-all">
                TTv5LNczW5ETb17i9ZF6CRDLtc9E9uLZXM
              </code>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(
                    "TTv5LNczW5ETb17i9ZF6CRDLtc9E9uLZXM",
                  );
                  toast.success("Address copied!");
                }}
                data-ocid="deposit.copy_address_button"
                className="shrink-0 p-2 rounded-lg bg-teal/10 hover:bg-teal/20 text-teal transition-colors border border-teal/20"
                title="Copy address"
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Network: TRON (TRC-20) · Min deposit: 10 USDT
            </p>
          </div>

          {/* Info Banner */}
          <div className="flex gap-3 p-4 rounded-xl bg-gold/5 border border-gold/20 mb-6">
            <Info className="h-4 w-4 text-gold shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-foreground font-medium">
                Minimum deposit: 10 USDT
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Your USDT balance will be updated after admin approval
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-foreground font-medium">
                USDT Amount
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount (min. 10 USDT)"
                min={10}
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                data-ocid="deposit.amount_input"
                className="bg-muted border-border focus:border-gold h-11 font-mono"
                required
              />
              {amount && !isValidAmount && (
                <div
                  className="flex items-center gap-1.5 text-destructive text-xs"
                  data-ocid="deposit.error_state"
                >
                  <AlertCircle className="h-3.5 w-3.5" />
                  Minimum deposit is 10 USDT
                </div>
              )}
              {inrPreview && (
                <p className="text-xs text-success font-medium">
                  ≈ ₹{inrPreview} INR will be credited after exchange
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="reference"
                className="text-foreground font-medium"
              >
                Transaction Reference / Hash
              </Label>
              <Input
                id="reference"
                type="text"
                placeholder="e.g. 0x1a2b3c4d5e6f..."
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                data-ocid="deposit.reference_input"
                className="bg-muted border-border focus:border-gold h-11 font-mono"
                required
              />
              <p className="text-xs text-muted-foreground">
                Provide the blockchain transaction hash for verification
              </p>
            </div>

            {createDeposit.isPending && (
              <div
                data-ocid="deposit.loading_state"
                className="flex items-center gap-2 text-muted-foreground text-sm"
              >
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting your deposit request...
              </div>
            )}

            {createDeposit.isError && (
              <div
                data-ocid="deposit.error_state"
                className="flex items-center gap-2 text-destructive text-sm p-3 rounded-lg bg-destructive/10 border border-destructive/20"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                Failed to submit deposit. Please try again.
              </div>
            )}

            <Button
              type="submit"
              disabled={
                createDeposit.isPending || !isValidAmount || !reference.trim()
              }
              data-ocid="deposit.submit_button"
              className="w-full gradient-gold text-background font-semibold h-11 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {createDeposit.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Deposit Request"
              )}
            </Button>
          </form>
        </motion.div>
      )}
    </div>
  );
}
