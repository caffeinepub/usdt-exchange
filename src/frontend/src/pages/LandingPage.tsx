import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertCircle,
  Eye,
  EyeOff,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { triggerLocalAuthRefresh } from "../App";
import NeonLights from "../components/NeonLights";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const VALID_USERNAME = "usdtking";
const VALID_PASSWORD = "user4912";

export default function LandingPage() {
  // Keep II available even if not used as primary login path
  useInternetIdentity();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoggingIn(true);

    // Small delay for UX feedback
    setTimeout(() => {
      if (username === VALID_USERNAME && password === VALID_PASSWORD) {
        localStorage.setItem("usdt_local_auth", "true");
        triggerLocalAuthRefresh();
      } else {
        setError("Invalid username or password");
        setIsLoggingIn(false);
      }
    }, 600);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <NeonLights />

      {/* Hero Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/exchange-hero-bg.dim_1400x800.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5 z-0"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.72 0.15 195) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.15 195) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Nav */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-gold flex items-center justify-center">
            <span className="text-xs font-bold font-display text-background">
              U
            </span>
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-foreground">
            USDT<span className="neon-gold">Exchange</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
          <span className="text-sm text-teal font-medium hidden sm:block">
            Live: 1 USDT = ₹118
          </span>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-[calc(100vh-80px)] px-6 pb-24 gap-12 max-w-7xl mx-auto">
        {/* Left: Hero Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 text-center lg:text-left max-w-xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal/30 bg-teal/5 text-teal text-sm font-medium mb-8">
            <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            Live Rate: 1 USDT = ₹118 INR
          </div>

          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-foreground leading-none mb-6">
            Exchange USDT
            <br />
            <span className="neon-gold animate-neon-blink">Instantly</span>
          </h1>

          <p className="text-muted-foreground text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
            Fast, secure USDT to INR conversion at the best rates. Get ₹118 per
            USDT directly to your UPI account.
          </p>

          {/* Rate Display */}
          <div className="flex flex-col sm:flex-row items-center lg:items-start gap-3">
            <div className="glass border border-border rounded-2xl px-6 py-4 card-glow-gold text-center">
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-widest mb-1">
                Exchange Rate
              </p>
              <p className="font-display text-2xl font-bold text-gold">
                1 USDT = ₹118
              </p>
            </div>
            <div className="glass border border-border rounded-2xl px-6 py-4 text-center">
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-widest mb-1">
                Min Deposit
              </p>
              <p className="font-display text-2xl font-bold text-teal">
                10 USDT
              </p>
            </div>
            <div className="glass border border-border rounded-2xl px-6 py-4 text-center">
              <p className="text-muted-foreground text-xs font-medium uppercase tracking-widest mb-1">
                Withdrawal
              </p>
              <p className="font-display text-2xl font-bold text-success">
                UPI Instant
              </p>
            </div>
          </div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl"
          >
            {[
              {
                id: "rates",
                icon: TrendingUp,
                title: "Best Rates",
                desc: "Fixed ₹118 per USDT — no hidden fees",
                color: "text-gold",
              },
              {
                id: "secure",
                icon: ShieldCheck,
                title: "Secure",
                desc: "Blockchain-powered ICP security",
                color: "text-teal",
              },
              {
                id: "upi",
                icon: Zap,
                title: "Fast UPI",
                desc: "Withdraw INR instantly to UPI",
                color: "text-success",
              },
            ].map((feature) => (
              <div
                key={feature.id}
                className="glass border border-border rounded-xl p-4 text-left"
              >
                <feature.icon className={`h-4 w-4 ${feature.color} mb-2`} />
                <h3 className="font-display font-semibold text-foreground text-sm mb-1">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-xs">{feature.desc}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Login Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm"
        >
          <div
            className="glass border border-border rounded-2xl p-8"
            style={{
              boxShadow:
                "0 0 0 1px oklch(0.72 0.25 195 / 0.2), 0 8px 40px oklch(0.72 0.25 195 / 0.12), 0 0 80px oklch(0.85 0.20 85 / 0.06)",
            }}
          >
            {/* Card Header */}
            <div className="flex flex-col items-center mb-8">
              <div
                className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center mb-4 animate-neon-pulse"
                style={{ color: "oklch(0.85 0.20 85)" }}
              >
                <span className="font-display font-bold text-xl text-background">
                  U
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Welcome Back
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Sign in to your USDT Exchange account
              </p>
            </div>

            {/* Login Form */}
            <form
              onSubmit={handleLogin}
              className="space-y-5"
              data-ocid="login.modal"
            >
              <div className="space-y-2">
                <Label
                  htmlFor="username"
                  className="text-foreground font-medium text-sm"
                >
                  Username
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  data-ocid="login.input"
                  autoComplete="username"
                  className="bg-muted border-border h-11 transition-all focus:border-teal focus:ring-1 focus:ring-teal/30"
                  style={{
                    boxShadow: username
                      ? "0 0 0 1px oklch(0.72 0.25 195 / 0.3)"
                      : undefined,
                  }}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-foreground font-medium text-sm"
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    data-ocid="login.input"
                    autoComplete="current-password"
                    className="bg-muted border-border h-11 pr-10 transition-all focus:border-teal focus:ring-1 focus:ring-teal/30"
                    style={{
                      boxShadow: password
                        ? "0 0 0 1px oklch(0.72 0.25 195 / 0.3)"
                        : undefined,
                    }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    tabIndex={-1}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  data-ocid="login.error_state"
                  className="flex items-center gap-2 text-destructive text-sm p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoggingIn || !username || !password}
                data-ocid="login.submit_button"
                className="w-full gradient-gold text-background font-bold h-12 text-base hover:opacity-90 transition-all rounded-xl disabled:opacity-50"
                style={{
                  boxShadow: isLoggingIn
                    ? undefined
                    : "0 0 20px oklch(0.85 0.20 85 / 0.3), 0 4px 12px oklch(0.85 0.20 85 / 0.2)",
                }}
              >
                {isLoggingIn ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-label="Loading"
                      role="img"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  "Login to Trade"
                )}
              </Button>
            </form>

            {/* Bottom note */}
            <p className="text-center text-xs text-muted-foreground mt-5">
              Secured by blockchain technology on the Internet Computer
            </p>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-muted-foreground text-sm">
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          Built with ♥ using caffeine.ai
        </a>
      </footer>
    </div>
  );
}
