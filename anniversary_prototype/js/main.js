const exploreBtn = document.getElementById('exploreBtn');
const heroSection = document.getElementById('timeline');
const reasonGrid = document.getElementById('reasonsGrid');
const loveLetterEl = document.getElementById('loveLetter');
const quizQuestionEl = document.getElementById('quizQuestion');
const quizOptionsEl = document.getElementById('quizOptions');
const quizNextBtn = document.getElementById('quizNext');
const quizScoreEl = document.getElementById('quizScore');
const guestbookForm = document.getElementById('guestbookForm');
const guestName = document.getElementById('guestName');
const guestMessage = document.getElementById('guestMessage');
const guestbookEntries = document.getElementById('guestbookEntries');
const surpriseBtn = document.getElementById('surpriseBtn');
const themeToggle = document.getElementById('themeToggle');
const loveCounter = document.getElementById('loveCounter');
const floatingNotesContainer = document.querySelector('.floating-notes');
const pageShell = document.getElementById('pageShell');

const reasons = [
  'Your smile brightens every day.',
  'You always believe in me.',
  'You make ordinary moments unforgettable.',
  'You\'re my safe place.',
  'You\'re my favorite person.',
  'You inspire me to be better.',
  'Your laugh is my favorite sound.',
  'You love me exactly as I am.',
  'I love the way you look at me.',
  'Your hugs feel like home.',
  'You make my heart feel full.',
  'Every day with you is a gift.',
  'You are my calm in every storm.',
  'You turn little things into magic.',
  'I love the way we dream together.',
  'Your kindness makes me proud.',
  'You give the best advice with love.',
  'Your touch makes everything better.',
  'You see the best in me.',
  'You are my favorite chapter.',
  'You make every memory sweeter.',
  'Your courage inspires me daily.',
  'You make my world brighter.',
  'I love how real we are together.',
  'Your patience warms my soul.',
  'You are my forever partner.',
  'Your passion is contagious.',
  'I love how you care for others.',
  'You make hard days easier.',
  'Your love feels endless.',
  'I love the comfort of your hand.',
  'You make me feel understood.',
  'You are the reason I believe in us.',
  'Your smile is my favorite sunrise.',
  'I love your generous heart.',
  'You make simple moments meaningful.',
  'Your presence calms my mind.',
  'You are the most beautiful part of me.',
  'I love the way you laugh at my jokes.',
  'You are my sweetest home.',
  'Your warmth is my favorite place.',
  'I love how we finish each other\'s thoughts.',
  'You are the love I never knew I needed.',
  'Your confidence makes me feel safe.',
  'I love our quiet mornings together.',
  'You are the spark in every celebration.',
  'I love how you always support my dreams.',
  'You are my greatest joy.',
  'Your love is my guiding light.',
  'I love that we grow stronger together.',
];

const quizQuestions = [
  {
    question: 'Who confessed first?',
    options: ['Brent', 'Lorraine', 'Both together', 'Not yet'],
    answer: 'Brent',
  },
  {
    question: 'What is our favorite shared meal?',
    options: ['Coffee dates', 'Beach picnic', 'Dinner under stars', 'Movie snacks'],
    answer: 'Coffee dates',
  },
  {
    question: 'Which place do we both love most?',
    options: ['Beach', 'City lights', 'Countryside', 'Mountain retreat'],
    answer: 'Beach',
  },
  {
    question: 'What memory always makes us smile?',
    options: ['First date', 'First selfie', 'Sunset together', 'Random laughs'],
    answer: 'Sunset together',
  },
  {
    question: 'What is our favorite way to spend time?',
    options: ['Traveling', 'Coffee dates', 'Netflix nights', 'Dancing at home'],
    answer: 'Coffee dates',
  },
];

const loveLetter = `One Year.\n\nOne year of growing together, figuring us out, and building something real.\n\nThank you for your patience on my bad days, \n\nyour joy on my good ones, and staying when it wasn't easy.\n\nYou've maded this year softer, brighter, and way less lonely. \n\nIm so proud of what we are now and how far weve come.\n\nI don't have big words, just big truth:\n\nI choose you. Today , and all the days after.\n\nHappy 1st Anniversary, baby\n\nLove\n\nBrent ❤️`;

const noteTexts = ['❤️ I Love You', '❤️ Forever', '❤️ My Home', '❤️ My Favorite Person', '❤️ Always'];
const easterMessage = 'Forever Starts With You ❤️';
let currentQuiz = 0;
let quizScore = 0;
let quizAnswered = false;
let keyBuffer = '';
const easterCode = 'iloveyoulorraine';

function smoothScrollToTimeline() {
  heroSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function revealCardsOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.reveal-card').forEach((card) => observer.observe(card));
}

function renderReasons() {
  reasons.forEach((reason) => {
    const card = document.createElement('div');
    card.className = 'reason-card reveal-card';
    card.innerHTML = `<p>${reason}</p>`;
    reasonGrid.appendChild(card);
  });
}

function typeLoveLetter() {
  let index = 0;
  const speed = 35;
  loveLetterEl.textContent = '';
  const interval = setInterval(() => {
    loveLetterEl.textContent += loveLetter[index] || '';
    index += 1;
    if (index > loveLetter.length) {
      clearInterval(interval);
    }
  }, speed);
}

function renderQuiz() {
  const current = quizQuestions[currentQuiz];
  quizQuestionEl.textContent = current.question;
  quizOptionsEl.innerHTML = '';
  current.options.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-button';
    button.textContent = option;
    button.addEventListener('click', () => selectQuizOption(button, current.answer));
    quizOptionsEl.appendChild(button);
  });
  quizScoreEl.textContent = `Score: ${quizScore} / ${quizQuestions.length}`;
}

