const questions = [
  {
    question: 'Which language runs in the browser?',
    answers: ['Python', 'JavaScript', 'C++', 'Java'],
    correct: 'JavaScript'
  },
  {
    question: 'Which HTML tag is used for the largest heading?',
    answers: ['h6', 'heading', 'h1', 'head'],
    correct: 'h1'
  },
  {
    question: 'Which company created React?',
    answers: ['Google', 'Meta', 'Microsoft', 'Apple'],
    correct: 'Meta'
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('nextBtn');
const resultEl = document.getElementById('result');

function loadQuestion() {
  const current = questions[currentIndex];
  questionEl.textContent = current.question;
  answersEl.innerHTML = '';
  resultEl.textContent = '';

  current.answers.forEach((answer) => {
    const button = document.createElement('button');
    button.textContent = answer;
    button.addEventListener('click', () => selectAnswer(answer));
    answersEl.appendChild(button);
  });
}

function selectAnswer(answer) {
  const current = questions[currentIndex];
  if (answer === current.correct) {
    score++;
    resultEl.textContent = 'Correct!';
  } else {
    resultEl.textContent = `Wrong! Correct answer: ${current.correct}`;
  }
}

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    questionEl.textContent = 'Quiz completed!';
    answersEl.innerHTML = '';
    nextBtn.style.display = 'none';
    resultEl.textContent = `Your score: ${score}/${questions.length}`;
  }
});

loadQuestion();
