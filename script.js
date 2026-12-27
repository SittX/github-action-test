const items = [
  "Keep shipping small wins.",
  "Simplicity beats cleverness.",
  "Test your assumptions early.",
  "Readable code is a gift.",
  "Code still you make it",
  "What is life?"
];

function generateText(index, list = items) {
  if (!Number.isInteger(index) || index < 0) {
    return "No text for now";
  }

  return list[index] || "No text for now";
}

function initGenerator() {
  const button = document.getElementById("generate-btn");
  const result = document.getElementById("result");

  if (!button || !result) return;

  button.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * items.length);
    result.textContent = generateText(randomIndex);
  });
}

if (typeof document !== "undefined") {
  initGenerator();
}

if (typeof module !== "undefined") {
  module.exports = { items, generateText, initGenerator };
}
