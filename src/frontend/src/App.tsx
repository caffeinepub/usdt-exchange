import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import AppLayout from "./components/AppLayout";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useGetCallerUserProfile } from "./hooks/useQueries";
import AdminPage from "./pages/AdminPage";
import DashboardPage from "./pages/DashboardPage";
import DepositPage from "./pages/DepositPage";
import ExchangePage from "./pages/ExchangePage";
import HistoryPage from "./pages/HistoryPage";
import LandingPage from "./pages/LandingPage";
import ProfileSetup from "./pages/ProfileSetup";
import WithdrawPage from "./pages/WithdrawPage";

// ─── Local Auth Helpers ───────────────────────────────────────────────────────

export function triggerLocalAuthRefresh() {
  window.dispatchEvent(new Event("local-auth-change"));
}

// ─── Auth Gate Component ──────────────────────────────────────────────────────

function AuthGate() {
  const { identity, isInitializing } = useInternetIdentity();
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const handler = () => forceUpdate((v) => v + 1);
    window.addEventListener("local-auth-change", handler);
    return () => window.removeEventListener("local-auth-change", handler);
  }, []);

  const isLocallyAuthed =
    typeof window !== "undefined" &&
    localStorage.getItem("usdt_local_auth") === "true";

  const { data: profile, isLoading, isFetched } = useGetCallerUserProfile();

  if (isInitializing || (isLoading && !isLocallyAuthed)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center">
            <span className="font-display font-bold text-lg text-background">
              U
            </span>
          </div>
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-gold animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Local auth: skip II check, go straight to app
  if (isLocallyAuthed) {
    return <Outlet />;
  }

  if (!identity) {
    return <LandingPage />;
  }

  // Show profile setup if profile doesn't exist yet
  const showProfileSetup =
    identity && !isLoading && isFetched && profile === null;

  if (showProfileSetup) {
    return <ProfileSetup />;
  }

  return <Outlet />;
}

// ─── Routes ──────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Toaster richColors position="top-right" />
      <Outlet />
    </>
  ),
});

const authGateRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "auth-gate",
  component: AuthGate,
});

const appLayoutRoute = createRoute({
  getParentRoute: () => authGateRoute,
  id: "app-layout",
  component: AppLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => authGateRoute,
  path: "/",
  beforeLoad: () => {
    // Redirect index to dashboard when in the app layout
    throw redirect({ to: "/dashboard" });
  },
  component: () => null,
});

const dashboardRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const depositRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/deposit",
  component: DepositPage,
});

const exchangeRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/exchange",
  component: ExchangePage,
});

const withdrawRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/withdraw",
  component: WithdrawPage,
});

const historyRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/history",
  component: HistoryPage,
});

const adminRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/admin",
  component: AdminPage,
});

// ─── Router ──────────────────────────────────────────────────────────────────

const routeTree = rootRoute.addChildren([
  authGateRoute.addChildren([
    indexRoute,
    appLayoutRoute.addChildren([
      dashboardRoute,
      depositRoute,
      exchangeRoute,
      withdrawRoute,
      historyRoute,
      adminRoute,
    ]),
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return <RouterProvider router={router} />;
}
