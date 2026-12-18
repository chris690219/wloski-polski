/* =========================================================================
 * Ekran „Kategorie”: kafelki z kategoriami słów, nauka z obrazkami
 * („Ucz się”) i trening polegający na wpisaniu nazwy obrazka („Trenuj”).
 * ========================================================================= */

/** Obrazek słowa: emoji, cyfra albo kolorowa plama. */
function picHtml(cat, item, extra = '') {
  if (cat.kind === 'number') {
    // duże liczby po polsku ze spacjami (1 000 000) i mniejszą czcionką, żeby zmieściły się w kafelku
    const txt = /^\d+$/.test(item.pic) ? Number(item.pic).toLocaleString('pl-PL') : item.pic;
    const size = txt.length >= 7 ? 'num-xl' : txt.length >= 4 ? 'num-l' : txt.length === 3 ? 'num-m' : '';
    return `<div class="pic pic-num ${size} ${extra}" style="--uc:${cat.color}">${esc(txt)}</div>`;
  }
  if (cat.kind === 'color') return `<div class="pic pic-color ${extra}" style="--c:${item.pic}" role="img" aria-label="kolor"></div>`;
  // kilka emoji obok siebie (np. 👨👩👧) rysujemy mniejsze, żeby zmieściły się w karcie
  const n = emojiCount(item.pic);
  return `<div class="pic pic-emoji ${n > 1 ? 'multi multi-' + Math.min(n, 3) : ''} ${extra}" role="img" aria-label="obrazek">${item.pic}</div>`;
}

/** Liczba widocznych emoji (grafemów) w tekście; bez Intl.Segmenter przyjmujemy 1. */
function emojiCount(s) {
  try { return [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s)].length; } catch { return 1; }
}

/** „18 zwrotów” / „12 słów” – z poprawną polską odmianą. */
const catCount = c => c.items.length + ' ' + (c.phrases
  ? plural(c.items.length, 'zwrot', 'zwroty', 'zwrotów')
  : plural(c.items.length, 'słowo', 'słowa', 'słów'));

const catStats = id => (Storage.state.categories || {})[id] || { best: 0, plays: 0, learned: false };

/* ---------- widok kafelków ---------- */
Views.kategorie = function () {
  const tiles = CATEGORIES.map(c => {
    const st = catStats(c.id);
    const badge = st.best === 100 ? '👑' : st.plays ? `${st.best}%` : st.learned ? '📖' : '';
    return `
      <button class="cat-tile" data-cat="${c.id}" style="--uc:${c.color}">
        <span class="cat-icon">${c.icon}</span>
        <b>${esc(c.title)}</b>
        <small>${catCount(c)}</small>
        <span class="cat-bar"><i style="width:${st.best}%"></i></span>
        ${badge ? `<span class="cat-badge">${badge}</span>` : ''}
      </button>`;
  }).join('');
  return `
    <h1 class="page-title">Kategorie</h1>
    <p class="muted page-sub">Ucz się słówek z obrazkami, a potem sprawdź się w treningu.</p>
    <div class="cat-grid">${tiles}</div>`;
};
Views.kategorieBind = function (v) {
  $$('[data-cat]', v).forEach(b => b.addEventListener('click', () => openCategorySheet(b.dataset.cat)));
};

function openCategorySheet(id) {
  const c = CATEGORIES.find(x => x.id === id);
  const st = catStats(id);
  openModal(`
    <div class="cat-sheet-head" style="--uc:${c.color}"><span>${c.icon}</span><div>
      <h2>${esc(c.title)}</h2>
      <div class="muted small">${catCount(c)}${st.plays ? ` · najlepszy wynik ${st.best}%` : ''}</div></div></div>
    <div class="cat-preview">${c.items.map(i => picHtml(c, i, 'mini')).join('')}</div>
    <div class="cat-actions">
      <button class="cat-action learn" data-mode="learn"><span>📖</span><b>Ucz się</b><small>${c.phrases ? 'obrazek + zwrot' : 'obrazek + słowo'}</small></button>
      <button class="cat-action train" data-mode="train"><span>✍️</span><b>Trenuj</b><small>${c.phrases ? 'powiedz to po włosku' : 'wpisz nazwę obrazka'}</small></button>
    </div>
    <button class="btn ghost wide" data-close>Zamknij</button>`);
  $$('[data-mode]', $('#modalSheet')).forEach(b => b.addEventListener('click', () => {
    closeModal();
    Cards.open(c, b.dataset.mode);
  }));
}

