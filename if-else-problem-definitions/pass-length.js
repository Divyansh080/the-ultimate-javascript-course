function password(val){
    val=String(val) // converts input in string.
    if(val.length>=8){
        console.log("valid password.");
    }
    else{
        console.log("not valid");
        
    }
}
password(111) // converts into string.
password(`14589322`) // we take string because .length must apply in string.