function selectQuizOption(button, answer) {
  if (quizAnswered) return;
  quizAnswered = true;
  const selected = button.textContent;
  const buttons = quizOptionsEl.querySelectorAll('button');
  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === answer) {
      btn.style.borderColor = '#c46f8a';
    }
  });
  if (selected === answer) {
    button.style.background = '#ffe0eb';
    quizScore += 1;
  } else {
    button.style.background = '#f8d7de';
  }
  quizScoreEl.textContent = `Score: ${quizScore} / ${quizQuestions.length}`;
}

function nextQuizQuestion() {
  currentQuiz += 1;
  quizAnswered = false;
  if (currentQuiz >= quizQuestions.length) {
    quizQuestionEl.textContent = 'You completed the quiz!';
    quizOptionsEl.innerHTML = `<p style="color: var(--muted);">Your final score is ${quizScore} out of ${quizQuestions.length}. Thank you for sharing the love!</p>`;
    quizNextBtn.disabled = true;
    return;
  }
  renderQuiz();
}

function loadGuestbook() {
  const stored = localStorage.getItem('anniversaryGuestbook');
  const entries = stored ? JSON.parse(stored) : [];
  renderGuestbook(entries);
  return entries;
}

function renderGuestbook(entries) {
  guestbookEntries.innerHTML = entries
    .map(
      (entry) => `
    <article class="guestbook-entry reveal-card">
      <h4>${entry.name}</h4>
      <time>${entry.date}</time>
      <p>${entry.message}</p>
    </article>`
    )
    .join('');
  document.querySelectorAll('.guestbook-entry').forEach((card) => card.classList.add('visible'));
}

function saveGuestbook(entries) {
  localStorage.setItem('anniversaryGuestbook', JSON.stringify(entries));
}

function createFloatingNote() {
  const text = noteTexts[Math.floor(Math.random() * noteTexts.length)];
  const note = document.createElement('span');
  note.textContent = text;
  note.style.left = `${Math.random() * 70 + 10}%`;
  note.style.animationDuration = `${Math.random() * 2 + 5.5}s`;
  floatingNotesContainer.appendChild(note);
  setTimeout(() => note.remove(), 7000);
}

function createFloatingHeart() {
  const heart = document.createElement('div');
  heart.className = 'surprise-heart';
  heart.style.left = `${Math.random() * 80 + 10}%`;
  pageShell.appendChild(heart);
  setTimeout(() => heart.remove(), 2800);
}

function showSurpriseMessage() {
  const overlay = document.createElement('div');
  overlay.className = 'surprise-message active';
  overlay.innerHTML = `
    <div class="surprise-message-content">
      <h3>I wanted to take a moment to celebrate all the beautiful memories we've created together. From our first meeting to this day, every moment with you has been a blessing. Here's to many more years of love, laughter, and adventure!</h3>
      <p>I love you endlessly.</p>
    </div>
  `;
  document.body.appendChild(overlay);
  setTimeout(() => {
    overlay.classList.remove('active');
    overlay.remove();
  }, 4200);
}

function updateLoveCounter() {
  const startDate = new Date('July 5, 2025 00:00:00');
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  loveCounter.innerHTML = `
    <span><strong>${days}</strong> Days Together</span>
    <span><strong>${hours}</strong> Hours Together</span>
    <span><strong>${minutes}</strong> Minutes Together</span>
    <span><strong>${seconds}</strong> Seconds Together</span>
  `;
}

function setTheme(theme) {
  document.body.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('anniversaryTheme', theme);
}

function restoreTheme() {
  const saved = localStorage.getItem('anniversaryTheme') || 'light';
  setTheme(saved);
}

function createEasterOverlay() {
  const overlay = document.createElement('div');
  overlay.className = 'easter-overlay active';
  overlay.innerHTML = `
    <div class="easter-content">
      <h2>${easterMessage}</h2>
      <p>Every letter typed is a promise that forever starts with you.</p>
    </div>
  `;
  document.body.appendChild(overlay);
  setTimeout(() => {
    overlay.classList.remove('active');
    overlay.remove();
  }, 5000);
}

function handleKeyboardEaster(event) {
  keyBuffer += event.key.toLowerCase();
  if (keyBuffer.length > easterCode.length) {
    keyBuffer = keyBuffer.slice(-easterCode.length);
  }
  if (keyBuffer === easterCode) {
    createEasterOverlay();
    keyBuffer = '';
  }
}

function setupEventListeners() {
  exploreBtn.addEventListener('click', smoothScrollToTimeline);

  quizNextBtn.addEventListener('click', nextQuizQuestion);

  guestbookForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = guestName.value.trim();
    const message = guestMessage.value.trim();
    if (!name || !message) return;
    const entries = loadGuestbook();
    const date = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    entries.unshift({ name, message, date });
    saveGuestbook(entries);
    renderGuestbook(entries);
    guestName.value = '';
    guestMessage.value = '';
  });

  surpriseBtn.addEventListener('click', () => {
    for (let i = 0; i < 6; i += 1) {
      createFloatingHeart();
    }
    createConfetti();
    showSurpriseMessage();
  });

  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  document.addEventListener('keydown', handleKeyboardEaster);
}

function init() {
  renderReasons();
  typeLoveLetter();
  renderQuiz();
  loadGuestbook();
  revealCardsOnScroll();
  setupEventListeners();
  restoreTheme();
  updateLoveCounter();
  setInterval(updateLoveCounter, 1000);
  setInterval(createFloatingNote, 3000);
}

window.addEventListener('DOMContentLoaded', init);
