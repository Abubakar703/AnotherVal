const message = document.getElementById("message");
const yesBtn = document.getElementById("yesBtn");
const maybeBtn = document.getElementById("maybeBtn");

const lines = [
  "You just made my whole heart smile, baby.",
  "Best yes ever, baby. I am all yours.",
  "Our valentine date is officially on, baby. I am already smiling.",
  "Can I keep choosing you, baby? Always.",
];

let maybeCount = 0;

function randomLine() {
  return lines[Math.floor(Math.random() * lines.length)];
}

yesBtn.addEventListener("click", () => {
  message.textContent = randomLine();
  yesBtn.textContent = "Yes, you are my valentine";
});

maybeBtn.addEventListener("click", () => {
  maybeCount += 1;
  if (maybeCount === 1) {
    message.textContent = "Nope nope nope.";
    maybeBtn.textContent = "Let me think";
  } else if (maybeCount === 2) {
    message.textContent = "Nope nope nope.";
    maybeBtn.textContent = "Still thinking...";
  } else {
    message.textContent = "Nope nope nope.";
    maybeBtn.textContent = "Okay, maybe yes";
  }
});
