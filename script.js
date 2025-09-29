const questions = [
  { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Multi Language"], answer: 0 },
  { q: "Which HTML tag is used to define an unordered list?", options: ["<ol>", "<ul>", "<li>", "<list>"], answer: 1 },
  { q: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Syntax", "Colorful Style Sheets"], answer: 1 },
  { q: "Which property is used to change the text color in CSS?", options: ["font-color", "text-color", "color", "background-color"], answer: 2 },
  { q: "Which CSS position value places an element relative to its nearest positioned ancestor?", options: ["static", "absolute", "fixed", "relative"], answer: 1 },
  { q: "What does the z-index property control?", options: ["Font size", "Layer order", "Padding", "Border thickness"], answer: 1 },
  { q: "Which JavaScript method is used to select an element by ID?", options: ["getElementByClassName", "querySelectorAll", "getElementById", "getElementsByTagName"], answer: 2 },
  { q: "What is the correct syntax to create a function in JavaScript?", options: ["function = myFunc()", "function myFunc()", "create function myFunc()", "func myFunc()"], answer: 1 },
  { q: "Which keyword declares a block-scoped variable in JavaScript?", options: ["var", "let", "const", "define"], answer: 1 },
  { q: "What does === mean in JavaScript?", options: ["Assignment", "Loose equality", "Strict equality", "Comparison"], answer: 2 },
  { q: "Which HTML tag is used to embed JavaScript code?", options: ["<js>", "<script>", "<javascript>", "<code>"], answer: 1 },
  { q: "What is the default display value of a <div> element?", options: ["inline", "block", "flex", "grid"], answer: 1 },
  { q: "Which CSS unit is relative to the font-size of the element?", options: ["px", "%", "em", "vh"], answer: 2 },
  { q: "What does event.preventDefault() do in JavaScript?", options: ["Stops page reload", "Prevents default browser behavior", "Prevents errors", "Stops animation"], answer: 1 },
  { q: "Which method adds a new element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0 }
];


let current = 0;
let score = 0;

const questionBox = document.getElementById("question-box");
const optionsBox = document.getElementById("options-box");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  questionBox.innerHTML = `📜 Q${current + 1}: ${questions[current].q}`;
  optionsBox.innerHTML = "";
  questions[current].options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(i, btn);
    optionsBox.appendChild(btn);
  });
}

function checkAnswer(selected, btn) {
  const correct = questions[current].answer;
  [...optionsBox.children].forEach(b => b.disabled = true);
  if (selected === correct) {
    btn.classList.add("correct");
    btn.textContent += " ✅ 🎉";
    score++;
  } else {
    btn.classList.add("incorrect");
    btn.textContent += " ❌ 😢";
    optionsBox.children[correct].classList.add("correct");
    optionsBox.children[correct].textContent += " ✅ 😎";
  }
}

nextBtn.onclick = () => {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  questionBox.classList.add("hidden");
  optionsBox.classList.add("hidden");
  nextBtn.classList.add("hidden");
  resultBox.classList.remove("hidden");
   scoreText.textContent = `🏆 You scored ${score} out of ${questions.length}!`;
}

restartBtn.onclick = () => {
  current = 0;
  score = 0;
  questionBox.classList.remove("hidden");
  optionsBox.classList.remove("hidden");
  nextBtn.classList.remove("hidden");
  resultBox.classList.add("hidden");
  loadQuestion();
};

// Initialize the first question
loadQuestion();
