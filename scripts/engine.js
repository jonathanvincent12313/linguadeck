const STORAGE_KEY = 'linguadeck_progress_v1';

const LANG_CATALOG = [
  { key: 'english', name: 'Bahasa Inggris', badge: 'EN', href: 'english.html' },
  { key: 'japanese', name: 'Bahasa Jepang', badge: 'JP', href: 'japanese.html' },
  { key: 'korean', name: 'Bahasa Korea', badge: 'KR', href: 'korean.html' }
];

const LANG_META = Object.fromEntries(
  LANG_CATALOG.map(({ key, name, badge }) => [key, { name, badge }])
);

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      streak: Number(raw.streak) || 0,
      lastActive: raw.lastActive || null,
      mastered: raw.mastered || {}
    };
  } catch {
    return { streak: 0, lastActive: null, mastered: {} };
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function touchStreak(progress) {
  const today = getTodayKey();
  if (progress.lastActive === today) return progress;

  if (progress.lastActive) {
    const prev = new Date(progress.lastActive);
    const curr = new Date(today);
    const diffDays = Math.round((curr - prev) / 86400000);
    progress.streak = diffDays === 1 ? progress.streak + 1 : 1;
  } else {
    progress.streak = 1;
  }
  progress.lastActive = today;
  saveProgress(progress);
  return progress;
}

function getMasteredIds(progress, langKey) {
  return progress.mastered[langKey] || [];
}

function markMastered(progress, langKey, itemId) {
  if (!progress.mastered[langKey]) progress.mastered[langKey] = [];
  if (!progress.mastered[langKey].includes(itemId)) {
    progress.mastered[langKey].push(itemId);
    saveProgress(progress);
  }
}

function getTotalItemsCount(data) {
  return (data.flashcards?.length || 0)
    + (data.fillBlank?.length || 0)
    + (data.sentenceBuilder?.length || 0);
}

function initLanguagePage(langKey, data = LESSONS[langKey]) {
  if (!data) {
    console.warn(`[LinguaDeck] Data pelajaran '${langKey}' tidak ditemukan.`);
    return;
  }
  let progress = loadProgress();
  const meta = LANG_META[langKey] || { name: data.name || langKey, badge: 'ID' };

  const state = {
    mode: null,
    queue: [],
    index: 0,
    correctCount: 0,
    wrongItems: [],
    selectedChips: [],
    answered: false
  };

  function showScreen(id) {
    ['screen-hub', 'screen-practice', 'screen-summary'].forEach((sec) => {
      document.getElementById(sec).classList.toggle('hidden', sec !== id);
    });
  }

  function renderStats() {
    document.getElementById('streak-count').textContent = progress.streak;
    const masteredIds = getMasteredIds(progress, langKey);
    const total = getTotalItemsCount(data);
    const mastered = Math.min(masteredIds.length, total);
    document.getElementById('hub-stats').textContent = `Progres: ${mastered}/${total} item dikuasai`;

    document.querySelectorAll('.mode-card').forEach((card) => {
      const mode = card.dataset.mode;
      const items = data[mode] || [];
      const done = items.filter((it) => masteredIds.includes(it.id)).length;
      let counter = card.querySelector(`[data-mode-progress="${mode}"]`);
      if (!counter) {
        counter = document.createElement('span');
        counter.className = 'mode-count';
        counter.setAttribute('data-mode-progress', mode);
        card.querySelector('.mode-go')?.appendChild(counter);
      }
      counter.textContent = `${done}/${items.length} dikuasai`;
    });
  }

  function setFeedback(type, text) {
    const el = document.getElementById('feedback');
    el.className = 'feedback ' + (type === 'ok' ? 'feedback--ok' : 'feedback--err');
    el.textContent = text;
  }

  function clearFeedback() {
    const el = document.getElementById('feedback');
    el.className = 'feedback hidden';
    el.textContent = '';
  }

  function startMode(mode, customQueue = null) {
    state.mode = mode;
    state.queue = customQueue ? [...customQueue] : [...data[mode]];
    state.index = 0;
    state.correctCount = 0;
    state.wrongItems = [];
    state.selectedChips = [];
    state.answered = false;
    progress = touchStreak(progress);
    renderStats();
    clearFeedback();
    showScreen('screen-practice');
    renderQuestion();
  }

  function nextQuestion() {
    state.index += 1;
    state.selectedChips = [];
    state.answered = false;
    clearFeedback();

    if (state.index >= state.queue.length) {
      renderSummary();
      showScreen('screen-summary');
      return;
    }
    renderQuestion();
  }

  function renderQuestion() {
    const item = state.queue[state.index];
    const total = state.queue.length;
    document.getElementById('q-current').textContent = state.index + 1;
    document.getElementById('q-total').textContent = total;
    document.getElementById('progress-bar').style.width = `${(state.index / total) * 100}%`;

    const stage = document.getElementById('stage');
    stage.innerHTML = '';

    if (state.mode === 'flashcards') renderFlashcard(stage, item);
    if (state.mode === 'fillBlank') renderFillBlank(stage, item);
    if (state.mode === 'sentenceBuilder') renderSentenceBuilder(stage, item);
  }

  function renderFlashcard(stage, item) {
    stage.innerHTML = `
      <div class="flash-wrap">
        <div class="flip-card" id="flashcard-wrap">
          <div class="flip-inner" id="flip-inner">
            <div class="flip-face">
              <p class="card-eyebrow">${item.topic || 'Kosakata'} · klik kartu atau tekan <kbd>Spasi</kbd></p>
              <p class="flash-word">${item.word}</p>
              <p class="flash-reading">${item.reading}</p>
            </div>
            <div class="flip-face flip-back">
              <p class="card-eyebrow">${item.topic || 'Kosakata'} · arti &amp; contoh</p>
              <p class="flash-meaning">${item.meaning}</p>
              <p class="flash-example">“${item.example}”</p>
            </div>
          </div>
        </div>
        <div class="flash-actions">
          <button id="btn-forgot" class="btn btn-outline">Masih lupa</button>
          <button id="btn-known" class="btn btn-primary">Sudah hafal</button>
        </div>
      </div>
    `;

    document.getElementById('flashcard-wrap').addEventListener('click', () => {
      document.getElementById('flip-inner').classList.toggle('is-flipped');
    });
    document.getElementById('btn-forgot').addEventListener('click', () => {
      state.wrongItems.push({ label: item.word, raw: item });
      nextQuestion();
    });
    document.getElementById('btn-known').addEventListener('click', () => {
      state.correctCount += 1;
      markMastered(progress, langKey, item.id);
      renderStats();
      nextQuestion();
    });
  }

  function renderFillBlank(stage, item) {
    stage.innerHTML = `
      <div class="work-card" id="fb-card">
        <div>
          <p class="card-eyebrow">${item.topic ? `${item.topic} · ` : ''}isi kata kosong</p>
          <p class="prompt-line">${item.sentence}</p>
        </div>
        <div class="fb-options" id="fb-options"></div>
        <div class="card-actions">
          <button id="btn-fb-next" class="btn btn-primary hidden">Lanjut →</button>
        </div>
      </div>
    `;

    const optsEl = document.getElementById('fb-options');
    const cardEl = document.getElementById('fb-card');
    const optionButtons = [];

    item.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (state.answered) return;
        state.answered = true;
        if (opt === item.answer) {
          state.correctCount += 1;
          markMastered(progress, langKey, item.id);
          renderStats();
          btn.classList.add('is-correct');
          setFeedback('ok', `Tepat! ${item.note}`);
        } else {
          state.wrongItems.push({ label: `${item.sentence} → ${item.answer}`, raw: item });
          btn.classList.add('is-wrong');
          optionButtons.forEach((other) => {
            if (other.textContent === item.answer) other.classList.add('is-correct');
          });
          cardEl.classList.remove('shake');
          void cardEl.offsetWidth;
          cardEl.classList.add('shake');
          setFeedback('err', `Kurang tepat. Jawaban benar: "${item.answer}". ${item.note}`);
        }
        document.getElementById('btn-fb-next').classList.remove('hidden');
      });
      optionButtons.push(btn);
      optsEl.appendChild(btn);
    });

    document.getElementById('btn-fb-next').addEventListener('click', nextQuestion);
  }

  function renderSentenceBuilder(stage, item) {
    const bank = item.words.map((word, idx) => ({ id: idx, word }));
    state.selectedChips = [];

    stage.innerHTML = `
      <div class="work-card" id="sb-card">
        <div>
          <p class="card-eyebrow">${item.topic ? `${item.topic} · ` : ''}rangkai kalimat</p>
          <p class="sb-prompt">${item.prompt}</p>
        </div>
        <div id="sb-answer" class="sb-answer" aria-label="Susunan jawaban"></div>
        <div id="sb-bank" class="sb-bank"></div>
        <div class="card-actions">
          <button id="btn-sb-check" class="btn btn-primary">Cek jawaban</button>
          <button id="btn-sb-clear" class="btn btn-outline">Reset</button>
          <button id="btn-sb-next" class="btn btn-primary hidden">Lanjut →</button>
        </div>
      </div>
    `;

    const ansEl = document.getElementById('sb-answer');
    const bankEl = document.getElementById('sb-bank');
    const cardEl = document.getElementById('sb-card');

    function drawChips() {
      ansEl.innerHTML = '';
      bankEl.innerHTML = '';
      state.selectedChips.forEach((chip, pos) => {
        const btn = document.createElement('button');
        btn.className = 'chip chip--placed';
        btn.textContent = chip.word;
        btn.addEventListener('click', () => {
          if (state.answered) return;
          state.selectedChips.splice(pos, 1);
          drawChips();
        });
        ansEl.appendChild(btn);
      });
      bank.forEach((chip) => {
        if (state.selectedChips.some((c) => c.id === chip.id)) return;
        const btn = document.createElement('button');
        btn.className = 'chip';
        btn.textContent = chip.word;
        btn.addEventListener('click', () => {
          if (state.answered) return;
          state.selectedChips.push(chip);
          drawChips();
        });
        bankEl.appendChild(btn);
      });
    }

    drawChips();

    document.getElementById('btn-sb-clear').addEventListener('click', () => {
      if (!state.answered) { state.selectedChips = []; drawChips(); }
    });
    document.getElementById('btn-sb-check').addEventListener('click', () => {
      if (state.answered) return;
      state.answered = true;
      const built = state.selectedChips.map((c) => c.word).join(' ');
      if (built === item.answer) {
        state.correctCount += 1;
        markMastered(progress, langKey, item.id);
        renderStats();
        setFeedback('ok', `Mantap! Susunan kalimat tepat: "${item.answer}".`);
      } else {
        state.wrongItems.push({ label: `${item.prompt} → ${item.answer}`, raw: item });
        cardEl.classList.remove('shake');
        void cardEl.offsetWidth;
        cardEl.classList.add('shake');
        setFeedback('err', `Belum tepat. Susunan yang benar: "${item.answer}".`);
      }
      document.getElementById('btn-sb-check').classList.add('hidden');
      document.getElementById('btn-sb-clear').classList.add('hidden');
      document.getElementById('btn-sb-next').classList.remove('hidden');
    });
    document.getElementById('btn-sb-next').addEventListener('click', nextQuestion);
  }

  function renderSummary() {
    document.getElementById('progress-bar').style.width = '100%';
    document.getElementById('summary-score').textContent =
      `Skor sesi: ${state.correctCount} dari ${state.queue.length} item berhasil.`;

    const wrap = document.getElementById('wrong-list-wrap');
    const list = document.getElementById('wrong-list');
    const retryBtn = document.getElementById('btn-retry-wrong');
    list.innerHTML = '';

    if (state.wrongItems.length > 0) {
      wrap.classList.remove('hidden');
      retryBtn.classList.remove('hidden');
      state.wrongItems.forEach((w) => {
        const li = document.createElement('li');
        li.textContent = w.label;
        list.appendChild(li);
      });
    } else {
      wrap.classList.add('hidden');
      retryBtn.classList.add('hidden');
    }
  }

  document.getElementById('lang-badge').textContent = meta.badge;
  document.getElementById('hub-title').textContent = meta.name;
  document.querySelectorAll('.mode-card').forEach((btn) => {
    btn.addEventListener('click', () => startMode(btn.dataset.mode));
  });
  document.getElementById('btn-back-hub').addEventListener('click', () => { clearFeedback(); showScreen('screen-hub'); });
  document.getElementById('btn-restart-mode').addEventListener('click', () => startMode(state.mode));
  document.getElementById('btn-retry-wrong').addEventListener('click', () => startMode(state.mode, state.wrongItems.map((w) => w.raw)));
  document.getElementById('btn-summary-hub').addEventListener('click', () => showScreen('screen-hub'));

  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || state.mode !== 'flashcards') return;
    if (document.getElementById('screen-practice').classList.contains('hidden')) return;
    const target = e.target;
    if (target instanceof HTMLElement && (target.tagName === 'BUTTON' || target.tagName === 'A')) return;
    e.preventDefault();
    document.getElementById('flip-inner')?.classList.toggle('is-flipped');
  });

  renderStats();
  showScreen('screen-hub');
}
