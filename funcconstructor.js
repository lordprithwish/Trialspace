function user(usrid, name, age) {
    this.usrid = usrid;
    this.name = name;
    this.age = age;

    return this;
}

user.prototype.gorwOlder = function () {
    this.age++;
}

user.prototype.printuser = function () {
    console.log(`the user ${this.name} is ${this.age} years old`);
}

usr1 = new user(1, "John", 25);
// usr1=user(1,"John",25);
usr2 = new user(2, "Doe", 30);

console.log(usr1);
console.log(typeof usr1);
// console.log(age);
console.log(usr2);
console.log(usr2.prototype);
console.log(usr2.constructor);
console.log(usr2["age"]);
usr1.printuser();
usr1.gorwOlder();
usr1.gorwOlder();
usr1.gorwOlder();
usr1.printuser();

