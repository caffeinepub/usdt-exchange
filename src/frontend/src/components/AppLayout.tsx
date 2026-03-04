import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Clock,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  Shield,
  X,
} from "lucide-react";
import { useState } from "react";
import { triggerLocalAuthRefresh } from "../App";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsCallerAdmin } from "../hooks/useQueries";
import NeonLights from "./NeonLights";

const navItems = [
  {
    to: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    ocid: "nav.dashboard_link",
  },
  {
    to: "/deposit",
    icon: ArrowDownToLine,
    label: "Deposit",
    ocid: "nav.deposit_link",
  },
  {
    to: "/exchange",
    icon: RefreshCw,
    label: "Exchange",
    ocid: "nav.exchange_link",
  },
  {
    to: "/withdraw",
    icon: ArrowUpFromLine,
    label: "Withdraw",
    ocid: "nav.withdraw_link",
  },
  {
    to: "/history",
    icon: Clock,
    label: "History",
    ocid: "nav.history_link",
  },
];

export default function AppLayout() {
  const { clear, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: isAdmin } = useIsCallerAdmin();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLocallyAuthed =
    typeof window !== "undefined" &&
    localStorage.getItem("usdt_local_auth") === "true";

  const handleLogout = async () => {
    // Clear local auth
    localStorage.removeItem("usdt_local_auth");
    triggerLocalAuthRefresh();
    // Also clear II if present
    await clear();
    queryClient.clear();
  };

  const allNavItems = isAdmin
    ? [
        ...navItems,
        { to: "/admin", icon: Shield, label: "Admin", ocid: "nav.admin_link" },
      ]
    : navItems;

  const NavContent = () => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg gradient-gold flex items-center justify-center">
          <span className="text-xs font-bold font-display text-background">
            U
          </span>
        </div>
        <span className="font-display font-bold text-lg tracking-tight text-sidebar-foreground">
          USDT<span className="text-gold">X</span>
        </span>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {allNavItems.map((item) => {
          const isActive =
            currentPath === item.to || currentPath.startsWith(`${item.to}/`);
          return (
            <Link
              key={item.to}
              to={item.to}
              data-ocid={item.ocid}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                isActive
                  ? "bg-sidebar-primary/10 text-sidebar-primary border border-sidebar-primary/20"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent",
              )}
            >
              <item.icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  isActive ? "text-gold" : "text-sidebar-foreground/50",
                )}
              />
              {item.label}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-gold" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-sidebar-border">
        <Button
          variant="ghost"
          onClick={handleLogout}
          data-ocid="nav.logout_button"
          className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:text-destructive hover:bg-destructive/10 rounded-xl h-10"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </>
  );

  if (!identity && !isLocallyAuthed) return null;

  return (
    <div className="flex min-h-screen bg-background">
      <NeonLights />

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 border-r border-sidebar-border bg-sidebar shrink-0 fixed h-full z-10">
        <NavContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMobileOpen(false)}
          role="button"
          tabIndex={0}
          aria-label="Close navigation"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-50 flex flex-col transition-transform duration-300 lg:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(false)}
            className="text-sidebar-foreground/70 hover:text-sidebar-foreground"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <NavContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-60 flex flex-col min-h-screen relative z-10">
        {/* Mobile Top Bar */}
        <div className="lg:hidden flex items-center justify-between px-4 py-4 border-b border-border bg-sidebar">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg gradient-gold flex items-center justify-center">
              <span className="text-xs font-bold font-display text-background">
                U
              </span>
            </div>
            <span className="font-display font-bold text-base tracking-tight text-foreground">
              USDT<span className="text-gold">X</span>
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(true)}
            className="text-foreground/70"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 p-6 max-w-5xl w-full mx-auto">
          <Outlet />
        </div>

        {/* Footer */}
        <footer className="border-t border-border px-6 py-4 text-center text-muted-foreground text-xs">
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
      </main>
    </div>
  );
}
