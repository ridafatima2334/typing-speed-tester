const paragraphs = [
  "Success does not come from what you do occasionally. It comes from what you do consistently every day with dedication and hard work.",

  "The future depends on what you do today. Small efforts repeated daily can lead to remarkable achievements over time.",

  "Learning new skills is one of the best investments you can make for your personal and professional growth.",

  "Technology continues to change the world by making communication, education, and innovation more accessible to everyone.",

  "Reading books regularly improves knowledge, vocabulary, and critical thinking skills. It also helps individuals develop creativity and confidence.",

  "Time management is an important skill that allows people to complete tasks efficiently while maintaining a healthy balance between work and personal life.",

  "Setting clear goals provides direction and motivation. People who plan their objectives carefully are more likely to achieve success in their careers.",

  "Healthy habits such as regular exercise, proper sleep, and balanced nutrition contribute significantly to physical and mental well-being.",

  "Teamwork plays a vital role in achieving success. When people collaborate effectively, they can solve problems faster and accomplish greater results.",

  "Education empowers individuals with knowledge and opportunities. It helps people build successful careers and make positive contributions to society."
];

const paragraphElement = document.getElementById("paragraph");
const input = document.getElementById("input");

const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const mistakesDisplay = document.getElementById("mistakes");

let timer = null;
let timeLeft = 60;
let currentParagraph = "";

function loadRandomParagraph() {
  const randomIndex = Math.floor(Math.random() * paragraphs.length);
  currentParagraph = paragraphs[randomIndex];
  paragraphElement.innerText = currentParagraph;
}

window.onload = function () {
  loadRandomParagraph();
};

function startTest() {
  clearInterval(timer);

  input.disabled = false;
  input.value = "";
  input.focus();

  timeLeft = 60;
  timeDisplay.innerText = timeLeft;

  timer = setInterval(() => {
    timeLeft--;

    timeDisplay.innerText = timeLeft;

    calculateStats();

    if (timeLeft <= 0) {
      clearInterval(timer);

      input.disabled = true;

      calculateStats();

      alert("Typing Test Completed!");
    }
  }, 1000);
}

function calculateStats() {
  const typedText = input.value;

  let mistakes = 0;

  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] !== currentParagraph[i]) {
      mistakes++;
    }
  }

  let words = typedText.trim().split(/\s+/).length;

  if (typedText.trim() === "") {
    words = 0;
  }

  let accuracy = Math.round(
    ((typedText.length - mistakes) /
      Math.max(typedText.length, 1)) * 100
  );

  if (accuracy < 0) {
    accuracy = 0;
  }

  wpmDisplay.innerText = words;
  accuracyDisplay.innerText = accuracy + "%";
  mistakesDisplay.innerText = mistakes;
}

function resetTest() {
  clearInterval(timer);

  input.disabled = false;
  input.value = "";

  timeLeft = 60;

  timeDisplay.innerText = "60";
  wpmDisplay.innerText = "0";
  accuracyDisplay.innerText = "0%";
  mistakesDisplay.innerText = "0";

  loadRandomParagraph();
}