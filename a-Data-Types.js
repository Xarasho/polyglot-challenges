// PRIMITIVE DATA TYPES - value
let somethingInJS = "Jane Doe"; // string
somethingInJS = 12; // number 2^53 -1
somethingInJS = true; // boolean
somethingInJS = undefined; // undefined
somethingInJS = null; // null
somethingInJS = 123456789012345678901234567890n; // bigint

//console.log(typeof somethingInJS);

let bigNumber = somethingInJS;
bigNumber = 123456;

console.log(bigNumber ,"Big Number");
console.log(somethingInJS ,"BigInt");


// NON-PRIMITIVE DATA TYPES - Reference
let myPet = {
  name:  "Kenny",
  breed: "Shih Tzu",
  age:   "9 years"
};
let myPet2 = myPet;
myPet2.name = "Zeus";

let numbers = [1,2,3,4,5,6];

console.log(myPet.name);
console.log(numbers[5]);

