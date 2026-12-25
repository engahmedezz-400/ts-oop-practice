import { Employee } from "./Employee.js";
import { Payroll } from "./Payroll.js";
import { Repository } from "./Repository.js";
import { Department, EmployeeType, type EmployeeData } from "./types.js";

const data: EmployeeData[] = [
  { id: 1, name: "Mona", department: Department.Engineering,
    type: EmployeeType.FullTime, monthlySalary: 28000, bonus: 2000 },
  { id: 2, name: "Karim", department: Department.Sales,
    type: EmployeeType.PartTime, hoursWorked: 93, hourlyRate: 100 },
  { id: 3, name: "Youssef", department: Department.Engineering,
    type: EmployeeType.Contractor, projectFee: 40000 },
  { id: 4, name: "Nour", department: Department.HR,
    type: EmployeeType.FullTime, monthlySalary: 19000, bonus: 1000 },
  { id: 5, name: "Ali", department: Department.Engineering,
    type: EmployeeType.PartTime, hoursWorked: 100, hourlyRate: 220 },
  { id: 6, name: "Salma", department: Department.Sales,
    type: EmployeeType.PartTime, hoursWorked: 140, hourlyRate: 80 },
  { id: 7, name: "Hana", department: Department.Operations,
    type: EmployeeType.Contractor, projectFee: 14350 },
];

const employees = new Repository<Employee>();
for (const row of data) employees.add(Employee.create(row));

const payroll = new Payroll(employees);
const money = (amount: number) => amount.toLocaleString("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
}) + " EGP";

console.log("PAYROLL / Highest to lowest");
const ranked = employees.getAll().sort((a, b) => b.compareTo(a));
for (const employee of ranked) console.log(employee.toReport());

console.log("\nDepartment totals");
for (const [department, total] of payroll.payrollByDepartment()) {
  console.log(Department[department] + ":", money(total));
}

console.log("\nTotal payroll:", money(payroll.totalPayroll()));
const highest = payroll.highestPaid();
console.log(`Highest paid: ${highest.name} (${money(highest.calculatePay())})`);
console.log("Find #3:", employees.find(3)?.name);
console.log("Find Mona: ID", employees.find(e => e.name === "Mona")?.id);
