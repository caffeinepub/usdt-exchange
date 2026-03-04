import Map "mo:core/Map";
import List "mo:core/List";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Constants
  let USDT_TO_INR_RATE = 118.0;
  let MIN_DEPOSIT_USDT = 10.0;
  let MIN_TRADE_USDT = 10.0;

  // Types
  type DepositStatus = {
    #pending;
    #approved;
    #rejected;
  };

  type WithdrawalStatus = {
    #pending;
    #approved;
    #rejected;
  };

  type ExchangeStatus = {
    #success;
    #failed;
  };

  type Transaction = {
    id : Nat;
    amount : Float;
    timestamp : Int;
    description : Text;
    transactionType : {
      #deposit;
      #exchange;
      #withdrawal;
    };
  };

  module Transaction {
    public func compareByDate(transactionA : Transaction, transactionB : Transaction) : Order.Order {
      if (transactionA.timestamp < transactionB.timestamp) {
        #less;
      } else if (transactionA.timestamp > transactionB.timestamp) {
        #greater;
      } else {
        #equal;
      };
    };
  };

  public type UserProfile = {
    name : Text;
    upiId : Text;
    usdtBalance : Float;
    inrBalance : Float;
  };

  type UserBalances = {
    usdt : Float;
    inr : Float;
  };

  public type DepositRequest = {
    id : Nat;
    user : Principal;
    amount : Float;
    reference : Text;
    status : DepositStatus;
    timestamp : Int;
  };

  public type WithdrawalRequest = {
    id : Nat;
    user : Principal;
    amount : Float;
    upiId : Text;
    status : WithdrawalStatus;
    timestamp : Int;
  };

  // State
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let userProfiles = Map.empty<Principal, UserProfile>();
  let depositRequests = Map.empty<Nat, DepositRequest>();
  let withdrawalRequests = Map.empty<Nat, WithdrawalRequest>();
  let userBalances = Map.empty<Principal, UserBalances>();
  let transactions = Map.empty<Principal, List.List<Transaction>>();

  // Counters
  var nextDepositId = 0;
  var nextWithdrawalId = 0;
  var nextTransactionId = 0;

  // Core Functions
  public shared ({ caller }) func createDeposit(amount : Float, reference : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create deposits");
    };

    if (amount < MIN_DEPOSIT_USDT) {
      Runtime.trap("Minimum deposit is 10 USDT");
    };

    let deposit : DepositRequest = {
      id = nextDepositId;
      user = caller;
      amount;
      reference;
      status = #pending;
      timestamp = 0;
    };

    depositRequests.add(nextDepositId, deposit);
    nextDepositId += 1;
  };

  public shared ({ caller }) func approveDeposit(depositId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can approve deposits");
    };

    let maybeDeposit = depositRequests.get(depositId);
    switch (maybeDeposit) {
      case (null) { Runtime.trap("Deposit does not exist") };
      case (?deposit) {
        depositRequests.add(
          depositId,
          { deposit with status = #approved }
        );

        updateBalances(deposit.user, deposit.amount, 0.0);
      };
    };
  };

  public shared ({ caller }) func rejectDeposit(depositId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reject deposits");
    };

    let maybeDeposit = depositRequests.get(depositId);
    switch (maybeDeposit) {
      case (null) { Runtime.trap("Deposit does not exist") };
      case (?deposit) {
        depositRequests.add(
          depositId,
          { deposit with status = #rejected }
        );
      };
    };
  };

  public shared ({ caller }) func exchangeUSDTToINR(amount : Float) : async ExchangeStatus {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can perform exchanges");
    };

    if (amount < MIN_TRADE_USDT) {
      return #failed;
    };

    switch (userBalances.get(caller)) {
      case (null) { #failed };
      case (?balances) {
        if (balances.usdt < amount) {
          return #failed;
        };

        let inrAmount = amount * USDT_TO_INR_RATE;
        updateBalances(caller, -amount, inrAmount);
        #success;
      };
    };
  };

  public shared ({ caller }) func createWithdrawalRequest(amount : Float) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create withdrawal requests");
    };

    switch (userBalances.get(caller)) {
      case (null) { Runtime.trap("User not found") };
      case (?balances) {
        if (balances.inr < amount) {
          Runtime.trap("Insufficient balance");
        };

        let withdrawal : WithdrawalRequest = {
          id = nextWithdrawalId;
          user = caller;
          amount;
          upiId = getCurrentUserUPI(caller);
          status = #pending;
          timestamp = 0;
        };

        withdrawalRequests.add(nextWithdrawalId, withdrawal);
        nextWithdrawalId += 1;
      };
    };
  };

  public shared ({ caller }) func approveWithdrawal(withdrawalId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can approve withdrawals");
    };

    switch (withdrawalRequests.get(withdrawalId)) {
      case (null) { Runtime.trap("Withdrawal does not exist") };
      case (?withdrawal) {
        withdrawalRequests.add(
          withdrawalId,
          { withdrawal with status = #approved }
        );

        updateBalances(withdrawal.user, 0.0, -withdrawal.amount);
      };
    };
  };

  public shared ({ caller }) func rejectWithdrawal(withdrawalId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can reject withdrawals");
    };

    switch (withdrawalRequests.get(withdrawalId)) {
      case (null) { Runtime.trap("Withdrawal does not exist") };
      case (?withdrawal) {
        withdrawalRequests.add(
          withdrawalId,
          { withdrawal with status = #rejected }
        );
      };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };

    // Initialize zero balances for new profiles
    if (not userBalances.containsKey(caller)) {
      userBalances.add(caller, { usdt = 0.0; inr = 0.0 });
    };

    userProfiles.add(caller, profile);
  };

  // Helper Functions
  func updateBalances(user : Principal, usdtChange : Float, inrChange : Float) {
    switch (userBalances.get(user)) {
      case (null) {};
      case (?current) {
        userBalances.add(user, {
          usdt = current.usdt + usdtChange;
          inr = current.inr + inrChange;
        });
      };
    };
  };

  func getCurrentUserUPI(user : Principal) : Text {
    switch (userProfiles.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) { profile.upiId };
    };
  };

  public query ({ caller }) func getTransactionHistory() : async [Transaction] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view transaction history");
    };

    switch (transactions.get(caller)) {
      case (null) { [] };
      case (?userTransactions) {
        userTransactions.toArray().sort(Transaction.compareByDate);
      };
    };
  };

  // Expose admin functions for listing pending requests for admin dashboard
  public query ({ caller }) func getPendingDeposits() : async [DepositRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view pending deposits");
    };
    filterAndArrayDepositRequestsByStatus(#pending);
  };

  public query ({ caller }) func getPendingWithdrawals() : async [WithdrawalRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view pending withdrawals");
    };
    filterAndArrayWithdrawalRequestsByStatus(#pending);
  };

  // Helper Functions for filtering
  func filterAndArrayDepositRequestsByStatus(status : DepositStatus) : [DepositRequest] {
    let results = List.empty<DepositRequest>();
    for ((_, deposit) in depositRequests.entries()) {
      if (deposit.status == status) {
        results.add(deposit);
      };
    };
    results.toArray();
  };

  func filterAndArrayWithdrawalRequestsByStatus(status : WithdrawalStatus) : [WithdrawalRequest] {
    let results = List.empty<WithdrawalRequest>();
    for ((_, withdrawal) in withdrawalRequests.entries()) {
      if (withdrawal.status == status) {
        results.add(withdrawal);
      };
    };
    results.toArray();
  };
};
