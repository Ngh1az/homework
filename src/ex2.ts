//1
class Logger {
  constructor(public fileName: string) {}
  log(message: string): void {
    console.log(`[${this.fileName}] ${message}`);
  }
}
const logger = new Logger("app.log");
logger.log("Hello TypeScript");

//2
class Person {
  constructor(
    public firstName: string,
    public lastName: string,
  ) {}
  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
const person = new Person("NGHAI", "AHIHI");
console.log(person.fullName);

//3
class Employee extends Person {
  salary: number;
  constructor(firstName: string, lastName: string, salary: number) {
    super(firstName, lastName);
    this.salary = salary;
  }
}
const employee = new Employee("NGHAI", "AHIHI", 1000000000);
console.log(`${employee.fullName} earns $${employee.salary}`);
//4
// protected dùng khi muón cho các classs con xài nhưng ngoài không đc dùng

//5
interface EmployeeDATA{
    name: string;
    salary: number;
    address?: {
      city: string;
      street: string;
      zipcode: number;
    }

}
let emp: EmployeeDATA = {
  name: "Nghãi",
  salary: 1000000,
  address: {
    city: "HCM",
    street: "Nguyen Van Bao",
    zipcode: 70000
  }
}

console.log(emp);