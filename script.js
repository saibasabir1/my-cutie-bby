
// SCREEN CHANGE
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.add("hidden");
  });

  document.getElementById(screenId).classList.remove("hidden");
}

// BACKGROUND MUSIC
const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

function toggleMusic() {
  if (music.paused) {
    music.play().then(() => {
      musicButton.innerText = "⏸ Pause Music";
    }).catch(() => {
      musicButton.innerText = "🎵 Play Music";
    });
  } else {
    music.pause();
    musicButton.innerText = "🎵 Play Music";
  }
}

// LOGIN
function login() {
  const answer = document.getElementById("passwordInput").value.trim();

  if (answer === "16") {
    music.play().then(() => {
      musicButton.innerText = "⏸ Pause Music";
    }).catch(() => {
      musicButton.innerText = "🎵 Play Music";
    });

    startBalloons();
    showScreen("countdown");
    startCountdown();
  } else {
    document.getElementById("loginMessage").innerText =
      "Wrong answer Bbu! Dobara try karo 😂❤️";
  }
}

// ENTER KEY LOGIN
document.getElementById("passwordInput").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    login();
  }
});

// BALLOONS
function startBalloons() {
  const container = document.getElementById("balloons");
  container.innerHTML = "";

  const emojis = ["🎈", "💗", "🎈", "💕", "🎀"];

  for (let i = 0; i < 22; i++) {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    balloon.style.left = Math.random() * 95 + "%";
    balloon.style.animationDelay = Math.random() * 4 + "s";
    balloon.style.fontSize = (30 + Math.random() * 30) + "px";
    container.appendChild(balloon);
  }
}

// COUNTDOWN
function startCountdown() {
  let count = 10;
  const number = document.getElementById("countNumber");
  number.innerText = count;

  const timer = setInterval(() => {
    count--;
    number.innerText = count;

    if (count <= 0) {
      clearInterval(timer);
      showScreen("cakeScreen");
    }
  }, 1000);
}

// CAKE CUTTING
function cutCake() {
  const knife = document.getElementById("knife");
  const cake = document.querySelector(".cake");
  const cutButton = document.getElementById("cutButton");

  cutButton.disabled = true;
  cutButton.innerText = "Cutting... ❤️";

  knife.classList.add("cut");
  cake.classList.add("cake-cut");

  document.getElementById("cakeText").innerText =
    "Yayyy! Cake Cut Ho Gaya! 🎂❤️";

  setTimeout(() => {
    cutButton.classList.add("hidden");
    document.getElementById("cakeNextButton").classList.remove("hidden");
  }, 1400);
}

// BIRTHDAY SCREEN
function showBirthday() {
  showScreen("birthdayPopup");
  createHearts();
}

// FLOATING HEARTS
function createHearts() {
  const heartEmojis = ["❤️", "💕", "💖", "💗", "💘", "💞"];

  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText =
      heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 25) + "px";
    heart.style.animationDelay = Math.random() * 3 + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
  }
}

// QUIZ QUESTIONS
const questions = [
  {
    question: "Who is the cutest person in the world? 😍",
    answers: ["My Cutie Jaan ❤️", "Tom and Jerry 😂", "Nobody 😜"],
    correct: 0,
    message: "Obviously meri jaan! 🥰"
  },
  {
    question: "Who loves more? 💕",
    answers: ["You ❤️", "Me ❤️", "Both equally 🥹"],
    correct: 2,
    message: "Yes! Dono ek dusre se bohot pyaar karte hain! 💗"
  },
  {
    question: "If I become a monkey, what will you do? 🐒",
    answers: ["Keep me 😂", "Run away 🏃", "Give me banana 🍌"],
    correct: 0,
    message: "Hahaha! Monkey bhi tumhara hi rahega! 😂"
  },
  {
    question: "What is my favourite place? 🥺",
    answers: ["Your heart ❤️", "The moon 🌙", "The kitchen 🍕"],
    correct: 0,
    message: "Awww! My favourite place is your heart too! 💖"
  },
  {
    question: "Will you stay with me forever? 💍",
    answers: ["YESSS! ❤️", "Of course! 😘", "Forever and always! 💞"],
    correct: 2,
    message: "I LOVE YOU SO MUCH MY CUTIE JAAN! 🥹❤️"
  }
];

let currentQuestion = 0;

function showQuiz() {
  currentQuestion = 0;
  showScreen("quizScreen");
  loadQuestion();
}

function loadQuestion() {
  const q = questions[currentQuestion];

  document.getElementById("questionNumber").innerText =
    "Question " + (currentQuestion + 1) + " of " + questions.length;

  document.getElementById("questionText").innerText = q.question;
  document.getElementById("quizMessage").innerText = "";
  document.getElementById("nextButton").classList.add("hidden");

  const answerBox = document.getElementById("answerButtons");
  answerBox.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.innerText = answer;

    button.onclick = () => checkAnswer(index);

    answerBox.appendChild(button);
  });
}

function checkAnswer(selectedIndex) {
  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll("#answerButtons button");

  buttons.forEach(button => button.disabled = true);

  if (selectedIndex === q.correct) {
    document.getElementById("quizMessage").innerText =
      "Correct! " + q.message;
  } else {
    document.getElementById("quizMessage").innerText =
      "Wrong answer! But I still love you 😂❤️ " + q.message;
  }

  document.getElementById("nextButton").classList.remove("hidden");

  if (currentQuestion === questions.length - 1) {
    document.getElementById("nextButton").innerText =
      "Final Surprise ❤️";
  } else {
    document.getElementById("nextButton").innerText = "Next ➜";
  }
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    createHearts();
    setTimeout(() => {
      openLoveScreen();
    }, 1500);
  }
}

// TEDDY LOVE QUESTION
function openLoveScreen() {
  showScreen("loveScreen");
}

// NO BUTTON RUNS AWAY
let noAttempts = 0;

function moveNoButton() {
  const button = document.getElementById("noButton");

  noAttempts++;

  button.style.position = "fixed";

  const maxX = Math.max(10, window.innerWidth - button.offsetWidth - 10);
  const maxY = Math.max(10, window.innerHeight - button.offsetHeight - 10);

  button.style.left = (10 + Math.random() * (maxX - 10)) + "px";
  button.style.top = (10 + Math.random() * (maxY - 10)) + "px";

  const messages = [
    "Hehehe! Pakad ke dikhao! 😂",
    "NO button tumse door bhaag raha hai! 🏃",
    "Galat option hai Bbu! ❤️",
    "Mujhe pata hai tum pyaar karti ho! 😘",
    "Ab YES hi dabana padega! 😂💖"
  ];

  document.getElementById("loveMessage").innerText =
    messages[(noAttempts - 1) % messages.length];
}

// YES BUTTON
function loveYes() {
  createHearts();
  showScreen("finalLoveScreen");
}
