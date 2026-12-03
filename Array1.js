const marks = [64,73,88,78,93];

let student = ["ram","sitha","ravan","lakshman","sandeep"];

let isCarried = [false,true,false,true,true];

console.log(marks);
console.log(student);
console.log(isCarried);

let student1 = ["ram","sitha","ravan","lakshman","sandeep"];

console.log(student1);

student1.unshift("prani");
console.log(student1);
student1.push("anji");
console.log(student1);

student1.pop();
console.log(student1);

student1.shift();
console.log(student1);

console.log(student1.length);
console.log(student1[0]);
console.log(student1[1]);
console.log(student1[2]);
console.log(student1[3]);
console.log(student1.slice(1,3));

console.log(student1.indexOf("sandeep"));

let name1 = student1.join("_");
console.log(name1);

console.log(student1);

console.log(typeof name1);
console.log("-----------------");
student1.forEach(val=>{
    console.log(val)
});

console.log("-----------------");
var res = student1.reduce((acc,val)=>{
    acc+"-"+val
});

console.log(res);

console.log("-----------------");

const marks1 = [90,80,70,100];
const total = marks1.reduce((acc,val)=>{
    return acc+val;
})
console.log(total);
