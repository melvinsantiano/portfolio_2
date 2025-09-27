const toggle = document.getElementById('modeToggle');
const body = document.body;

function setMode(mode) {
  body.className = mode;
  localStorage.setItem('theme', mode);
  toggle.textContent = mode === 'dark' ? '☀️' : '🌙';
}

toggle.addEventListener('click', () => {
  const newMode = body.className === 'dark' ? 'light' : 'dark';
  setMode(newMode);
});

window.onload = () => {
  const saved = localStorage.getItem('theme') || 'dark';
  setMode(saved);
};
