const state = {
  currentLevel: 1,
  score: 0,
  totalScore: 0,
  lives: 3,
  maxLives: 3,
  activeBuff: null,
  shieldUsed: false,
  doubleActive: false,
  fiftyFiftyUsed: false,
  fiftyFiftyAvailable: false,
  isBossPhase: false,
  bossHP: 3,
  bossPhaseIndex: 0,
  currentQuestions: [],
  currentBossQuestions: [],
  currentQuestionIndex: 0,
  currentQuestion: null,
  timerInterval: null,
  timeLeft: 0,
  maxTime: 20,
  answering: false,
  unlockedLevel: 1,
};

function startLevel(levelId) {
  AudioManager.playSFX('buttonClick');
  const level = LEVELS.find(l => l.id === levelId);
  if (!level) return;

  state.currentLevel = levelId;
  state.score = 0;
  state.isBossPhase = false;
  state.bossHP = 3;
  state.bossPhaseIndex = 0;
  state.currentQuestionIndex = 0;
  state.answering = false;
  state.shieldUsed = false;
  state.fiftyFiftyUsed = false;

  state.maxLives = 3;
  state.doubleActive = false;
  state.fiftyFiftyAvailable = false;
  if (state.activeBuff) {
    if (state.activeBuff.id === 'life') { state.maxLives = 4; }
    if (state.activeBuff.id === 'double') { state.doubleActive = true; }
    if (state.activeBuff.id === 'fifty') { state.fiftyFiftyAvailable = true; }
    state.activeBuff = null;
    StorageManager.saveProgress();
  }
  state.lives = state.maxLives;

  state.currentQuestions = fisherYatesShuffle(level.questions).map(shuffleQuestion);
  state.currentBossQuestions = fisherYatesShuffle(level.boss).map(shuffleQuestion);

  AudioManager.playBGM('battle');
  UI.showScreen('screen-game');
  UI.updateHUD();
  showStandardQuestion();
}

function showStandardQuestion() {
  if (state.currentQuestionIndex >= state.currentQuestions.length) {
    Boss.triggerIntro();
    return;
  }
  state.isBossPhase = false;
  $('view-standard').classList.remove('hidden');
  $('view-boss').classList.add('hidden');

  const q = state.currentQuestions[state.currentQuestionIndex];
  state.currentQuestion = q;
  $('q-current').textContent = state.currentQuestionIndex + 1;
  $('q-total').textContent = state.currentQuestions.length;
  $('question-text').textContent = q.q;

  const grid = $('answers-grid');
  grid.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.innerHTML = `<span class="answer-letter">${letters[idx]}</span>${opt}`;


    btn.addEventListener('mouseenter', () => AudioManager.playSFX('hover'));
    btn.onclick = () => handleAnswer(idx, false, btn);
    grid.appendChild(btn);
  });

  if (state.fiftyFiftyAvailable && !state.fiftyFiftyUsed && state.currentQuestionIndex === 0) {
    applyFiftyFifty(grid, q);
    state.fiftyFiftyUsed = true;
  }

  startTimer(20, 'timer-circle', 'timer-text', 'timer-ring', () => handleTimeout(false));
  UI.updateHUD();
}

function applyFiftyFifty(grid, q) {
  const wrongIndices = q.options.map((_, i) => i).filter(i => i !== q.answer);
  const toRemove = fisherYatesShuffle(wrongIndices).slice(0, 2);
  const btns = grid.querySelectorAll('.answer-btn');
  toRemove.forEach(i => {
    btns[i].classList.add('eliminated');
    btns[i].disabled = true;
  });
  Effects.spawnFloatText(window.innerWidth / 2, 200, '💾 DATA HACK!', 'var(--neon-yellow)');
}

function startTimer(seconds, circleId, textId, ringId, onExpire) {
  clearInterval(state.timerInterval);
  const circle = $(circleId);
  const text = $(textId);
  const ring = $(ringId);
  const circumference = 220;
  state.timeLeft = seconds;
  state.maxTime = seconds;
  text.textContent = seconds;
  circle.style.strokeDashoffset = 0;
  ring.classList.remove('warning', 'danger');

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    text.textContent = Math.max(0, state.timeLeft);
    const pct = 1 - (state.timeLeft / state.maxTime);
    circle.style.strokeDashoffset = circumference * pct;

    if (state.timeLeft <= 5) {
      ring.classList.add('danger');
      AudioManager.playSFX('tick');
    } else if (state.timeLeft <= 10) {
      ring.classList.add('warning');
    }

    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      onExpire();
    }
  }, 1000);
}

