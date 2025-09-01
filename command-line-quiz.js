const readline = require('readline-sync')
let name = readline.question("Welcome to my command-line quiz for LaunchCode! What is your name? ");
console.log("Hi, " + name + "! Nice to meet you!");

const answer1 = readline.question("1. What does it mean to use camelCase? ");
const answer2 = readline.question("2. What would be the result of '1' + 3 in JavaScript? ");
const answer3 = readline.question("3. What would it mean if your code's output said 'null'? ");
const answer4 = readline.question("4. What data type represents a logical value and can either be true or false? ");
const answer5 = readline.question("5. Is a string a primitive data type or a complex data type? ");

console.log("\nHere are your answers:");
console.log(`1. camelCase: ${answer1}`);
console.log(`2. Result of '1' + 3: ${answer2}`);
console.log(`3. Null means: ${answer3}`);
console.log(`4. Data dype: ${answer4}`);
console.log(`5. A string is a: ${answer5}`);