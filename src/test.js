"use strict";
function add(a, b) { return a + b; }
const a = 10;
const b = 20;
const result = add(a, b);
console.log(`The sum of ${a} and ${b} is: ${result}`);
let arr = [1, 2, 3, 4, 5];
arr.forEach((num) => {
    console.log(`Number: ${num}`);
});
//tuple
let tpl = ['Hello', 42];
console.log(`Tuple values: ${tpl[0]} and ${tpl[1]}`);
function foo(arg) {
    console.log(`Argument received: ${arg}`);
}
foo('Test argument');
foo(5);
foo(arr);
function sumNumberAndString(arg1, arg2) {
    if (typeof arg1 === 'number' && typeof arg2 === 'number') {
        return arg1 + arg2;
    }
    else if (typeof arg1 === 'string' && typeof arg2 === 'string') {
        return arg1 + '##' + arg2;
    }
}
console.log(sumNumberAndString(5, 10));
console.log(sumNumberAndString('anurag', 'srivastava'));
var Permlevel;
(function (Permlevel) {
    Permlevel[Permlevel["readonly"] = 1] = "readonly";
    Permlevel[Permlevel["write"] = 2] = "write";
    Permlevel[Permlevel["none"] = 0] = "none";
})(Permlevel || (Permlevel = {}));
const user1 = {
    id: 1,
    name: 'Anurag',
    occupation: 'Developer'
};
const user2 = {
    id: 2,
    name: 'John'
};
console.log(`User 1: ${user1.name}, Occupation: ${user1.occupation}`);
console.log(`User 2: ${user2.name}, Occupation: ${user2.occupation ?? 'Not specified'}`);
const user3 = {
    id: 5,
    name: 'dev',
    occupation: 'test',
    permission: Permlevel.readonly
};
console.log(`User 3: ${user3.name}, Occupation: ${user3.occupation},permission: ${user3.permission}`);
// create a person object which has name , address with zip code , ssn , sex
// then  extend to create a class of employee and student
// print the thier name
class Person {
    fname;
    lname;
    street;
    zip;
    ssn;
    sex;
    IsAdult;
    constructor(_fname, _lname, _street, _zip, _ssn, _sex, _IsAdult) {
        this.fname = _fname;
        this.lname = _lname;
        this.street = _street;
        this.zip = _zip;
        this.ssn = _ssn;
        this.sex = _sex;
        this.IsAdult = _IsAdult;
    }
}
const p1 = new Person('anurag', 'srivastava', '7459 reverchon', 75063, 12222, 'F', true);
console.log(p1);
class Employee extends Person {
    occupation;
    constructor(_fname, _lname, _street, _zip, _ssn, _sex, _IsAdult, _occupation) {
        super(_fname, _lname, _street, _zip, _ssn, _sex, _IsAdult);
        this.occupation = _occupation;
    }
}
const e1 = new Employee('anurag', 'srivastava', '7459 reverchon', 75063, 12222, 'F', true, 'Engineer');
console.log(e1);
let fruits = ['apple', 'banana'];
fruits.forEach((f) => { console.log(f); });
