//1
    function echo<T>(arg: T): T {
        return arg;
    }
    console.log(echo<string>("Hello TypeScript"));

//2
function printName<T extends { name: string }>(obj: T): void {
    console.log(obj.name);
}
printName({ name: "Nghãi" });

//3
class Entity<ID> {
  constructor(public id: ID) {}
}
const user = new Entity<number>(1);
const product = new Entity<string>("abc-123");
console.log(`User ID: ${user.id}`);
console.log(`Product ID: ${product.id}`);

//4
interface User {
  id: number;
  username: string;
  email: string;
}
function getProperty<T>(obj: T, key: keyof T) {
  return obj[key];
}
const userObj: User = { id: 1, username: "nghai", email: "huynhhnghia991@gmail.com" };
console.log(getProperty(userObj, "id"));
console.log(getProperty(userObj, "username"));
console.log(getProperty(userObj, "email"));