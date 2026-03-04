import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Clock, Loader2, Shield, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  useApproveDeposit,
  useApproveWithdrawal,
  useGetPendingDeposits,
  useGetPendingWithdrawals,
  useRejectDeposit,
  useRejectWithdrawal,
} from "../hooks/useQueries";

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

function truncatePrincipal(p: { toString(): string }): string {
  const str = p.toString();
  return str.length > 20 ? `${str.slice(0, 10)}...${str.slice(-6)}` : str;
}

export default function AdminPage() {
  const { data: deposits, isLoading: depositsLoading } =
    useGetPendingDeposits();
  const { data: withdrawals, isLoading: withdrawalsLoading } =
    useGetPendingWithdrawals();
  const approveDeposit = useApproveDeposit();
  const rejectDeposit = useRejectDeposit();
  const approveWithdrawal = useApproveWithdrawal();
  const rejectWithdrawal = useRejectWithdrawal();

  const handleApproveDeposit = async (id: bigint) => {
    try {
      await approveDeposit.mutateAsync(id);
      toast.success("Deposit approved successfully");
    } catch {
      toast.error("Failed to approve deposit");
    }
  };

  const handleRejectDeposit = async (id: bigint) => {
    try {
      await rejectDeposit.mutateAsync(id);
      toast.success("Deposit rejected");
    } catch {
      toast.error("Failed to reject deposit");
    }
  };

  const handleApproveWithdrawal = async (id: bigint) => {
    try {
      await approveWithdrawal.mutateAsync(id);
      toast.success("Withdrawal approved successfully");
    } catch {
      toast.error("Failed to approve withdrawal");
    }
  };

  const handleRejectWithdrawal = async (id: bigint) => {
    try {
      await rejectWithdrawal.mutateAsync(id);
      toast.success("Withdrawal rejected");
    } catch {
      toast.error("Failed to reject withdrawal");
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl gradient-gold flex items-center justify-center">
            <Shield className="h-4 w-4 text-background" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Admin Panel
          </h1>
        </div>
        <p className="text-muted-foreground text-sm ml-12">
          Review and approve pending deposits and withdrawals
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Tabs defaultValue="deposits">
          <TabsList className="bg-muted border border-border rounded-xl p-1 h-auto mb-6">
            <TabsTrigger
              value="deposits"
              data-ocid="admin.deposits_tab"
              className="rounded-lg data-[state=active]:gradient-gold data-[state=active]:text-background font-medium px-6 py-2"
            >
              <span className="mr-2">Deposits</span>
              {deposits && deposits.length > 0 && (
                <Badge className="bg-gold/20 text-gold border-gold/30 text-xs px-1.5 py-0">
                  {deposits.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="withdrawals"
              data-ocid="admin.withdrawals_tab"
              className="rounded-lg data-[state=active]:gradient-success data-[state=active]:text-background font-medium px-6 py-2"
            >
              <span className="mr-2">Withdrawals</span>
              {withdrawals && withdrawals.length > 0 && (
                <Badge className="bg-success/20 text-success border-success/30 text-xs px-1.5 py-0">
                  {withdrawals.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* ── Deposits ── */}
          <TabsContent value="deposits">
            {depositsLoading ? (
              <div className="glass border border-border rounded-2xl p-4 space-y-3">
                {["sk-d1", "sk-d2", "sk-d3"].map((k) => (
                  <Skeleton key={k} className="h-20 w-full rounded-xl" />
                ))}
              </div>
            ) : !deposits || deposits.length === 0 ? (
              <div
                data-ocid="admin.deposits_empty_state"
                className="glass border border-border rounded-2xl p-16 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  No Pending Deposits
                </h3>
                <p className="text-muted-foreground text-sm">
                  All deposit requests have been processed.
                </p>
              </div>
            ) : (
              <div className="glass border border-border rounded-2xl overflow-hidden">
                {deposits.map((deposit, i) => (
                  <div
                    key={deposit.id.toString()}
                    className="p-5 border-b border-border last:border-0 hover:bg-accent/5 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-display font-bold text-gold text-xl">
                            {deposit.amount.toFixed(2)} USDT
                          </span>
                          <Badge className="bg-yellow-500/15 text-yellow-400 border-yellow-500/30 text-xs">
                            Pending
                          </Badge>
                        </div>
                        <div className="flex flex-col gap-1">
                          <p className="text-sm text-muted-foreground">
                            <span className="text-foreground/60">User:</span>{" "}
                            <span className="font-mono text-xs">
                              {truncatePrincipal(deposit.user)}
                            </span>
                          </p>
                          <p className="text-sm text-muted-foreground">
                            <span className="text-foreground/60">Ref:</span>{" "}
                            <span className="font-mono text-xs break-all">
                              {deposit.reference}
                            </span>
                          </p>
                          <p className="text-xs text-muted-foreground font-mono">
                            {formatDate(deposit.timestamp)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          size="sm"
                          onClick={() => handleApproveDeposit(deposit.id)}
                          disabled={
                            approveDeposit.isPending || rejectDeposit.isPending
                          }
                          data-ocid={`admin.deposit_approve_button.${i + 1}`}
                          className="gradient-success text-background font-semibold hover:opacity-90 h-9 px-4"
                        >
                          {approveDeposit.isPending ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <>
                              <CheckCircle className="h-3.5 w-3.5 mr-1.5" />
                              Approve
                            </>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRejectDeposit(deposit.id)}
                          disabled={
                            approveDeposit.isPending || rejectDeposit.isPending
                          }
                          data-ocid={`admin.deposit_reject_button.${i + 1}`}
                          className="border-destructive/50 text-destructive hover:bg-destructive/10 h-9 px-4"
                        >
                          {rejectDeposit.isPending ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <>
                              <XCircle className="h-3.5 w-3.5 mr-1.5" />
                              Reject
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* ── Withdrawals ── */}
          <TabsContent value="withdrawals">
            {withdrawalsLoading ? (
              <div className="glass border border-border rounded-2xl p-4 space-y-3">
                {["sk-w1", "sk-w2", "sk-w3"].map((k) => (
                  <Skeleton key={k} className="h-20 w-full rounded-xl" />
                ))}
              </div>
            ) : !withdrawals || withdrawals.length === 0 ? (
              <div
                data-ocid="admin.withdrawals_empty_state"
                className="glass border border-border rounded-2xl p-16 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted border border-border flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  No Pending Withdrawals
                </h3>
                <p className="text-muted-foreground text-sm">
                  All withdrawal requests have been processed.
                </p>
              </div>
            ) : (
              <div className="glass border border-border rounded-2xl overflow-hidden">
                {withdrawals.map((withdrawal, i) => (
                  <div
                    key={withdrawal.id.toString()}
                    className="p-5 border-b border-border last:border-0 hover:bg-accent/5 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-display font-bold text-success text-xl">
                            ₹{withdrawal.amount.toLocaleString("en-IN")}
                          </span>
                          <Badge className="bg-yellow-500/15 text-yellow-400 border-yellow-500/30 text-xs">
                            Pending
                          </Badge>
                        </div>
                        <div className="flex flex-col gap-1">
                          <p className="text-sm text-muted-foreground">
                            <span className="text-foreground/60">User:</span>{" "}
                            <span className="font-mono text-xs">
                              {truncatePrincipal(withdrawal.user)}
                            </span>
                          </p>
                          <p className="text-sm text-muted-foreground">
                            <span className="text-foreground/60">UPI:</span>{" "}
                            <span className="font-mono text-xs">
                              {withdrawal.upiId}
                            </span>
                          </p>
                          <p className="text-xs text-muted-foreground font-mono">
                            {formatDate(withdrawal.timestamp)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          size="sm"
                          onClick={() => handleApproveWithdrawal(withdrawal.id)}
                          disabled={
                            approveWithdrawal.isPending ||
                            rejectWithdrawal.isPending
                          }
                          data-ocid={`admin.withdrawal_approve_button.${i + 1}`}
                          className="gradient-success text-background font-semibold hover:opacity-90 h-9 px-4"
                        >
                          {approveWithdrawal.isPending ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <>
                              <CheckCircle className="h-3.5 w-3.5 mr-1.5" />
                              Approve
                            </>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRejectWithdrawal(withdrawal.id)}
                          disabled={
                            approveWithdrawal.isPending ||
                            rejectWithdrawal.isPending
                          }
                          data-ocid={`admin.withdrawal_reject_button.${i + 1}`}
                          className="border-destructive/50 text-destructive hover:bg-destructive/10 h-9 px-4"
                        >
                          {rejectWithdrawal.isPending ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <>
                              <XCircle className="h-3.5 w-3.5 mr-1.5" />
                              Reject
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
