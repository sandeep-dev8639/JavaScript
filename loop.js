let marks = [10,20,30,40,50,50];

for(let i=0;i<marks.length;i++){
    console.log(marks[i]);
}

let person = {
    name: "sandeep",
    age: 25,
    place: "pune"
};

for (let key in person) {
    console.log(key, ":", person[key]);
}

let battery = 10;

console.time("while loop")

while(battery > 0){
    console.log("consuming");
    battery--;
}

console.timeEnd("end while loop")
console.log("while exit");

let age = 17;

do{
    console.log("eligible");
}
while(age>=18)