function add(a,b){
    return a+b;
}

console.log(add(5,3))
console.log(add(45,8765))
console.log(add(54,87))




function Person(name,age){
    this.name = name;
    this.age = age;
}

let person = new Person("sandeep",20); // constructor function   using new key word

console.log(person);
console.log(typeof person); // object