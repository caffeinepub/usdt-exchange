import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DepositRequest {
    id: bigint;
    status: DepositStatus;
    user: Principal;
    reference: string;
    timestamp: bigint;
    amount: number;
}
export interface WithdrawalRequest {
    id: bigint;
    status: WithdrawalStatus;
    user: Principal;
    timestamp: bigint;
    upiId: string;
    amount: number;
}
export interface UserProfile {
    name: string;
    usdtBalance: number;
    upiId: string;
    inrBalance: number;
}
export interface Transaction {
    id: bigint;
    transactionType: Variant_deposit_withdrawal_exchange;
    description: string;
    timestamp: bigint;
    amount: number;
}
export enum DepositStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum ExchangeStatus {
    success = "success",
    failed = "failed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_deposit_withdrawal_exchange {
    deposit = "deposit",
    withdrawal = "withdrawal",
    exchange = "exchange"
}
export interface backendInterface {
    approveDeposit(depositId: bigint): Promise<void>;
    approveWithdrawal(withdrawalId: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createDeposit(amount: number, reference: string): Promise<void>;
    createWithdrawalRequest(amount: number): Promise<void>;
    exchangeUSDTToINR(amount: number): Promise<ExchangeStatus>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPendingDeposits(): Promise<Array<DepositRequest>>;
    getPendingWithdrawals(): Promise<Array<WithdrawalRequest>>;
    getTransactionHistory(): Promise<Array<Transaction>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    rejectDeposit(depositId: bigint): Promise<void>;
    rejectWithdrawal(withdrawalId: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
