import type { Employee } from "./Employee.js";
import type { Repository } from "./Repository.js";
import type { Department } from "./types.js";

export class Payroll {
  constructor(private employees: Repository<Employee>) {}

  totalPayroll(): number {
    let total = 0;
    for (const employee of this.employees.getAll()) {
      total += employee.calculatePay();
    }
    return total;
  }

  payrollByDepartment(): Map<Department, number> {
    const totals = new Map<Department, number>();
    for (const employee of this.employees.getAll()) {
      const department = employee.department;
      totals.set(department, (totals.get(department) ?? 0) + employee.calculatePay());
    }
    return totals;
  }

  highestPaid(): Employee {
    const employees = this.employees.getAll();
    let highest = employees[0];
    if (!highest) {
      throw new Error("No employees in payroll");
    }
    for (const employee of employees) {
      if (employee.compareTo(highest) > 0) {
        highest = employee;
      }
    }
    return highest;
  }
}
