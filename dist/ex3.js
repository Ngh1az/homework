"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//1
function echo(arg) {
    return arg;
}
console.log(echo("Hello TypeScript"));
//2
function printName(obj) {
    console.log(obj.name);
}
printName({ name: "Nghãi" });
//3
class Entity {
    id;
    constructor(id) {
        this.id = id;
    }
}
const user = new Entity(1);
const product = new Entity("abc-123");
console.log(`User ID: ${user.id}`);
console.log(`Product ID: ${product.id}`);
function getProperty(obj, key) {
    return obj[key];
}
const userObj = { id: 1, username: "nghai", email: "huynhhnghia991@gmail.com" };
console.log(getProperty(userObj, "id"));
console.log(getProperty(userObj, "username"));
console.log(getProperty(userObj, "email"));
//# sourceMappingURL=ex3.js.map