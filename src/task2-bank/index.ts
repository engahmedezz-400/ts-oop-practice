import { Bank } from "./Bank.js";
import { CurrentAccount } from "./CurrentAccount.js";
import { SavingsAccount } from "./SavingsAccount.js";
import { InsufficientFundsError, InvalidAmountError } from "./errors.js";

function run(operation: () => void): void {
  try {
    operation();
  } catch (error) {
    if (error instanceof InsufficientFundsError) {
      console.log("InsufficientFunds:", error.message);
    } else if (error instanceof InvalidAmountError) {
      console.log("InvalidAmount:", error.message);
    } else if (error instanceof Error) {
      console.log("Account error:", error.message);
    } else {
      throw error;
    }
  }
}

const money = (value: number) => value.toLocaleString("en-US") + " EGP";
const bank = new Bank();
const sara = new SavingsAccount("Sara", 10000, "1234", 0.12);
const omar = new CurrentAccount("Omar", 2000, "5678", 5000);

console.log("BANK / Accounts");
run(() => {
  bank.openAccount(sara);
  bank.openAccount(omar);
  console.log(`Opened ${sara.accountNumber} for ${sara.owner} (Savings, ${money(sara.currentBalance)})`);
  console.log(`Opened ${omar.accountNumber} for ${omar.owner} (Current, ${money(omar.currentBalance)})`);
  console.log("Overdraft limit:", money(omar.overdraftLimit));
});

console.log("\nTransactions");
run(() => {
  const amount = 1500;
  bank.transfer(sara.accountNumber, omar.accountNumber, amount, "1234");
  console.log(`Transfer ${money(amount)}: ${sara.accountNumber} -> ${omar.accountNumber} done`);
  omar.withdraw(6000, "5678");
  console.log("Omar withdrew 6,000 EGP -> balance", money(omar.currentBalance));
});

run(() => omar.withdraw(4000, "5678"));
run(() => sara.deposit(-10));
run(() => sara.withdraw(100, "0000"));
run(() => console.log("Sara monthly interest added:", money(sara.addMonthlyInterest())));
console.log("Net balance across accounts:", money(bank.getTotalDeposits()));
