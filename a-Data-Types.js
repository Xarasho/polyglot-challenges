// PRIMITIVE DATA TYPES - Value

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
const myPet = {
  name:  "Kenny",
  breed: "Shih Tzu",
  age:   "9 years"
};
// myPet = {}; // TypeError: Assignment to constant variable.
const myPet2 = myPet;
myPet2.name = "Zeus";
myPet2.age = "6 years"

let numbers = [1,2,3,4,5,6];

console.log(myPet, "Pet 1");
console.log(myPet2, "Pet 2");
console.log(numbers[5]);


// const, let, var
// different scopes
// 
// Global scope => var, let, const
// Function scope => var, let, const
// Block scope => let, const


// Global scope => var, let, const
// var someNameVar = "John Var";
// let someNameLet = "John Let";
// const someNameConst = "John Const";
// console.log(someNameVar);
// console.log(someNameLet);
// console.log(someNameConst);

// Function scope => var, let, const
// function someNameFunc() {
//   var someNameVar = "John Var";
//   let someNameLet = "John Let";
//   const someNameConst = "John Const";
//   console.log(someNameVar);
//   console.log(someNameLet);
//   console.log(someNameConst);
// }
// someNameFunc();

// Block scope => let, const
{
  var someNameVar = "John Var";
  let someNameLet = "John Let";
  const someNameConst = "John Const";
  console.log(someNameLet);
  console.log(someNameConst);
}
console.log(someNameVar);