import { Department, EmployeeType } from "./types.js";
import type { Entity, Payable, Printable, Comparable, EmployeeData } from "./types.js";

export abstract class Employee implements Entity, Payable, Printable, Comparable<Employee> {
  abstract readonly type: EmployeeType;

  protected constructor(
    readonly id: number,
    readonly name: string,
    readonly department: Department,
  ) {}

  abstract calculatePay(): number;

  toReport(): string {
    const pay = this.calculatePay().toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${this.id} | ${this.name} | ${Department[this.department]} | ${pay} EGP`;
  }

  compareTo(other: Employee): number {
    return this.calculatePay() - other.calculatePay();
  }

  static create(data: EmployeeData): Employee {
    const { id, name, department } = data;
    switch (data.type) {
      case EmployeeType.FullTime:
        return new FullTimeEmployee(id, name, department, data.monthlySalary, data.bonus);
      case EmployeeType.PartTime:
        return new PartTimeEmployee(id, name, department, data.hoursWorked, data.hourlyRate);
      case EmployeeType.Contractor:
        return new Contractor(id, name, department, data.projectFee);
    }
  }
}

export class FullTimeEmployee extends Employee {
  readonly type = EmployeeType.FullTime;

  constructor(
    id: number,
    name: string,
    department: Department,
    private monthlySalary: number,
    private bonus: number,
  ) {
    super(id, name, department);
  }

  override calculatePay(): number {
    const grossPay = this.monthlySalary + this.bonus;
    const tax = grossPay * 0.1;
    return grossPay - tax;
  }
}

export class PartTimeEmployee extends Employee {
  readonly type = EmployeeType.PartTime;

  constructor(
    id: number,
    name: string,
    department: Department,
    private hoursWorked: number,
    private hourlyRate: number,
  ) {
    super(id, name, department);
  }

  override calculatePay(): number {
    const regularHours = Math.min(this.hoursWorked, 120);
    const overtimeHours = this.hoursWorked - regularHours;
    const regularPay = regularHours * this.hourlyRate;
    const overtimePay = overtimeHours * this.hourlyRate * 1.5;
    return regularPay + overtimePay;
  }
}

export class Contractor extends Employee {
  readonly type = EmployeeType.Contractor;

  constructor(id: number, name: string, department: Department, private projectFee: number) {
    super(id, name, department);
  }

  override calculatePay(): number {
    return this.projectFee;
  }

  override toReport(): string {
    return super.toReport() + " (external)";
  }
}
