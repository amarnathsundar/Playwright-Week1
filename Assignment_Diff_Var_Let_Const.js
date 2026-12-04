console.log("----Declaration----");

function declaration() {

    var a = 10; let b = 20; const c = 30;
    console.log(a);
    console.log(b);
    console.log(c);

}

declaration();

console.log("----Re-declaration----");
function redeclaration() {

    var a = 10;
    var a = 20;

    console.log(a);

    // let b = 20;
    //let b = 30; // Error 'b'already been declared

    //console.log(b);

    //let c = 30;
    //let c = 40; // Error'c' already been declared

    //console.log(c);

}

redeclaration();

console.log("----Re-Assignment----");

function reAssignment() {
    let b = 10;
    b = 20;

    console.log(b);

    //const c = 30;
    //c = 40; // Error: Assignment to constant variable.
    //console.log(c);

}

reAssignment();

console.log("----Global Scope----");

var globalVar = "Global variable";
let globalLet = "Global let";
const globalConst = "Global const";

function globalScope() {
    if (true) {
        console.log(globalVar);
        console.log(globalLet);
        console.log(globalConst);
    }
}
globalScope();


console.log("----Function Scope----");

function functionScope() {
    var functionVar = "Function variable";
    let functionLet = "Function let";
    const functionConst = "Function const";

    console.log(functionVar);
    console.log(functionLet);
    console.log(functionConst);
}

functionScope();

console.log("----Block Scope----");

function blockScope() {
    if (true) {
        var blockVar = "Block variable";
        let blockLet = "Block let";
        const blockConst = "Block const";
        console.log(blockVar);
        console.log(blockLet);
        console.log(blockConst);

    }

}

blockScope();

console.log("----Hoisting----");

function hoisting() {
    console.log(hoistedVar);
    var hoistedVar = "Hoisted variable";

    console.log(hoistedLet);
    let hoistedLet = "Hoisted let";

    console.log(hoistedConst);
    const hoistedConst = "Hoisted const";
}
hoisting();
// undefined
//console.log(hoistedLet); // ReferenceError: Cannot access 'hoistedLet' before initialization
//console.log(hoistedConst); // ReferenceError: Cannot access 'hoistedConst' before initialization