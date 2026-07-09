// Mainly there are two type of data type.
// Primitives -> if we will copy the value we got two differant values(real)
// esi sari values jinko copy karne par ek real value milegi.
// for ex. my name is divyansh and your name is also divyansh. my father gifts me laptop that means its only my not yours. your name is divyansh that means you can not having right on my laptop.
// symbol, number, string, boolean, undifined, null, NaN, bigInt 


// referance -> if i copy some value and then i update the second copy value it change my original value also. 
// esi value jisko copy karne pr referance milta he. 
// for ex. i whould say from today onwords my pen is your pen. after some day you lost it. that means its my lose not your. 
 //array[], object{}, function()

let a=12; // Primitives.
let b=a;

a = a+5;
console.log(a);
console.log(b);// doesn't affect org value(a).

let c=[1,2,3,4]; // Referance.
let d=c;

d.pop()
console.log(d);
console.log(c);


// string
// '' -> single quates.
// "" -> double quates.
// `` -> backticks. [belows the ESC key]
let s=["hello" ,'java' ,`script`]

console.log(`this prints string and value ${a}`);
// most populer way used by developer.

// numbers 
// 15, 15.8 both are consider as a numbers

// booleans
// true, false,0,1


// null [default value given by the user]
let score= null;
console.log(score); // null

// currently i dont know the value of var so i can put null. in future i can put the value at the place of null.   
// aage jaakar value dene vale ho. abhi nahi pata ki value kya he tabhi null use hota he.


// undifined  default values given by js.
let f;
console.log(f); //undifined

// symbol [unique immutable value]
// when we use libraries our fiels change the orignal fields of library and we also create our fields that can overide org fied and it caues error for upcomming code. 

// symbol ek unique immutable(change na hone vala) value create krta he.
// for ex. i gave you phone with having red power button. but You cnage the power button with blue button. but in menual there is no blue button for power button. 

let phone={
    uid:15,
    vol:">>",
    power:"red"
}
console.log();

phone.power="blue"; // change the orignal value.
 let u1 = Symbol("uid")
 phone[u1]="001"  // [Symbol(uid)]: '001'
 console.log(phone);


//  bigint
// we just need to put n at the end of the max_safed_number.
// if i forget to put n at the end it want give me precise value.f
let g= 9007199254740991n;
g=g+2n; // gives precise value.
console.log(typeof(g));
console.log(g);



//  referance data type 
// Array
let u = [12,45,56]
let y = u;

y.pop();
console.log(u);
console.log(y); // both value are change after pop()


// Object
let o={
    name:"funkey"
}

let k=o;
k.name="turkey"
 console.log(o);
 console.log(k); // both values are change. { name: 'turkey' }
 

//  Function
function func() {
    let name="pratham";
    return name;
}
console.log(func());


// Dynamic typing
// in other programing language we need to first define the datatype and then gives the value.    /////  But js follows Dynamic typing that menas you dont need to first defined the type of data and you can change the data of var anytime in the program.

// dusri pro.lang. me variable ka datatype dikhana pardta he uski value denese pahele...... but JS me pahle deta ka type dena jaruri nahi he or koi bhi time ham data type change kar sakte he.

// int i =12; 
 let i=12 ; // Number
 i="mr.white";
 i=true;   // DATATYPE CAN change anytime.
 


 // typeof & Quirks


console.log(typeof 12); //number
 console.log(typeof null); //object
 console.log(typeof NaN); // Number
 console.log(typeof {}); //obj
 console.log(typeof []); //obj
 console.log(typeof func()); //string
 console.log(typeof true); // boolean

 
 console.log(null===null);
 console.log(NaN===NaN);

 console.log(.1+.2); // 0.30000000000000004

 console.log(1+"1",1=="1",1==="1"); //11 true false

 console.log([]+[]); // ""


//  type coercion -> the concept where type automaticaly convert
// + used for addition and concatination. if any one haveing "string" it concatinate whole value in string.
console.log(1+"56"); //156


// truthy vs falsy value
// falsy => 0, false, "", null, undifined, NaN, document.all
// rest all => true;
// !! -> used to check

console.log(!!0); // falsy val
console.log(!!12);

