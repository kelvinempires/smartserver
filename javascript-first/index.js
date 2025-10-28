// console.log("hello word")

// alert("welcome to kelvin empire")

// prompt("kelvin")

// let visitorsName = prompt("enter your name")

// console.log(visitorsName)

// alert("welcome " + visitorsName);

// let isvisitorleaving = confirm("do u want to leave")
// console.log(isvisitorleaving);
//  // console.log(Boolean(undefined));
// // console.log(Boolean(null));
// // console.log(Boolean(NaN));
// // console.log(Boolean(""));
// // console.log(Boolean(0));
// // console.log(Boolean(false));

// // const x = 1 // x is truthy
// // const y = 0 // y is falsey
// // const z = null // z is falsey
// // console.log(x && y) // prints 0
// // console.log(z && y) // prints null
// // console.log(z || x) // prints 1
// // console.log(y || z) // prints
// // const name ="kelvin"
// // const lastname ="chibuike"
// // console.log("hey, my name is " +name+" "+lastname)

// console.log(`hey, my name is ${name} ${lastname}`)

// document.getElementById("count - el"). innerText = 5;
// let visitorsName = alert("kelvin")
// console.log(visitorsName)

// let visitor = prompt("what is your name")
// console.log(visitor)

// let myname = confirm("yest am in")
// // console.log(myname)

// function add(a, b) {
// 	return a + b;
// }
// console.log(add( 5,2)); // prints 7

// console.log(typeof(true))
// console.log(typeof(false))
// console.log(typeof(7487848))
// console.log(typeof("my"))
// console.log((null))
// console.log(typeof(khhr738h))
number = 3;
Name = "Mike";
if (number == 3 && Name == "Mike") {
  console.log("kelvin");
} else if (number == 3 || Name == "Mike") {
  console.log("israel");
}
// school grade
let score = 45;
if (score >= 70 && score <= 100) {
  console.log("A");
} else if (score >= 60 && score <= 69) {
  console.log("B");
} else if (score >= 50 && score <= 59) {
  console.log("C");
} else if (score >= 40 && score <= 49) {
  console.log("E");
} else if (score <= 40) {
  console.log("F");
} else {
  console.log("not define");
}
// function checking if number is Odd or Even
function NumberOddOrEven(number) {
  if ((number / 2) % 1) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
}
NumberOddOrEven(9);
NumberOddOrEven(10);
 
// array
let boy = ["ojo", "mike", "stev"];
console.log(boy[1]);
console.log(boy[0][1]);
boy[1] = "kelvin";
console.log(boy.length);
console.log(boy.length);

let school = ["NOUN", "OAU", "LASSU", "IMSU"];
school.push("mit");
console.log(school);
school.unshift("HARVARD");
console.log(school);

let need = ["money", "housue", "farm", "power"];
console.log(need);
const lastElement = need.pop();
console.log(need);
console.log(lastElement);
const firstElement = need.shift();
console.log(need);
console.log(firstElement);

let Age = 15;
let Name;

switch (Age) {
  case 5:
    Name = "kelvin";
    break;
  case 10:
    Name = "isreal";
    break;
  case 15:
    Name = "ojo";
    break;
  case 20:
    Name = "stev";
    break;
  case 25:
    Name = "luke";
    break;
  case 30:
    Name = "ifeanyi";
    break;
}
console.log(Name);

let count = 1;
while (count < 10) {
  console.log(count);
  count += 1;
}

let boy = 4;
let age = 4;
while (age <= 5 && boy <= 10) {
  console.log("perfect");
  boy += 2;
  age += 1;
}
let count = 0;
do {
  console.log(count);
  count += 1;
} while (count < 5);

let count = 0;
do {
  console.log("grade accepted");
  count++;
} while (count <= 10);

for (let boy = 1; boy <= 10; boy += 1) {
  console.log("correct");
}

let items = 1;
for (; items < 9; items++) {
  console.log(items);
}

for (let count = 1; ; count += 1) {
  console.log(count);
  if (count == 5) {
    break;
  }
}

// for (let num = 8 ; ; num +=1 ){
//   console.log(num)
//   if (num == 10){
//     break
//   }
// }

// let number = 5
// for(;;){
//   if (number == 9){
//     break
//   }
//   console.log(number)
//   number ++
// }

// let count = 1
// while(count < 10){
//   count += 2
//   console.log(count)
// }

// let count = 0
// do{
//   count ++
//   console.log(count)
//   }while ( count < 10){
// }
// for(i =0; i <= 10; i ++){
  
//   console.log(i)
// }

function color(code) {
  switch (code) {
    case 1:
      console.log("red");
      break;

    case 2:
      console.log("blue");
      break;

    case 3:
      console.log("yellow");
      break;

    case "x":
      console.log("denger");
      break;

    case 5:
      console.log("still working");
      break;

    default:
      console.log("out of bound");
      break;
  }
}
color("x");