const assert = require("assert");
const add = require("./hello");

assert.strictEqual(add(3, 4), 7);
console.log("Test passed");