import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertCircle,
  ArrowUpFromLine,
  CheckCircle2,
  Info,
  Loader2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useCreateWithdrawalRequest,
  useGetCallerUserProfile,
  useSaveCallerUserProfile,
} from "../hooks/useQueries";

export default function WithdrawPage() {
  const [amount, setAmount] = useState("");
  const [editingUpi, setEditingUpi] = useState(false);
  const [newUpiId, setNewUpiId] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { data: profile } = useGetCallerUserProfile();
  const createWithdrawal = useCreateWithdrawalRequest();
  const saveProfile = useSaveCallerUserProfile();

  const amountNum = Number.parseFloat(amount);
  const inrBalance = profile?.inrBalance ?? 0;
  const isValidAmount =
    !Number.isNaN(amountNum) && amountNum > 0 && amountNum <= inrBalance;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidAmount) {
      if (amountNum <= 0) toast.error("Amount must be greater than 0");
      else toast.error("Insufficient INR balance");
      return;
    }

    if (!profile?.upiId) {
      toast.error("Please set a UPI ID first");
      return;
    }

    try {
      await createWithdrawal.mutateAsync(amountNum);
      setSubmitted(true);
      toast.success("Withdrawal request submitted!");
    } catch {
      toast.error("Failed to submit withdrawal. Please try again.");
    }
  };

  const handleUpdateUpi = async () => {
    if (!newUpiId.trim() || !profile) return;
    try {
      await saveProfile.mutateAsync({ ...profile, upiId: newUpiId.trim() });
      setEditingUpi(false);
      setNewUpiId("");
      toast.success("UPI ID updated!");
    } catch {
      toast.error("Failed to update UPI ID");
    }
  };

  const handleReset = () => {
    setAmount("");
    setSubmitted(false);
    createWithdrawal.reset();
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl gradient-success flex items-center justify-center">
            <ArrowUpFromLine className="h-4 w-4 text-background" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Withdraw INR
          </h1>
        </div>
        <p className="text-muted-foreground text-sm ml-12">
          Transfer INR to your UPI account
        </p>
      </motion.div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          data-ocid="withdraw.success_state"
          className="glass border border-success/30 rounded-2xl p-8 text-center card-glow-success"
        >
          <CheckCircle2 className="h-14 w-14 text-success mx-auto mb-4" />
          <h2 className="font-display text-xl font-bold text-foreground mb-2">
            Withdrawal Requested!
          </h2>
          <p className="text-muted-foreground text-sm mb-2">
            Your withdrawal of{" "}
            <span className="text-success font-semibold">
              ₹{amountNum.toLocaleString("en-IN")}
            </span>{" "}
            has been submitted for processing.
          </p>
          <p className="text-muted-foreground text-sm mb-6">
            Funds will be sent to{" "}
            <span className="font-mono text-foreground">{profile?.upiId}</span>
          </p>
          <Button
            onClick={handleReset}
            className="gradient-success text-background font-semibold hover:opacity-90"
          >
            Make Another Withdrawal
          </Button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass border border-border rounded-2xl p-6 space-y-5"
        >
          {/* INR Balance */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-success/5 border border-success/20">
            <span className="text-sm text-muted-foreground">
              Available INR Balance
            </span>
            <span className="font-display font-bold text-success text-lg">
              ₹{inrBalance.toLocaleString("en-IN")}
            </span>
          </div>

          {/* UPI ID */}
          <div className="p-4 rounded-xl bg-muted border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-1">
                  Withdrawal UPI ID
                </p>
                {editingUpi ? (
                  <div className="flex items-center gap-2 mt-2">
                    <Input
                      type="text"
                      placeholder="yourname@upi"
                      value={newUpiId}
                      onChange={(e) => setNewUpiId(e.target.value)}
                      className="bg-muted border-border focus:border-success h-9 font-mono text-sm w-52"
                    />
                    <Button
                      size="sm"
                      onClick={handleUpdateUpi}
                      disabled={saveProfile.isPending}
                      className="gradient-success text-background text-xs h-9"
                    >
                      {saveProfile.isPending ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        "Save"
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setEditingUpi(false)}
                      className="text-xs h-9"
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <p className="font-mono text-foreground font-medium">
                    {profile?.upiId || "Not set"}
                  </p>
                )}
              </div>
              {!editingUpi && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditingUpi(true);
                    setNewUpiId(profile?.upiId ?? "");
                  }}
                  className="text-muted-foreground hover:text-foreground text-xs"
                >
                  Edit
                </Button>
              )}
            </div>
          </div>

          <div className="flex gap-3 p-4 rounded-xl bg-teal/5 border border-teal/20">
            <Info className="h-4 w-4 text-teal shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">
              Withdrawals require admin approval. Funds will be transferred
              after approval.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label
                htmlFor="withdraw-amount"
                className="text-foreground font-medium"
              >
                INR Amount to Withdraw
              </Label>
              <Input
                id="withdraw-amount"
                type="number"
                placeholder="Enter INR amount"
                min={1}
                max={inrBalance}
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                data-ocid="withdraw.amount_input"
                className="bg-muted border-border focus:border-success h-11 font-mono"
                required
              />
              {amount && !Number.isNaN(amountNum) && amountNum > inrBalance && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Insufficient INR balance
                </p>
              )}
              {amount && !Number.isNaN(amountNum) && amountNum <= 0 && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Amount must be greater than 0
                </p>
              )}
            </div>

            {createWithdrawal.isPending && (
              <div
                data-ocid="withdraw.loading_state"
                className="flex items-center gap-2 text-muted-foreground text-sm"
              >
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting withdrawal request...
              </div>
            )}

            {createWithdrawal.isError && (
              <div
                data-ocid="withdraw.error_state"
                className="flex items-center gap-2 text-destructive text-sm p-3 rounded-lg bg-destructive/10 border border-destructive/20"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                Failed to submit withdrawal. Please try again.
              </div>
            )}

            <Button
              type="submit"
              disabled={
                createWithdrawal.isPending || !isValidAmount || !profile?.upiId
              }
              data-ocid="withdraw.submit_button"
              className="w-full gradient-success text-background font-semibold h-11 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {createWithdrawal.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Request Withdrawal"
              )}
            </Button>
          </form>
        </motion.div>
      )}
    </div>
  );
}
