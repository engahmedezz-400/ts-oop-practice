export enum Department {
  Engineering,
  HR,
  Sales,
  Operations,
}

export enum EmployeeType {
  FullTime = "FULL_TIME",
  PartTime = "PART_TIME",
  Contractor = "CONTRACTOR",
}

export interface Entity {
  readonly id: number;
}

export interface Payable {
  calculatePay(): number;
}

export interface Printable {
  toReport(): string;
}

export interface Comparable<T> {
  compareTo(other: T): number;
}

interface EmployeeInfo extends Entity {
  name: string;
  department: Department;
}

export type EmployeeData = EmployeeInfo & (
  | { type: EmployeeType.FullTime; monthlySalary: number; bonus: number }
  | { type: EmployeeType.PartTime; hoursWorked: number; hourlyRate: number }
  | { type: EmployeeType.Contractor; projectFee: number }
);
