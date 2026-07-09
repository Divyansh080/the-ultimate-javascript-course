function check(n1,n2,n3) {
    if ((n1>=n2)&&(n1>=n3)) return console.log(`${n1} is largest.`);
    else if ((n2>=n1)&&(n2>=n3)) return console.log(`${n2} is largest.`);
    else return console.log(`${n3} is largest`);
}

check(0.001,0.01,0.01)