'use strict';
/* =====================================================
   GrowLocal — quiz.js
   Full interactive plant-finder quiz
   ===================================================== */

const QUESTIONS = [
  {
    text: "How much sunlight does your space get?",
    options: [
      { emoji: "☀️", label: "Full sun (6+ hrs)" },
      { emoji: "⛅", label: "Partial sun (3–6 hrs)" },
      { emoji: "🌥️", label: "Mostly shade" },
      { emoji: "💡", label: "Mainly indoor light" }
    ]
  },
  {
    text: "How often can you remember to water plants?",
    options: [
      { emoji: "🚿", label: "Every day!" },
      { emoji: "💦", label: "Every 2–3 days" },
      { emoji: "🌵", label: "Once a week or so" },
      { emoji: "📱", label: "I'll set a reminder" }
    ]
  },
  {
    text: "Where will you be growing?",
    options: [
      { emoji: "🌳", label: "Outdoor garden/yard" },
      { emoji: "🏙️", label: "Balcony or rooftop" },
      { emoji: "🪟", label: "Windowsill indoors" },
      { emoji: "🛁", label: "Any small container" }
    ]
  },
  {
    text: "What's your main goal?",
    options: [
      { emoji: "🍽️", label: "Eat what I grow!" },
      { emoji: "🌸", label: "Make my space beautiful" },
      { emoji: "🌍", label: "Help the environment" },
      { emoji: "😌", label: "Reduce stress & relax" }
    ]
  },
  {
    text: "How much time per week do you have for gardening?",
    options: [
      { emoji: "⚡", label: "10 mins — super busy" },
      { emoji: "🕐", label: "30 mins — casual" },
      { emoji: "🕑", label: "1 hour — I enjoy it" },
      { emoji: "🌟", label: "As much as it takes!" }
    ]
  }
];

const PLANT_RESULTS = [
  {
    emoji: "🌿", name: "Holy Basil",
    desc: "You're a practical everyday grower! Basil is fast, fragrant, and perfect for indoor pots. Harvest leaves regularly and it'll keep producing for months.",
    diff: "Easy", days: "30–45 days", space: "Pot/Windowsill",
    tip: "Place in a south-facing window and pinch the top leaves to encourage bushy growth!"
  },
  {
    emoji: "🌶️", name: "Chili Pepper",
    desc: "You're bold and patient! Chilis love heat, produce huge yields, and once you get your first harvest, you'll be hooked. Great for balconies.",
    diff: "Easy", days: "60–90 days", space: "Medium Pot/Balcony",
    tip: "Water deeply but let soil dry slightly between waterings — chilis hate soggy roots!"
  },
  {
    emoji: "🥬", name: "Morning Glory",
    desc: "You want fast results and you'll get them! Morning glory goes from seed to harvest in just 3 weeks and is incredibly beginner-friendly.",
    diff: "Easy", days: "21–30 days", space: "Any Container",
    tip: "Harvest outer leaves regularly — the more you pick, the more it grows!"
  },
  {
    emoji: "🍃", name: "Lemongrass",
    desc: "You're in it for the long game! Lemongrass is low-maintenance, regrows after each harvest, and smells absolutely amazing in your space.",
    diff: "Easy", days: "90–120 days", space: "Large Pot/Garden",
    tip: "Plant from stalks bought at any market — just stick them in soil and water!"
  },
  {
    emoji: "🪴", name: "Aloe Vera",
    desc: "You need low-maintenance beauty that practically takes care of itself! Aloe is nearly indestructible, purifies air, and has amazing skin benefits.",
    diff: "Very Easy", days: "Ongoing", space: "Small Pot",
    tip: "Water only when the soil is completely dry — once a week max. Less is more!"
  }
];

let currentQuestion = 0;
let answers = [];
let selectedOption = null;

