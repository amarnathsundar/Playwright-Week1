function learnIfCondition() {
    let num = 10;
    if (num === 0) {
        console.log("Number is zero");
    } else if (num > 0 && num % 2 === 0) {
        console.log("Number is Positive even number");
    } else if (num > 0 && num % 2 !== 0) {
        console.log("Number is Positive odd number");
    } else if (num < 0 && num % 2 === 0) {
        console.log("Number is Negative even number");
    } else if (num < 0 && num % 2 !== 0) {
        console.log("Number is Negative odd number");
    } //else {
        //console.log("Enter the Valid Number");
   //}
}
learnIfCondition();