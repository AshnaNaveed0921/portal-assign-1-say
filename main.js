// Question one sloution 
function runQuestion(Num) {
    if (Num === 1) {
    var a = +prompt("Enter First Number:");
    var b = +prompt("Enter Second Number:");
    alert("Sum: " + (a + b));
    }
    // Question two sloution 
    else if (Num === 2) {
    var a = +prompt("Enter First Number:");
    var b = +prompt("Enter Second Number:");
    var c = +prompt("Enter third Number:");
    alert("Total Sum:" + (a + b + c));
}
// Question three sloution 

else if (Num === 3) {
    var a = +prompt("Enter First Number:");
    var b = +prompt("Enter Second Number:");
    alert("Result:" + (a + b));
}
// Question four sloution 

else if (Num === 4) {
    var a = +prompt("Enter First Number:");
    var b = +prompt("Enter Second Number:");
    alert("Sum: " + (a + b));
    alert("Difference: " + (a - b));
    alert("Product:" + (a * b));
    alert("Quotient: " + (a / b));
}
// Question five sloution 

else if (Num === 5) {
    var name = prompt("Enter your name:");
    var a = +prompt("Enter first Number:");
    var b = +prompt("Enter Second Number:");
    alert(name + ", Sum is: " + (a + b));
}
 // Question six sloution 

else if (Num === 6) {
    var a = prompt("Enter first Number:");
    var b = prompt("Enter Second Number:");
    alert("Sum is: " + (a + b));
}
// Question seven sloution 

else if (Num === 7) {
    var a = prompt("Enter first Number:");
    var b = prompt("Enter Second Number:");
    if (isNaN(a) || isNaN(b)) {
        alert("Please enter valid numbers.");
    } 
    else {
    alert("Sum is: " + (+a + +b));
    }
}
// Question eight sloution 

else if (Num === 8) {
    var a = +prompt("Enter a Number:");
    alert ("After adding 10: " + (a + 10));
}
// Question nine sloution 

else if (Num === 9) {
    var a = +prompt("Enter first Number:");
    var b = +prompt("Enter Second Number:");
    var sum = a + b;
    if (sum % 2 === 0) {
        alert("Sum is Even.");
    } 
    else {
        alert("Sum is Odd.");
    }
}
// Question ten sloution 

else if (Num === 10) {
    var a = +prompt("Enter first Number:");
    var op = prompt("Enter operator (+, -, *, /):");
    var b = +prompt("Enter second Number:");
    if (op === "+") alert("Result:" + (a + b));
    else if (op === "-") alert("Result:" + (a - b));
    else if (op === "*") alert("Result:" + (a * b));
    else if (op === "/") alert("Result:" + (a / b));
    else alert("Invalid operator.");
}
    else {
    alert("Invalid question number.");
}

}


