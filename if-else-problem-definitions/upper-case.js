function check(val) {
    // val = String(val)   this convert number in to string so it not good prectice.
    if (val >= "A"  && val <= "Z"){
        console.log("its in upper case"); 
    }
    else {
        console.log("not in upper.");
    }
}

check("b")