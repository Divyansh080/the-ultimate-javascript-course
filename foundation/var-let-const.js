// var let const

// var a; // declare
// var b = 12;// declare & initialization gives vale first time

// problem with var
// window ma add thay chhe
// function scoped
// we can create same name variable but it cant generate error.

const dulha = "hero";

// global
// functional scope
// block { } accessable 

// tdz
// variable bane te pele  
// console.log(t)

// var t;

// let a = 12;

// console.log(a);

// function ab() {
//     if (true) {
//         var b = 50; //this variable used in whole function 
//         let d =40; // this variable used with in the {} bracket only.
//     }
// }
 

// reassignment
// let a=12;
// a=145;
// console.log(a);

// redeclaration
// let a =45;
// let a = 85; //not allow with let.

// var b=15;
// var b=48;

// temporal dead zone (TDZ)


// console.log(a); // a is not defined
// tdz
// tdz this area called tdz.
// let a=45 // Cannot access 'a' before initialization

// console.log(a);
// var a=12; //undefined


// Hoisting

// variable breake down in two part in js when it create and one part goes up and its initialization part stays down. 
 
// var a = undefined;  
// console.log(a);

// var a =78 ;

// console.log(a);
// let a=45; // Cannot access 'a' before initialization.

// var -> hoist -> value= undefined
// let -> hoist -> value= Cannot access 'a' before initialization.
// const -> hoist -> value= Cannot access 'a' before initialization.