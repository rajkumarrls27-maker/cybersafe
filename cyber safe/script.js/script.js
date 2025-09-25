// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('show');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Home: quick self-check
const quiz = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
if (quiz && quizResult) {
  quiz.addEventListener('submit', (e) => {
    e.preventDefault();
    const answers = Array.from(quiz.querySelectorAll('select')).map(s => s.value);
    if (answers.includes('')) { quizResult.textContent = 'Please answer all questions.'; return; }
    const score = answers.filter(v => v === 'Yes').length;
    const messages = [
      'Let’s improve your cyber hygiene!',
      'Good start—enable more protections.',
      'Nice! Add one more layer like MFA everywhere.',
      'Excellent cyber safety! Keep it up.'
    ];
    quizResult.textContent = Score ${score}/3 — ${messages[score]};
  });
}

// Tips: simple passphrase strength hint
const pwInput = document.getElementById('pwInput');
const pwMeter = document.getElementById('pwMeter');
const pwHint = document.getElementById('pwHint');
function estimateStrength(text) {
  // Naive estimator: length + word count + unique chars
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const uniq = new Set(text.replace(/\s+/g,'').split('')).size;
  const len = text.length;
  let points = 0;
  if (len >= 12) points++;
  if (len >= 16) points++;
  if (words >= 3) points++;
  if (words >= 4) points++;
  if (uniq >= 8) points++;
  return Math.min(points, 5); // 0..5
}
if (pwInput && pwMeter && pwHint) {
  pwInput.addEventListener('input', () => {
    const s = estimateStrength(pwInput.value);
    const pct = [0, 20, 40, 60, 80, 100][s];
    pwMeter.style.width = pct + '%';
    const labels = ['—','Weak','OK','Good','Strong','Great'];
    pwHint.textContent = Strength: ${labels[s]};
  });
}