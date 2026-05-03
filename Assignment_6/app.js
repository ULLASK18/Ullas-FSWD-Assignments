/**
 * Assignment 6: Console Calculator
 * Open the Browser Console (F12) to use these functions!
 */

console.log("--- Welcome to the Console Calculator ---");
console.log("Usage Examples:");
console.log("add(10, 5)");
console.log("subtract(20, 8)");
console.log("multiply(4, 3)");
console.log("divide(100, 4)");
console.log("-----------------------------------------");

function add(a, b) {
    const result = a + b;
    console.log(`Result: ${a} + ${b} = ${result}`);
    return result;
}

function subtract(a, b) {
    const result = a - b;
    console.log(`Result: ${a} - ${b} = ${result}`);
    return result;
}

function multiply(a, b) {
    const result = a * b;
    console.log(`Result: ${a} * ${b} = ${result}`);
    return result;
}

function divide(a, b) {
    if (b === 0) {
        console.error("Error: Division by zero is not allowed.");
        return null;
    }
    const result = a / b;
    console.log(`Result: ${a} / ${b} = ${result}`);
    return result;
}
