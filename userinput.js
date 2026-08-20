const readline = require("readline");

const rl = readline.createInterface({

input: process.stdin,

output: process.stdout

});

rl.question("Enter Name:", function (name) {

console.log("Hello " + name);

rl.close();

});