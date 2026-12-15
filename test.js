const assert = require("assert");
const add = require("./hello");

assert.strictEqual(add(3, 3), 7);
console.log("Test passed");