/* ---------- nauka i trening ---------- */
const Cards = {
  get isOpen() { return !$('#cards').classList.contains('hidden'); },

  open(cat, mode) {
    if (!requireLogin(() => this.open(cat, mode))) return;
    this.cat = cat;
    this.mode = mode;
    $('#cards').classList.remove('hidden');
    document.body.classList.add('in-lesson');
    $('#cardsTitle').textContent = `${cat.icon} ${cat.title} · ${mode === 'learn' ? 'nauka' : 'trening'}`;
    if (mode === 'learn') this.startLearn(); else this.startTrain();
  },

  close(ask) {
    if (ask && this.mode === 'train' && this.done > 0 && !this.finished && !confirm('Przerwać trening? Wynik nie zostanie zapisany.')) return;
    if (Speech.supported) speechSynthesis.cancel();
    $('#cards').classList.add('hidden');
    document.body.classList.remove('in-lesson');
    App.render();
  },

  setBar(pct, count) {
    $('#cardsBar').style.width = pct + '%';
    $('#cardsCount').textContent = count;
  },
  foot(html, cls = '') {
    $('#cardsFoot').className = 'lesson-foot ' + cls;
    $('#cardsFoot .foot-inner').innerHTML = html;
  },

  /* ----- nauka: karta po karcie ----- */
  startLearn() {
    this.idx = 0;
    this.renderLearn();
  },
  renderLearn(dir = 0) {
    const c = this.cat, item = c.items[this.idx], n = c.items.length;
    const last = this.idx === n - 1;
    this.setBar(Math.round((this.idx + 1) / n * 100), `${this.idx + 1}/${n}`);
    $('#cardsBody').innerHTML = `
      <div class="ex learn-card ${dir > 0 ? 'from-right' : dir < 0 ? 'from-left' : ''}">
        ${picHtml(c, item, 'big pop')}
        <div class="learn-it ${c.phrases ? 'phrase' : ''}">${speakBtn(item.it, 'big')}<span lang="it">${esc(mainVariant(item.it))}</span></div>
        <div class="learn-pl">${esc(c.phrases ? mainVariant(item.pl) : item.pl.split('/').join(' · '))}</div>
        <div class="learn-hint muted small">Przesuń palcem lub użyj strzałek ← →</div>
      </div>`;
    maybeAutoplay(item.it);
    this.foot(`
      <div class="foot-btns spread">
        <button class="btn ghost big" id="cPrev" ${this.idx === 0 ? 'disabled' : ''}>◀ Wstecz</button>
        <button class="btn primary big" id="cNext">${last ? '✍️ Trenuj teraz' : 'Dalej ▶'}</button>
      </div>`);
    $('#cPrev').addEventListener('click', () => this.step(-1));
    $('#cNext').addEventListener('click', () => this.step(1));
    if (last) this.markLearned();
  },
  step(d) {
    const n = this.cat.items.length;
    if (d > 0 && this.idx === n - 1) { this.mode = 'train'; $('#cardsTitle').textContent = `${this.cat.icon} ${this.cat.title} · trening`; return this.startTrain(); }
    const next = Math.min(n - 1, Math.max(0, this.idx + d));
    if (next === this.idx) return;
    this.idx = next;
    this.renderLearn(d);
  },
  markLearned() {
    const S = Storage.state;
    S.categories = S.categories || {};
    const st = S.categories[this.cat.id] || { best: 0, plays: 0 };
    if (!st.learned) { st.learned = true; S.categories[this.cat.id] = st; Storage.save(); }
  },

  /* ----- trening: obrazek wyskakuje, wpisz nazwę ----- */
  startTrain() {
    this.queue = shuffle(this.cat.items).map(item => ({ item, retry: false }));
    this.total = this.queue.length;
    this.pos = 0;
    this.done = 0;
    this.firstTry = 0;
    this.finished = false;
    this.startedAt = Date.now();
    this.nextTrain();
  },
  nextTrain() {
    this.setBar(Math.round(this.done / this.total * 100), `${this.done}/${this.total}`);
    if (this.pos >= this.queue.length) return this.finishTrain();
    const q = this.cur = this.queue[this.pos++];
    q.hints = 0;
    this.checked = false;
    $('#cardsBody').innerHTML = `
      <div class="ex train-card">
        <div class="ex-kind">${q.retry ? '🔁 Jeszcze raz: ' : ''}${this.cat.phrases ? 'Jak to powiedzieć po włosku?' : `Co to jest? ${micAvailable() ? 'Napisz lub powiedz po włosku' : 'Napisz po włosku'}`}</div>
        ${picHtml(this.cat, q.item, this.cat.phrases ? 'pop' : 'big pop')}
        ${this.cat.phrases ? `<div class="prompt sentence phrase-pl">${esc(mainVariant(q.item.pl))}</div>` : ''}
        <div class="hint-line" id="hintLine" aria-live="polite"></div>
      </div>`;
    const ta = answerInput($('#cardsBody .ex'), { setReady: v => { $('#cCheck').disabled = !v; }, primary: () => this.primary() }, 'it', { targets: [q.item.it] });
    this.input = ta;
    this.foot(`
      <div id="cFeedback" class="feedback" aria-live="polite"></div>
      <div class="foot-btns">
        <button class="btn ghost" id="cHint">💡 Podpowiedź</button>
        <button class="btn ghost" id="cSkip">Nie wiem</button>
        <button class="btn primary big" id="cCheck" disabled>Sprawdź</button>
      </div>`);
    $('#cHint').addEventListener('click', () => this.hint());
    $('#cSkip').addEventListener('click', () => this.answer(false, true));
    $('#cCheck').addEventListener('click', () => this.primary());
  },
  /** Kolejne litery podpowiedzi: „la m____”, potem „la me___”… */
  hint() {
    const q = this.cur;
    const word = mainVariant(q.item.it);
    q.hints++;
    if (this.cat.phrases) {
      // odsłaniaj po jednym słowie: „Il conto, ___ ______.”
      let n = 0;
      const out = word.replace(/[\p{L}']+/gu, w => (n++ < q.hints ? w : '_'.repeat(w.length)));
      $('#hintLine').textContent = out;
      if (n <= q.hints) $('#cHint').disabled = true;
      return;
    }
    let shown = 0;
    const out = word.replace(/[^\s']/g, (ch, i) => {
      const art = /^(il|lo|la|i|gli|le|l)$/.test(word.slice(0, word.search(/[\s']|$/)));
      const inArticle = art && i < word.search(/[\s']/);
      if (inArticle) return ch;
      return shown++ < q.hints ? ch : '_';
    });
    $('#hintLine').textContent = out;
    if (!out.includes('_')) $('#cHint').disabled = true;
  },
  primary() {
    if (this.finished) return this.close();
    if (this.checked) return this.nextTrain();
    const v = this.input.value.trim();
    if (!v) return;
    // odpowiedź powiedziana do mikrofonu – ocena łagodniejsza, jak w ćwiczeniach mówienia
    const sp = spokenCheck(this.input, [this.cur.item.it], this.cat.phrases ? 0.72 : 0.8);
    if (sp) return this.answer(sp.ok, false, sp.ok ? sp.note : `🎤 Usłyszałem: „${esc(sp.heard)}”`);
    const res = checkAnswer(v, [this.cur.item.it], { italian: true });
    this.answer(res.ok, false, res.note);
  },
  answer(ok, skipped, note) {
    if (this.checked) return;
    this.checked = true;
    const q = this.cur, item = q.item;
    this.input.readOnly = true;
    const fb = $('#cFeedback');
    ['#cHint', '#cSkip'].forEach(s => $(s)?.classList.add('hidden'));
    if (ok) {
      Sfx.play('ok');
      this.done++;
      if (!q.retry && !q.hints) this.firstTry++;
      $('#cardsFoot').classList.add('ok');
      fb.innerHTML = `<div class="fb-title">✔ ${pick(['Świetnie!', 'Brawo!', 'Bene!', 'Perfetto!'])}</div>
        <div class="fb-answer">${esc(mainVariant(item.it))} — ${esc(mainVariant(item.pl))}</div>${note ? `<div class="fb-note">${note}</div>` : ''}`;
    } else {
      Sfx.play('bad');
      $('#cardsFoot').classList.add('bad');
      fb.innerHTML = `<div class="fb-title">${skipped ? 'To jest:' : '✘ Poprawna odpowiedź:'}</div>
        <div class="fb-answer">${esc(mainVariant(item.it))} — ${esc(mainVariant(item.pl))}</div>${note ? `<div class="fb-note">${note}</div>` : ''}`;
      this.queue.push({ item, retry: true });
    }
    Speech.speak(mainVariant(item.it));
    const btn = $('#cCheck');
    btn.disabled = false;
    btn.textContent = 'Dalej';
    btn.className = 'btn big ' + (ok ? 'primary' : 'danger');
    btn.focus({ preventScroll: true });
    this.setBar(Math.round(this.done / this.total * 100), `${this.done}/${this.total}`);
  },
  finishTrain() {
    this.finished = true;
    const S = Storage.state;
    S.sessionsDone = (S.sessionsDone || 0) + 1;
    const score = Math.round(this.firstTry / this.total * 100);
    S.categories = S.categories || {};
    const st = S.categories[this.cat.id] || { best: 0, plays: 0, learned: false };
    const record = score > st.best;
    st.best = Math.max(st.best, score);
    st.plays++;
    S.categories[this.cat.id] = st;
    const xp = 5 + (score === 100 ? 5 : 0);
    addXP(xp);
    Storage.saveNow();
    Sfx.play('done');
    this.setBar(100, `${this.total}/${this.total}`);
    const secs = Math.round((Date.now() - this.startedAt) / 1000);
    $('#cardsBody').innerHTML = `
      <div class="finish enter">
        <div class="finish-emoji">${score === 100 ? '🏆' : score >= 70 ? '🎉' : '💪'}</div>
        <h2>${score === 100 ? 'Bezbłędnie!' : 'Trening ukończony!'}</h2>
        <p class="muted">${this.cat.icon} ${esc(this.cat.title)}${record && st.plays > 1 ? ' · nowy rekord!' : ''}</p>
        <div class="finish-stats">
          <div class="fstat xp"><span>Zdobyte XP</span><b>+${xp}</b></div>
          <div class="fstat acc"><span>Za 1. razem</span><b>${score}%</b></div>
          <div class="fstat time"><span>Czas</span><b>${secs >= 60 ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}` : secs + ' s'}</b></div>
        </div>
      </div>`;
    this.foot(`
      <div class="foot-btns spread">
        <button class="btn ghost big" id="cAgain">🔁 Jeszcze raz</button>
        <button class="btn primary big" id="cDone">Zakończ</button>
      </div>`);
    $('#cAgain').addEventListener('click', () => this.startTrain());
    $('#cDone').addEventListener('click', () => this.close());
  },

  /* ----- klawiatura i gesty ----- */
  onKey(e) {
    if (e.key === 'Escape') return this.close(true);
    const inField = e.target.matches('textarea, input');
    if (this.mode === 'learn') {
      if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); this.step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); this.step(-1); }
    } else if (e.key === 'Enter' && !inField) {
      e.preventDefault();
      if (this.finished) this.close(); else this.primary();
    }
  },
  initSwipe() {
    const body = $('#cardsBody');
    let x0 = null, y0 = 0;
    body.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    body.addEventListener('touchend', e => {
      if (x0 === null || this.mode !== 'learn') return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) this.step(dx < 0 ? 1 : -1);
    }, { passive: true });
  },
};

document.addEventListener('DOMContentLoaded', () => {
  $('#cardsClose').addEventListener('click', () => Cards.close(true));
  Cards.initSwipe();
});
