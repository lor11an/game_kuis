const Boss = {
  triggerIntro: function () {
    AudioManager.stopBGM();
    AudioManager.playSFX('bossSpawn');
    const level = LEVELS.find(l => l.id === state.currentLevel);
    const intro = document.createElement('div');
    intro.className = 'boss-intro';
    intro.innerHTML = `
      <div class="boss-intro-avatar"><img src="${level.bossIcon}" alt="Boss"></div>
      <h1>BOSS FIGHT!</h1>
      <div class="boss-intro-name">${level.bossName}</div>
    `;
    document.body.appendChild(intro);

    setTimeout(() => {
      intro.remove();
      AudioManager.playBGM('boss');
      Boss.showQuestion();
    }, 2800);
  },

  showQuestion: function () {
    if (state.bossPhaseIndex >= state.currentBossQuestions.length) {
      AudioManager.playSFX('bossDeath');
      victory();
      return;
    }
    state.isBossPhase = true;
    $('view-standard').classList.add('hidden');
    $('view-boss').classList.remove('hidden');

    const q = state.currentBossQuestions[state.bossPhaseIndex];
    state.currentQuestion = q;
    $('boss-phase').textContent = state.bossPhaseIndex + 1;
    $('bq-current').textContent = state.bossPhaseIndex + 1;
    $('boss-question-text').textContent = q.q;


    const level = LEVELS.find(l => l.id === state.currentLevel);
    $('boss-avatar-img').src = level.bossIcon;


    const segs = document.querySelectorAll('#boss-hp-bar .boss-hp-segment');
    segs.forEach((s, i) => {
      if (i < state.bossPhaseIndex) s.classList.add('depleted');
      else s.classList.remove('depleted');
    });

    const grid = $('boss-answers-grid');
    grid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'answer-btn boss-btn';
      btn.innerHTML = `<span class="answer-letter boss-letter">${letters[idx]}</span>${opt}`;

      btn.addEventListener('mouseenter', () => AudioManager.playSFX('hover'));
      btn.onclick = () => handleAnswer(idx, true, btn);
      grid.appendChild(btn);
    });

    startTimer(25, 'timer-circle-boss', 'timer-text-boss', 'timer-ring-boss', () => handleTimeout(true));
    UI.updateHUD();
  },

  damage: function () {
    AudioManager.playSFX('bossHit');
    state.bossHP--;
    const avatar = $('boss-avatar');
    avatar.classList.add('boss-hit');
    setTimeout(() => avatar.classList.remove('boss-hit'), 600);

    const segs = document.querySelectorAll('#boss-hp-bar .boss-hp-segment');
    if (segs[state.bossPhaseIndex]) segs[state.bossPhaseIndex].classList.add('depleted');

    Effects.spawnFloatText(window.innerWidth / 2, 250, '💥 HIT!', 'var(--neon-pink)');
  }
};
