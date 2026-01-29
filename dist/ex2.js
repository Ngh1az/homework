"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//1
class Logger {
    fileName;
    constructor(fileName) {
        this.fileName = fileName;
    }
    log(message) {
        console.log(`[${this.fileName}] ${message}`);
    }
}
const logger = new Logger("app.log");
logger.log("Hello TypeScript");
//2
class Person {
    firstName;
    lastName;
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    }
}
const person = new Person("NGHAI", "AHIHI");
console.log(person.fullName);
//3
class Employee extends Person {
    salary;
    constructor(firstName, lastName, salary) {
        super(firstName, lastName);
        this.salary = salary;
    }
}
const employee = new Employee("NGHAI", "AHIHI", 1000000000);
console.log(`${employee.fullName} earns $${employee.salary}`);
let emp = {
    name: "Nghãi",
    salary: 1000000,
    address: {
        city: "HCM",
        street: "Nguyen Van Bao",
        zipcode: 70000
    }
};
console.log(emp);
//# sourceMappingURL=ex2.js.map