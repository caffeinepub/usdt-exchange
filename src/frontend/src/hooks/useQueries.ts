import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  DepositRequest,
  ExchangeStatus,
  Transaction,
  UserProfile,
  WithdrawalRequest,
} from "../backend.d";
import { UserRole } from "../backend.d";
import { useActor } from "./useActor";

// ─── User Profile ─────────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Actor not available");
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

// ─── Admin ─────────────────────────────────────────────────────────────────────

export function useIsCallerAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

export function useGetCallerUserRole() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<UserRole>({
    queryKey: ["callerUserRole"],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

// ─── Deposits ─────────────────────────────────────────────────────────────────

export function useCreateDeposit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      amount,
      reference,
    }: {
      amount: number;
      reference: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.createDeposit(amount, reference);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactionHistory"] });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

export function useGetPendingDeposits() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<DepositRequest[]>({
    queryKey: ["pendingDeposits"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPendingDeposits();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useApproveDeposit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (depositId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      await actor.approveDeposit(depositId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendingDeposits"] });
    },
  });
}

export function useRejectDeposit() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (depositId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      await actor.rejectDeposit(depositId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendingDeposits"] });
    },
  });
}

// ─── Withdrawals ──────────────────────────────────────────────────────────────

export function useCreateWithdrawalRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (amount: number) => {
      if (!actor) throw new Error("Actor not available");
      await actor.createWithdrawalRequest(amount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactionHistory"] });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

export function useGetPendingWithdrawals() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<WithdrawalRequest[]>({
    queryKey: ["pendingWithdrawals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPendingWithdrawals();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useApproveWithdrawal() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (withdrawalId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      await actor.approveWithdrawal(withdrawalId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendingWithdrawals"] });
    },
  });
}

export function useRejectWithdrawal() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (withdrawalId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      await actor.rejectWithdrawal(withdrawalId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendingWithdrawals"] });
    },
  });
}

// ─── Exchange ─────────────────────────────────────────────────────────────────

export function useExchangeUSDTToINR() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (amount: number): Promise<ExchangeStatus> => {
      if (!actor) throw new Error("Actor not available");
      return actor.exchangeUSDTToINR(amount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactionHistory"] });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

// ─── Transaction History ──────────────────────────────────────────────────────

export function useGetTransactionHistory() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Transaction[]>({
    queryKey: ["transactionHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactionHistory();
    },
    enabled: !!actor && !actorFetching,
  });
}
