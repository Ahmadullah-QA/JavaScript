// For Loop
for(let a=1 ; a<=5 ; a++){
    console.log(a); 
}
// While Loop
let b = 5;
while(b>=1){
    console.log(b);
    b--
}
// Do While Loop
let c=1;
do{
    console.log(c);
    c++;
}while(c<=5);
// For...in Loop
const person = {fname:"Ahmad", lname:"A", age:25};
for (let key in person) {
    console.log(key + ": " + person[key]);
}
// For...of Loop
const colors = ["red", "green", "blue"];
for (let color of colors) {
    console.log(color);
}

// Task
// For...in Loop
let a = {name:"Ahmad", age:"30", profession:"Software Tester"};
for (let details in a) {
    console.log(details + ": " + a[details]);
}