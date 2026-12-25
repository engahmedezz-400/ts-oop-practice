import { BankAccount } from "./BankAccount.js";
import { InvalidAmountError } from "./errors.js";

export class CurrentAccount extends BankAccount {
  constructor(owner: string, initialBalance: number, pin: string, readonly overdraftLimit: number) {
    super(owner, initialBalance, pin);
    if (!Number.isFinite(overdraftLimit) || overdraftLimit < 0) {
      throw new InvalidAmountError("Invalid overdraft limit");
    }
  }

  override withdraw(amount: number, pin: string): void {
    this.debit(amount, pin, this.overdraftLimit);
  }
}
