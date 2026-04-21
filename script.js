// ES5 Example
var name = "John";
var age = 25;

function greet(user) {
    return "Hello " + user + "!";
}

/**
 * LAB: ES5 to ES6 Modernization
 */

// --- STEP 2: Variables (let/const) ---
// Use 'const' for values that won't change, 'let' for those that will.
const city = "New York";
let score = 100;
score = 110; // Reassignment allowed with let

// --- STEP 3: Arrow Functions & STEP 5: Default Parameters ---
// ES5: function multiply(a, b) { ... }
// ES6: Arrow function with a default parameter for 'b'
const multiply = (a, b = 2) => a * b;

console.log(`Multiply Result (5 * default 2): ${multiply(5)}`);


// --- STEP 4: Template Literals ---
const user = "Alex";
const profession = "Developer";

// Instead of "Hello " + user... we use backticks ``
const bio = `Hello, my name is ${user} and I am a ${profession} in ${city}.`;
console.log(bio);


// --- STEP 5: Destructuring & Spread Operator ---

// Array Destructuring
const colors = ["Red", "Green", "Blue"];
const [primary, secondary] = colors; 
console.log(`Primary color: ${primary}`); // Red

// Object Destructuring
const settings = {
    theme: "dark",
    notifications: true,
    fontSize: "16px"
};
const { theme, fontSize } = settings;
console.log(`Current Theme: ${theme}`);

// Spread Operator (Arrays)
const originalList = [1, 2, 3];
const newList = [...originalList, 4, 5]; // Copies original and adds new items
console.log("Spread Array:", newList);

// Spread Operator (Objects)
const baseProduct = { id: 101, price: 50 };
const detailedProduct = { ...baseProduct, name: "Smartphone", stock: 20 };
console.log("Spread Object:", detailedProduct);