function handleAnswer(idx, isBoss, btnEl) {
  if (state.answering) return;
  state.answering = true;
  clearInterval(state.timerInterval);

  const q = state.currentQuestion;
  const correct = idx === q.answer;
  const allBtns = (isBoss ? $('boss-answers-grid') : $('answers-grid')).querySelectorAll('.answer-btn');
  allBtns.forEach(b => b.disabled = true);

  if (correct) {
    AudioManager.playSFX('correct');
    btnEl.classList.add('correct');
    const points = state.doubleActive ? 200 : 100;
    state.score += points;
    Effects.spawnFloatText(window.innerWidth / 2, window.innerHeight / 2, `+${points} XP`, 'var(--neon-green)');
    Particles.spawn(window.innerWidth / 2, window.innerHeight / 2, 'var(--neon-green)');
    if (isBoss) {
      Boss.damage();
    }
  } else {
    AudioManager.playSFX('wrong');
    btnEl.classList.add('wrong');
    allBtns[q.answer].classList.add('correct');

    if (state.activeBuff && state.activeBuff.id === 'shield' && !state.shieldUsed) {
      state.shieldUsed = true;
      state.activeBuff = null;
      Effects.spawnFloatText(window.innerWidth / 2, window.innerHeight / 2 - 60, '🛡️ SHIELD!', 'var(--neon-cyan)');
    } else {
      state.lives--;
      Effects.spawnFloatText(window.innerWidth / 2, window.innerHeight / 2, '-1 HP', '#ff3355');
      Effects.flashRed();
      Effects.shakeScreen();
    }
  }

  UI.updateHUD();

  setTimeout(() => {
    state.answering = false;
    if (state.lives <= 0) {
      gameOver();
      return;
    }
    if (isBoss) {
      if (correct) {
        state.bossPhaseIndex++;
        Boss.showQuestion();
      } else {
        Boss.showQuestion();
      }
    } else {
      state.currentQuestionIndex++;
      showStandardQuestion();
    }
  }, 1600);
}

function handleTimeout(isBoss) {
  if (state.answering) return;
  AudioManager.playSFX('timeout');

  const allBtns = (isBoss ? $('boss-answers-grid') : $('answers-grid')).querySelectorAll('.answer-btn');
  const q = state.currentQuestion;
  allBtns[q.answer].classList.add('correct');
  allBtns.forEach(b => b.disabled = true);
  state.answering = true;

  if (state.activeBuff && state.activeBuff.id === 'shield' && !state.shieldUsed) {
    state.shieldUsed = true;
    state.activeBuff = null;
    Effects.spawnFloatText(window.innerWidth / 2, window.innerHeight / 2 - 60, '🛡️ SHIELD!', 'var(--neon-cyan)');
  } else {
    state.lives--;
    Effects.spawnFloatText(window.innerWidth / 2, window.innerHeight / 2, '⏰ TIME UP! -1 HP', '#ff3355');
    Effects.flashRed();
    Effects.shakeScreen();
  }

  UI.updateHUD();

  setTimeout(() => {
    state.answering = false;
    if (state.lives <= 0) { gameOver(); return; }
    if (isBoss) {
      Boss.showQuestion();
    } else {
      state.currentQuestionIndex++;
      showStandardQuestion();
    }
  }, 1600);
}

function gameOver() {
  clearInterval(state.timerInterval);
  AudioManager.stopBGM();
  AudioManager.playSFX('gameOver');
  $('go-score').textContent = state.score.toLocaleString();
  UI.showScreen('screen-gameover');
}

function retryLevel() {
  AudioManager.playSFX('buttonClick');
  startLevel(state.currentLevel);
}

function exitToMap() {
  AudioManager.playSFX('buttonClick');
  if (confirm('Leave this level? Progress will be lost.')) {
    clearInterval(state.timerInterval);
    AudioManager.playBGM('menu');
    UI.showScreen('screen-map');
    UI.renderMap();
  }
}

function victory() {
  clearInterval(state.timerInterval);
  state.totalScore += state.score;
  if (state.currentLevel >= state.unlockedLevel) {
    state.unlockedLevel = Math.min(LEVELS.length, state.currentLevel + 1);
  }
  StorageManager.saveProgress();

  AudioManager.stopBGM();
  AudioManager.playSFX('victory');
  AudioManager.playBGM('chest');

  $('v-score').textContent = state.score.toLocaleString();
  $('gacha-result').classList.add('hidden');
  $('btn-continue').classList.add('hidden');
  $('chest-hint').classList.remove('hidden');

  const chest = $('gacha-chest');
  chest.classList.remove('opening');
  chest.style.display = 'block';
  $('gacha-burst').classList.remove('active');

  UI.showScreen('screen-victory');
}

function continueAfterVictory() {
  AudioManager.playSFX('buttonClick');
  AudioManager.playBGM('menu');
  UI.showScreen('screen-map');
  UI.renderMap();
}
