import type { BankAccount } from "./BankAccount.js";

export class Bank {
  private accounts = new Map<string, BankAccount>();

  openAccount(account: BankAccount): void {
    if (this.accounts.has(account.accountNumber)) throw new Error("Account already open");
    this.accounts.set(account.accountNumber, account);
  }

  transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
    const from = this.accounts.get(fromNo);
    const to = this.accounts.get(toNo);
    if (!from || !to) throw new Error("Unknown account");
    from.transferTo(to, amount, pin);
  }

  getTotalDeposits(): number {
    let total = 0;
    for (const account of this.accounts.values()) total += account.currentBalance;
    return total;
  }
}
