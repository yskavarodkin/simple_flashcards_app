let words = [];
let currentIndex = 0;
let known = 0;
let unknown = 0;
let reverseMode = false;

const card = document.getElementById('card');
const frontWord = document.getElementById('frontWord');
const backWord = document.getElementById('backWord');
const counter = document.getElementById('counter');
const score = document.getElementById('score');
const results = document.getElementById('results');
const resultsText = document.getElementById('resultsText');

const STORAGE_KEY = 'flashcards_words';

async function loadWords() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    words = JSON.parse(saved);
  } else {
    try {
      const res = await fetch('words.json');
      words = await res.json();
      saveWords();
    } catch (e) {
      frontWord.textContent = 'Ошибка загрузки';
      console.error('Не удалось загрузить words.json:', e);
      return;
    }
  }
  showCard();
}

function saveWords() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}

function showCard() {
  if (words.length === 0) return;
  // Отключаем анимацию, сбрасываем переворот, потом включаем обратно
  card.style.transition = 'none';
  card.classList.remove('flipped');
  // Принудительный reflow чтобы браузер применил изменения без анимации
  void card.offsetHeight;
  card.style.transition = '';
  const w = words[currentIndex];
  if (reverseMode) {
    frontWord.textContent = w.ru;
    backWord.textContent = w.pl;
    card.querySelector('.card-front .card-label').textContent = 'Русский';
    card.querySelector('.card-back .card-label').textContent = 'Польский';
  } else {
    frontWord.textContent = w.pl;
    backWord.textContent = w.ru;
    card.querySelector('.card-front .card-label').textContent = 'Польский';
    card.querySelector('.card-back .card-label').textContent = 'Русский';
  }
  counter.textContent = `${currentIndex + 1} / ${words.length}`;
}

function flipCard() {
  card.classList.toggle('flipped');
}

function markWord(isKnown) {
  if (isKnown) known++;
  else unknown++;
  score.textContent = `✅ ${known}  ❌ ${unknown}`;

  if (currentIndex < words.length - 1) {
    currentIndex++;
    showCard();
  } else {
    showResults();
  }
}

function nextCard() {
  if (currentIndex < words.length - 1) {
    currentIndex++;
    showCard();
  }
}

function prevCard() {
  if (currentIndex > 0) {
    currentIndex--;
    showCard();
  }
}

function shuffleCards() {
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  currentIndex = 0;
  known = 0;
  unknown = 0;
  score.textContent = `✅ 0  ❌ 0`;
  showCard();
}

function toggleMode() {
  reverseMode = document.getElementById('modeToggle').checked;
  showCard();
}

function showResults() {
  const total = known + unknown;
  const pct = total > 0 ? Math.round((known / total) * 100) : 0;
  resultsText.textContent = `Вы знаете ${known} из ${total} слов (${pct}%)`;
  results.classList.remove('hidden');
}

function restart() {
  currentIndex = 0;
  known = 0;
  unknown = 0;
  score.textContent = `✅ 0  ❌ 0`;
  results.classList.add('hidden');
  showCard();
}

document.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Enter') flipCard();
  if (e.key === 'ArrowRight') markWord(true);
  if (e.key === 'ArrowLeft') markWord(false);
});

loadWords();

// --- Управление словами ---

function togglePanel() {
  const panel = document.getElementById('wordPanel');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) renderWordList();
}

function addWord() {
  const plInput = document.getElementById('inputPl');
  const ruInput = document.getElementById('inputRu');
  const pl = plInput.value.trim();
  const ru = ruInput.value.trim();
  if (!pl || !ru) return;
  words.push({ pl, ru });
  saveWords();
  plInput.value = '';
  ruInput.value = '';
  plInput.focus();
  counter.textContent = `${currentIndex + 1} / ${words.length}`;
  renderWordList();
}

function removeWord(index) {
  words.splice(index, 1);
  saveWords();
  if (words.length === 0) {
    frontWord.textContent = 'Нет слов';
    backWord.textContent = '';
    counter.textContent = '0 / 0';
  } else {
    if (currentIndex >= words.length) currentIndex = words.length - 1;
    showCard();
  }
  renderWordList();
}

async function resetWords() {
  try {
    const res = await fetch('words.json');
    words = await res.json();
    saveWords();
    currentIndex = 0;
    known = 0;
    unknown = 0;
    score.textContent = `✅ 0  ❌ 0`;
    showCard();
    renderWordList();
  } catch (e) {
    console.error('Не удалось сбросить слова:', e);
  }
}

function renderWordList() {
  const list = document.getElementById('wordList');
  const search = (document.getElementById('searchInput').value || '').toLowerCase();
  list.innerHTML = '';
  words.forEach((w, i) => {
    if (search && !w.pl.toLowerCase().includes(search) && !w.ru.toLowerCase().includes(search)) return;
    const li = document.createElement('li');
    li.innerHTML = `<span class="word-text">${w.pl} — <span>${w.ru}</span></span>`;
    const btn = document.createElement('button');
    btn.textContent = '✕';
    btn.title = 'Удалить';
    btn.onclick = () => removeWord(i);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function exportWords() {
  const blob = new Blob([JSON.stringify(words, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'words.json';
  a.click();
  URL.revokeObjectURL(a.href);
}

function importWords(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!Array.isArray(data) || !data.every(w => w.pl && w.ru)) {
        alert('Неверный формат файла. Ожидается массив объектов с полями "pl" и "ru".');
        return;
      }
      words = data;
      saveWords();
      currentIndex = 0;
      known = 0;
      unknown = 0;
      score.textContent = `✅ 0  ❌ 0`;
      showCard();
      renderWordList();
    } catch {
      alert('Ошибка чтения файла.');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}