document.addEventListener('DOMContentLoaded', () => {
  const startBtn   = document.getElementById('quizStartBtn');
  const nextBtn    = document.getElementById('quizNextBtn');
  const backBtn    = document.getElementById('quizBackBtn');
  const restartBtn = document.getElementById('quizRestartBtn');

  if (!startBtn) return; // Not on quiz page

  startBtn.addEventListener('click', startQuiz);
  nextBtn.addEventListener('click',  handleNext);
  backBtn.addEventListener('click',  handleBack);
  restartBtn.addEventListener('click', restartQuiz);
});

function showScreen(id) {
  document.querySelectorAll('.quiz-screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById(id);
  if (screen) {
    screen.classList.add('active');
    screen.style.animation = 'none';
    void screen.offsetWidth;
    screen.style.animation = 'fadeUp 0.4s ease both';
  }
}

function startQuiz() {
  currentQuestion = 0;
  answers = [];
  selectedOption = null;
  showScreen('quizQuestionScreen');
  renderQuestion();
}

function renderQuestion() {
  selectedOption = null;
  const q = QUESTIONS[currentQuestion];

  const textEl     = document.getElementById('quizQuestionText');
  const optionsEl  = document.getElementById('quizOptionsGrid');
  const stepEl     = document.getElementById('quizStepLabel');
  const progressEl = document.getElementById('quizProgressFill');
  const backBtn    = document.getElementById('quizBackBtn');
  const nextBtn    = document.getElementById('quizNextBtn');

  if (!textEl) return;

  // Update text
  textEl.textContent = q.text;
  stepEl.textContent = `Question ${currentQuestion + 1} of ${QUESTIONS.length}`;

  // Progress
  const progress = (currentQuestion / QUESTIONS.length) * 100;
  progressEl.style.width = progress + '%';
  progressEl.parentElement.setAttribute('aria-valuenow', progress);

  // Back button
  backBtn.style.display = currentQuestion > 0 ? 'inline-flex' : 'none';

  // Next label
  nextBtn.textContent = currentQuestion === QUESTIONS.length - 1 ? 'See My Plant! 🌱' : 'Next →';

  // Render options
  optionsEl.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.id = `quiz-opt-${idx}`;
    btn.setAttribute('aria-label', opt.label);
    btn.innerHTML = `<span class="quiz-option-emoji" aria-hidden="true">${opt.emoji}</span>${opt.label}`;

    // Pre-select if already answered
    if (answers[currentQuestion] === idx) {
      btn.classList.add('selected');
      selectedOption = idx;
    }

    btn.addEventListener('click', () => {
      optionsEl.querySelectorAll('.quiz-option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedOption = idx;
    });
    optionsEl.appendChild(btn);
  });
}

function handleNext() {
  if (selectedOption === null) {
    window.showToast?.('🌿 Pick an option first!');
    return;
  }
  answers[currentQuestion] = selectedOption;

  if (currentQuestion < QUESTIONS.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

function handleBack() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

function showResult() {
  // Pick plant based on answers (simple scoring)
  const sumAnswers = answers.reduce((a, b) => a + b, 0);
  const plantIdx   = sumAnswers % PLANT_RESULTS.length;
  const plant      = PLANT_RESULTS[plantIdx];

  // Fill result
  document.getElementById('resultEmoji').textContent    = plant.emoji;
  document.getElementById('resultPlantName').textContent = plant.name;
  document.getElementById('resultPlantDesc').textContent = plant.desc;
  document.getElementById('resultDiff').textContent     = plant.diff;
  document.getElementById('resultDays').textContent     = plant.days;
  document.getElementById('resultSpace').textContent    = plant.space;
  document.getElementById('resultTipText').textContent  = plant.tip;

  // Progress bar full
  document.getElementById('quizProgressFill').style.width = '100%';

  showScreen('quizResultScreen');
}

function restartQuiz() {
  currentQuestion = 0;
  answers = [];
  selectedOption = null;
  showScreen('quizIntro');
}
