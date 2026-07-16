// type of operotors 
// arithmatic / assignment / comparision / unary / turnary / 
// arithmetic 
console.log(1+5); console.log("mr."+"White"); //concatination and addition both operation done by + operator.
console.log(20-5); // - subtraction
console.log(5*2); // * multiplication
console.log(10/2); // / division
console.log(2**3); // ** exponentiation trick-power  // used to know the power of any number.


// assignment
let a=12;


// comparision 
console.log("AND operation-",false&&true); // AND operator if both are true then and then anly gives you true. otherwise condition falls false. 
// //// done condition sahi hogi tabhi true hoga varna false.

console.log("OR operatior-",true||false); // always returns true if any one condition become true. 
//  // // dono mese koi ek condition true ho gayi to true return karega.

console.log('NOT',!1); // logical NOT convert true to false false to true.

console.log('double NOT',!!0); // used to check truthy-falsy value.   

console.log("normal-",12=="12"); // == checkes the values only.    // sirf values ko dekhta he same he ki nahi.

console.log("strict check-",12 === "12"); //strictcheck - checks the vales and datatype both.    // values and datatype dekhta he same he ki nahi.

console.log(12!=45);


console.log(12>13);
console.log(12<13);
console.log(12>=13);
console.log(12<=13);


// unary operator
// works on only single value/variable. // sirf ek variable ki value pr kaam krta he.
let b=10;
// + ,-, ++, --

console.log(+"55"); // if data can be convert in number + convert it in number.  
console.log(+"white"); // NaN not working with strings.


console.log('post-increment-',b++); // first print b=10 then increment with 1.  // pahle use kro fir increment kro
console.log('pre-increment-',++b); // first increment b=11 then print value.  // pahle increment kro fir print kro
console.log('pre-decrement-',b--);
console.log("post-decrement-",--b);



// turnary  most useful in react.js
// ?:
a==b ? console.log("both are same"):console.log("Not same");   // used when we need to put condition and arguement in one sigle line. and reduce line of code.  
// if else jesi condition ko ek hi line me likhne and line of code kam krne k liye.

 console.log(a instanceof Array); // check if the var is member of given name. bloodline
//  it only used for refernce datatype only.
////// check krta he ki a Array ka vansaj he ki nahi 
 