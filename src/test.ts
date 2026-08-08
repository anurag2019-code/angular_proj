function add(a: number, b: number): number
{return a+b }

const a=10
const b=20
const result = add(a, b)
console.log(`The sum of ${a} and ${b} is: ${result}`)

let arr =[1, 2, 3, 4, 5]
arr.forEach((num) => {
  console.log(`Number: ${num}`)
})
//tuple

let tpl: [string, number] = ['Hello', 42]
console.log(`Tuple values: ${tpl[0]} and ${tpl[1]}`)

function foo(arg:any): void {
  console.log(`Argument received: ${arg}`)
}

foo('Test argument')
foo(5)
foo(arr)

//write a function which take number and string as input and return sum
type addnumstring =number|string
function sumNumberAndString(arg1: addnumstring, arg2: addnumstring): addnumstring|any
 {
  if (typeof arg1 === 'number' && typeof arg2 === 'number') {
    return arg1 + arg2;
  }

  else if (typeof arg1 === 'string' && typeof arg2 === 'string') {
    return arg1 + '##' + arg2;
  }

}

console.log(sumNumberAndString(5, 10));
console.log(sumNumberAndString('anurag', 'srivastava'));

enum Permlevel {
    readonly=1,
    write=2,
    none=0
}
interface user {
  id: number;
  name: string;
  occupation?: string;
}


interface userwithpermission extends user {
    permission:Permlevel}

const user1: user = {
  id: 1,
  name: 'Anurag',
  occupation: 'Developer'
};

const user2: user = {
  id: 2,
  name: 'John'
};
console.log(`User 1: ${user1.name}, Occupation: ${user1.occupation}`);
console.log(`User 2: ${user2.name}, Occupation: ${user2.occupation ?? 'Not specified'}`);


const user3: userwithpermission = {
    id:5,
    name:'dev',
    occupation:'test',
    permission:Permlevel.readonly

};

console.log(`User 3: ${user3.name}, Occupation: ${user3.occupation},permission: ${user3.permission}`)
// create a person object which has name , address with zip code , ssn , sex
// then  extend to create a class of employee and student
// print the thier name

class Person {
    fname: string;
    lname: string;
    street: string;
    zip: number;
    ssn: number;
    sex :string;
    IsAdult?:boolean;
    constructor(_fname: string,
    _lname: string,
    _street: string,
    _zip: number ,
    _ssn: number,
    _sex :string,
    _IsAdult?:boolean){
        this.fname=_fname;
        this.lname=_lname;
        this.street=_street;
        this.zip=_zip;
        this.ssn=_ssn;
        this.sex=_sex;
        this.IsAdult=_IsAdult;
    }
}
const p1= new Person('anurag','srivastava','7459 reverchon',75063,12222,'F',true)
console.log(p1)

class Employee extends Person
{
    occupation: string;
    constructor(_fname: string,
    _lname: string,
    _street: string,
    _zip: number ,
    _ssn: number,
    _sex :string,
    _IsAdult:boolean,
    _occupation:string)
    {
    super(_fname,_lname,_street,_zip,_ssn,_sex,_IsAdult);
    this.occupation=_occupation;
}
}

const e1= new Employee('anurag','srivastava','7459 reverchon',75063,12222,'F',true,'Engineer')
console.log(e1)

let fruits: string[] = ['apple', 'banana'];

fruits.forEach((f)=>{console.log(f)}

)


const Productlist: number[]=[100,200,300,400,500,600];
const DiscountedPrice=Productlist.map(price => price*.10)
const Filterproduct=Productlist.filter(price => price >100)
const SumofProduct=Productlist.reduce((total,price) => {return total+price},0)
console.log(DiscountedPrice)
console.log(Filterproduct)
console.log(SumofProduct)

//rest parammeter and spread 
const test: number[]=[23,4,56,67,89]
function Calculatemarks(...marks:number[]): number
{
    return marks.reduce((total,marks)=> total+marks,0)
}

console.log(Calculatemarks(...test))
function whileloop(count:number=1):void{
 

while (count <= 10) {
    console.log(`Iteration: ${count}`);
    count++; // Increments the counter to eventually break the loop
}
}
whileloop(6)