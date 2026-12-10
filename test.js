const assert = require("assert");
const add = require("./hello");

assert.strictEqual(add(2, 3), 6);
console.log("Test passed");