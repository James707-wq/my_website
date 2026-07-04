const confettiContainer = document.getElementById('confettiContainer');

function createConfetti() {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 80; i += 1) {
    const confetti = document.createElement('span');
    confetti.className = 'confetti-piece';
    const size = Math.random() * 10 + 6;
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size * 0.35}px`;
    confetti.style.background = ['#f4c3d0', '#f7d8e6', '#f5c8d5', '#efb4c3'][Math.floor(Math.random() * 4)];
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.animationDuration = `${Math.random() * 2 + 2.2}s`;
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    fragment.appendChild(confetti);
  }
  confettiContainer.appendChild(fragment);
  setTimeout(() => {
    confettiContainer.innerHTML = '';
  }, 3600);
}

window.createConfetti = createConfetti;
