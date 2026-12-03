console.time("myTIME");

let sum =0;
let name = "sandeep";
let city = "palamaneru";
let country = "India";

console.log(sum);
console.log(name);
console.log(city);
console.log(country);

console.timeEnd("myTIME");


let person = { name1:"john" , age1:30 , city1:"newyork" };
console.log( "Person Details",person);

var p = person;

p.name1 = "sandeep";

console.log(person);
console.log(p);


let fruits = ["apple","banana","cheery","sapota"]

console.log(fruits)
console.table(fruits)

let fruit = [{name:"apple"},{name:"banana"},{name:"cheery"},{name:"sapota"}];
console.log(fruit);
console.table(fruit);

console.group("grouping");
console.log("hi sir");
console.log("hello ma");
console.groupEnd();


function ab(){
    ba();
}

function ba(){
    console.trace("trace");
}

function add(a,b){
    console.log("trace");
    ab();
    return a+b;
}

console.log(add(1,3));
console.log(add(4,3));
console.log(add(3,3));
console.log(add(5,3));
console.log(add(8,3));
console.log(add(9,3));


a=5;
b=6;

console.assert(a!=b , "this is not equal");
console.assert(a==b , "this is not equal");