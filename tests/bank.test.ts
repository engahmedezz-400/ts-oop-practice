import { afterEach, expect, test, vi } from "vitest";
import { Bank } from "../src/task2-bank/Bank.js";
import { BankAccount } from "../src/task2-bank/BankAccount.js";
import { CurrentAccount } from "../src/task2-bank/CurrentAccount.js";
import { SavingsAccount } from "../src/task2-bank/SavingsAccount.js";
import { InvalidAmountError, InsufficientFundsError } from "../src/task2-bank/errors.js";

afterEach(() => { vi.useRealTimers(); });

test("deposits and withdrawals reject invalid numbers", () => {
  const account = new BankAccount("Sara", 100, "1234");
  for (const amount of [0, -1, NaN, Infinity]) {
    expect(() => account.deposit(amount)).toThrow(InvalidAmountError);
    expect(() => account.withdraw(amount, "1234")).toThrow(InvalidAmountError);
  }
  expect(account.history).toHaveLength(0);
});

test("a wrong PIN and excess withdrawal do not change the balance", () => {
  const account = new CurrentAccount("Omar", 50, "5678", 100);
  expect(() => account.withdraw(10, "0000")).toThrow("PIN");
  account.withdraw(150, "5678");
  expect(() => account.withdraw(1, "5678")).toThrow(InsufficientFundsError);
  expect(account.currentBalance).toBe(-100);
  expect(account.history).toHaveLength(1);
});

test("monthly quota counts successful withdrawals only and resets in January", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 31, 12));
  const account = new SavingsAccount("Sara", 100, "1234", 0.12);
  expect(() => account.withdraw(101, "1234")).toThrow(InsufficientFundsError);
  for (let i = 0; i < 3; i++) account.withdraw(10, "1234");
  expect(() => account.withdraw(10, "1234")).toThrow("limit");
  vi.setSystemTime(new Date(2027, 0, 1, 12));
  account.withdraw(10, "1234");
  expect(account.currentBalance).toBe(60);
});

test("a transfer preserves the net total and interest uses the remaining balance", () => {
  const bank = new Bank();
  const source = new SavingsAccount("Sara", 10000, "1234", 0.12);
  const target = new CurrentAccount("Omar", 2000, "5678", 5000);
  bank.openAccount(source);
  bank.openAccount(target);
  bank.transfer(source.accountNumber, target.accountNumber, 1500, "1234");
  expect(bank.getTotalDeposits()).toBe(12000);
  expect(target.currentBalance).toBe(3500);
  expect(source.addMonthlyInterest()).toBe(85);
  expect(source.currentBalance).toBe(8585);
});

test("a failed deposit restores both balances, both histories and the savings quota", () => {
  class FailingAccount extends BankAccount {
    override deposit(amount: number): void {
      super.deposit(amount);
      throw new Error("Deposit failed");
    }
  }
  const bank = new Bank();
  const source = new SavingsAccount("Sara", 100, "1234", 0);
  const target = new FailingAccount("Omar", 50, "5678");
  bank.openAccount(source);
  bank.openAccount(target);
  source.withdraw(10, "1234");
  source.withdraw(10, "1234");
  const before = source.history;
  expect(() => bank.transfer(source.accountNumber, target.accountNumber, 20, "1234"))
    .toThrow("Deposit failed");
  expect(source.currentBalance).toBe(80);
  expect(target.currentBalance).toBe(50);
  expect(source.history).toEqual(before);
  expect(target.history).toEqual([]);
  source.withdraw(10, "1234");
  expect(source.currentBalance).toBe(70);
});
