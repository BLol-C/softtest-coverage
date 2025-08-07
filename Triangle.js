function TriangleCalculator(a, b, c) {
    a = parseFloat(a);
    b = parseFloat(b);
    c = parseFloat(c);
    let out = "";

    if (!Number.isInteger(a)||!Number.isInteger(b)||!Number.isInteger(c)) {
        return "Value is not an integer";
    }

    else if ((a<=0 || a>200) || (b<=0 || b>=200) || (c<=0 || c>200)) {
        return "Value is out of range";
    }

    //Check type
    else if (a==b && b==c){
        out = "Equilateral";
    } else if (a==b || a==c || b==c) {
        out = "Isosceles";
    } else {
        out = "Scalene";
    }  
    return out;
}


exports.TriangleCalculator = TriangleCalculator;

// run when this file is being run diretly from console (node TriangleCalculator.js)
// if (require.main === module) {

//     const prompt = require('prompt-sync')(); // call prompt-sync to get input from user

//     console.log("Triangle calculator: ");
//     const a = prompt("Input first side: "); // get a value
//     const b = prompt("Input second side: "); // get b value
//     const c = prompt("Input third side: "); // get c value
    
//     console.log(TriangleCalculator(a, b, c));
// }

// NOTE: Must install prompt-sync in the project to get user's input from console
// npm install prompt-sync