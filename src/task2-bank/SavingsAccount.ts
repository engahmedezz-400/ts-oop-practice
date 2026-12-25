import { BankAccount } from "./BankAccount.js";
import { InvalidAmountError } from "./errors.js";

export class SavingsAccount extends BankAccount {
  private static readonly MONTHLY_LIMIT = 3;
  private lastMonth = -1;
  private withdrawals = 0;

  constructor(owner: string, initialBalance: number, pin: string, private readonly interestRate: number) {
    super(owner, initialBalance, pin);
    if (!Number.isFinite(interestRate) || interestRate < 0) {
      throw new InvalidAmountError("Invalid annual interest rate");
    }
  }

  addMonthlyInterest(): number {
    const interest = this.balance * this.interestRate / 12;
    if (interest > 0) {
      this.deposit(interest);
    }
    return interest;
  }

  override withdraw(amount: number, pin: string): void {
    const now = new Date();
    // السنة جزء من الحساب علشان يناير الجديد يختلف عن يناير السنة اللي فاتت
    const month = now.getFullYear() * 12 + now.getMonth();
    if (month !== this.lastMonth) {
      this.lastMonth = month;
      this.withdrawals = 0;
    }
    if (this.withdrawals >= SavingsAccount.MONTHLY_LIMIT) {
      this.checkAmount(amount);
      throw new Error("Monthly withdrawal limit reached");
    }
    super.withdraw(amount, pin);
    this.withdrawals++;
  }

  protected override createRollback(): () => void {
    const undoAccount = super.createRollback();
    const oldMonth = this.lastMonth;
    const oldWithdrawals = this.withdrawals;
    return () => {
      undoAccount();
      // التحويل الفاشل مش بيتحسب من مرات السحب المسموحة
      this.lastMonth = oldMonth;
      this.withdrawals = oldWithdrawals;
    };
  }
}
