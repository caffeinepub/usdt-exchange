import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Clock,
  IndianRupee,
  RefreshCw,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useGetCallerUserProfile } from "../hooks/useQueries";

const EXCHANGE_RATE = 118;

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      duration: 0.5,
    },
  },
};

export default function DashboardPage() {
  const { data: profile, isLoading } = useGetCallerUserProfile();

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-3xl font-bold text-foreground">
          {isLoading ? (
            <Skeleton className="h-9 w-48" />
          ) : (
            <>
              Welcome back,{" "}
              <span className="text-gold">{profile?.name ?? "Trader"}</span>
            </>
          )}
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's your trading overview
        </p>
      </motion.div>

      {/* Balance Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {/* USDT Balance */}
        <motion.div
          variants={itemVariants}
          className="glass border border-border rounded-2xl p-6 card-glow-gold"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center">
              <Wallet className="h-5 w-5 text-background" />
            </div>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              USDT Balance
            </span>
          </div>
          {isLoading ? (
            <Skeleton className="h-10 w-32" />
          ) : (
            <p className="font-display text-4xl font-bold text-gold">
              {(profile?.usdtBalance ?? 0).toFixed(2)}
              <span className="text-lg font-normal text-muted-foreground ml-1">
                USDT
              </span>
            </p>
          )}
          <p className="text-muted-foreground text-sm mt-2">
            ≈ ₹
            {((profile?.usdtBalance ?? 0) * EXCHANGE_RATE).toLocaleString(
              "en-IN",
            )}{" "}
            INR
          </p>
        </motion.div>

        {/* INR Balance */}
        <motion.div
          variants={itemVariants}
          className="glass border border-border rounded-2xl p-6 card-glow-success"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-xl gradient-success flex items-center justify-center">
              <IndianRupee className="h-5 w-5 text-background" />
            </div>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              INR Balance
            </span>
          </div>
          {isLoading ? (
            <Skeleton className="h-10 w-32" />
          ) : (
            <p className="font-display text-4xl font-bold text-success">
              ₹{(profile?.inrBalance ?? 0).toLocaleString("en-IN")}
              <span className="text-lg font-normal text-muted-foreground ml-1">
                INR
              </span>
            </p>
          )}
          <p className="text-muted-foreground text-sm mt-2">
            Withdraw to:{" "}
            <span className="font-mono text-foreground">
              {profile?.upiId ?? "—"}
            </span>
          </p>
        </motion.div>

        {/* Exchange Rate */}
        <motion.div
          variants={itemVariants}
          className="glass border border-border rounded-2xl p-6 card-glow-teal"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-xl gradient-teal flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-background" />
            </div>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              Live Rate
            </span>
          </div>
          <p className="font-display text-4xl font-bold text-teal">
            ₹{EXCHANGE_RATE}
            <span className="text-lg font-normal text-muted-foreground ml-1">
              / USDT
            </span>
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            Fixed rate — no surprises
          </p>
        </motion.div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 className="font-display text-xl font-semibold text-foreground mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              to: "/deposit",
              icon: ArrowDownToLine,
              label: "Deposit",
              desc: "Add USDT",
              color: "text-gold",
              gradClass: "gradient-gold",
            },
            {
              to: "/exchange",
              icon: RefreshCw,
              label: "Exchange",
              desc: "USDT → INR",
              color: "text-teal",
              gradClass: "gradient-teal",
            },
            {
              to: "/withdraw",
              icon: ArrowUpFromLine,
              label: "Withdraw",
              desc: "INR to UPI",
              color: "text-success",
              gradClass: "gradient-success",
            },
            {
              to: "/history",
              icon: Clock,
              label: "History",
              desc: "Transactions",
              color: "text-muted-foreground",
              gradClass: "bg-muted",
            },
          ].map((action) => (
            <Link key={action.to} to={action.to}>
              <div className="glass border border-border rounded-xl p-4 hover:border-border/60 transition-all hover:scale-105 cursor-pointer group">
                <div
                  className={`w-10 h-10 rounded-xl ${action.gradClass} flex items-center justify-center mb-3`}
                >
                  <action.icon className="h-5 w-5 text-background" />
                </div>
                <p className="font-semibold text-foreground text-sm">
                  {action.label}
                </p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  {action.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Info Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glass border border-teal/20 rounded-xl p-4 bg-teal/5"
      >
        <p className="text-sm text-teal font-medium">
          📋 Deposits require admin approval. Minimum trade amount is 10 USDT.
        </p>
      </motion.div>
    </div>
  );
}
