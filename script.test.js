const test = require("node:test");
const assert = require("node:assert");
const { generateText } = require("./script.js");

test("assert generated text equals", () => {
  assert.strictEqual(generateText(1), "Simplicity beats cleverness.")
});
