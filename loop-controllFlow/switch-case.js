let a=12,b=12

switch("*")
{
    case "+":
        console.log(`A+B=${a+b}`);
        break;
    case "-":
        console.log(`A-B=${a-b}`);
        break;
    case "*":
        console.log(`A*B=${a*b}`);
        break;
    default: 
        console.log("enter valid operator.");
        
}

// when we have to run any perticuler code based on user requirement then we use this switch-case.
// switch check the value using ===[strict check]
// if it true then and then only execute matched case code.

// koi perticuler code ko run krne k liye switch case use hote He.
//  suppose agar operator + hua to + vala case run hoga or addition hoga.