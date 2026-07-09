function checkGrades(mark){
    if(mark <=100 && mark >=90){
        console.log("A");
    }
    else if (mark<=89 && mark>=80) return console.log("B");
    else if (mark<=70 && mark>=79) return console.log("C");
    else if (mark<=69 && mark>=35) return console.log("D");
    else if (mark<35) return console.log("Fail");
    else return console.log("invalid input enter mark(0-100) only.");   
}

checkGrades(10)