import { expect, test } from "vitest";
import { Employee, PartTimeEmployee } from "../src/task3-payroll/Employee.js";
import { Payroll } from "../src/task3-payroll/Payroll.js";
import { Repository } from "../src/task3-payroll/Repository.js";
import { Department, EmployeeType } from "../src/task3-payroll/types.js";

const mona = Employee.create({
  id: 1, name: "Mona", department: Department.Engineering,
  type: EmployeeType.FullTime, monthlySalary: 28000, bonus: 2000,
});
const youssef = Employee.create({
  id: 3, name: "Youssef", department: Department.Engineering,
  type: EmployeeType.Contractor, projectFee: 40000,
});

test("the factory selects the right salary calculation and report", () => {
  expect(mona.calculatePay()).toBe(27000);
  expect(youssef.calculatePay()).toBe(40000);
  expect(youssef.toReport()).toContain("(external)");
});

test("only hours above 120 receive the overtime premium", () => {
  const pay = (hours: number) =>
    new PartTimeEmployee(2, "Salma", Department.Sales, hours, 80).calculatePay();
  expect(pay(120)).toBe(9600);
  expect(pay(121)).toBe(9720);
  expect(pay(140)).toBe(12000);
});

test("the repository supports both lookups, filtering and removal", () => {
  const repo = new Repository<Employee>();
  repo.add(mona);
  repo.add(youssef);
  expect(repo.find(3)).toBe(youssef);
  expect(repo.find(e => e.name === "Mona")).toBe(mona);
  expect(repo.filter(e => e.calculatePay() > 30000)).toEqual([youssef]);
  expect(() => repo.add(mona)).toThrow("Duplicate");
  repo.remove(3);
  expect(repo.find(3)).toBeUndefined();
});

test("totals, ranking and department sums agree", () => {
  const repo = new Repository<Employee>();
  const payroll = new Payroll(repo);
  expect(payroll.totalPayroll()).toBe(0);
  expect(() => payroll.highestPaid()).toThrow("No employees");
  repo.add(mona);
  repo.add(youssef);
  repo.add(new PartTimeEmployee(2, "Salma", Department.Sales, 140, 80));
  expect(payroll.totalPayroll()).toBe(79000);
  expect(payroll.payrollByDepartment().get(Department.Engineering)).toBe(67000);
  expect(payroll.payrollByDepartment().get(Department.Sales)).toBe(12000);
  expect(payroll.highestPaid()).toBe(youssef);
  expect(repo.getAll().sort((a, b) => b.compareTo(a))[0]).toBe(youssef);
});
