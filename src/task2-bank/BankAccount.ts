import { InsufficientFundsError, InvalidAmountError } from "./errors.js";

export class BankAccount {
  private static nextNumber = 1001;
  readonly accountNumber: string;
  protected balance: number;
  #pin: string;
  private transactions: string[] = [];

  constructor(public owner: string, initialBalance: number, pin: string) {
    if (!Number.isFinite(initialBalance) || initialBalance < 0) {
      throw new InvalidAmountError("Invalid starting balance");
    }
    this.accountNumber = `EG-${BankAccount.nextNumber++}`;
    this.balance = initialBalance;
    this.#pin = pin;
  }

  verifyPin(pin: string): boolean {
    return this.#pin === pin;
  }

  get history(): readonly string[] {
    return [...this.transactions];
  }

  get currentBalance(): number {
    return this.balance;
  }

  protected log(message: string): void {
    this.transactions.push(message);
  }

  protected checkAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new InvalidAmountError();
    }
  }

  deposit(amount: number): void {
    this.checkAmount(amount);
    if (!Number.isFinite(this.balance + amount)) {
      throw new InvalidAmountError("Balance limit exceeded");
    }
    this.balance += amount;
    this.log(`Deposit: ${amount}`);
  }

  protected debit(amount: number, pin: string, overdraft: number): void {
    this.checkAmount(amount);
    if (!this.verifyPin(pin)) {
      throw new Error("Incorrect PIN");
    }
    const available = this.balance + overdraft;
    if (amount > available) {
      throw new InsufficientFundsError(amount, available);
    }
    this.balance -= amount;
    this.log(`Withdrawal: ${amount}`);
  }

  withdraw(amount: number, pin: string): void {
    this.debit(amount, pin, 0);
  }

  // بنحفظ الرصيد وعدد العمليات علشان نقدر نرجعهم لو التحويل فشل
  protected createRollback(): () => void {
    const oldBalance = this.balance;
    const oldHistoryLength = this.transactions.length;
    return () => {
      this.balance = oldBalance;
      this.transactions.length = oldHistoryLength;
    };
  }

  transferTo(target: BankAccount, amount: number, pin: string): void {
    if (target === this) {
      throw new Error("Choose a different destination account");
    }
    const undoSource = this.createRollback();
    const undoTarget = target.createRollback();
    try {
      this.withdraw(amount, pin);
      target.deposit(amount);
    } catch (error) {
      undoTarget();
      undoSource();
      throw error;
    }
  }
}
