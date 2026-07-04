const musicAudio = document.getElementById('musicAudio');
const musicToggle = document.getElementById('musicToggle');

musicToggle.addEventListener('click', () => {
  if (musicAudio.paused) {
    musicAudio.play().catch(() => {});
    musicToggle.textContent = '❚❚';
    musicToggle.setAttribute('aria-pressed', 'true');
  } else {
    musicAudio.pause();
    musicToggle.textContent = '▶';
    musicToggle.setAttribute('aria-pressed', 'false');
  }
});

musicAudio.addEventListener('ended', () => {
  musicToggle.textContent = '▶';
  musicToggle.setAttribute('aria-pressed', 'false');
});
