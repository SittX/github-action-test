const items = [
      "Keep shipping small wins.",
      "Simplicity beats cleverness.",
      "Test your assumptions early.",
      "Readable code is a gift."
    ];

const button = document.getElementById("generate-btn");
const result = document.getElementById("result");

console.log("Hello world");

button.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * items.length);
  const chosenText = generateText(randomIndex);
  result.textContent = chosenText;
});

function generateText(index) {
  return items[index + 1] || "No text for now";
}
