// js/ui.js

const UI = {
  showScreen: function(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    $(id).classList.add('active');
    window.scrollTo(0, 0);
  },

  renderMap: function() {
    StorageManager.loadProgress();
    $('total-score-display').textContent = state.totalScore.toLocaleString();
    const grid = $('level-grid');
    grid.innerHTML = '';
    
    LEVELS.forEach(level => {
      const locked = level.id > state.unlockedLevel;
      const completed = level.id < state.unlockedLevel;
      
      const c = level.color || 'cyan';
      const card = document.createElement('div');
      card.className = `level-card ${locked ? 'locked' : ''} ${completed ? 'completed' : ''}`;
      card.innerHTML = `
        <div class="flex items-start justify-between mb-3">
          <div class="icon-container neon-text">
            <img src="${level.icon}" alt="Level Icon" class="level-icon">
          </div>
          <div class="status-badge ${locked ? 'locked' : completed ? 'cleared' : 'ready'}">
            ${locked ? '🔒 LOCKED' : completed ? '✅ CLEARED' : '⚔️ READY'}
          </div>
        </div>
        <div class="level-id">LEVEL ${level.id}</div>
        <div class="level-name">${level.name}</div>
        <div class="level-topic">${level.topic}</div>
        <div class="level-footer">
          <span class="boss-info"><img src="${level.bossIcon}" class="mini-boss-icon" alt="Boss"> ${level.bossName}</span>
          <span class="q-count">${level.questions.length + level.boss.length} Qs</span>
        </div>
      `;
      if (!locked) {
        card.onclick = () => startLevel(level.id);
        card.addEventListener('mouseenter', () => AudioManager.playSFX('hover'));
      }
      grid.appendChild(card);
    });
  },

  updateHUD: function() {
    $('hud-level').textContent = state.currentLevel;
    $('hud-score').textContent = state.score.toLocaleString();

    const livesEl = $('hud-lives');
    livesEl.innerHTML = '';
    for (let i = 0; i < state.maxLives; i++) {
      const h = document.createElement('img');
      h.src = 'assets/images/icons/heart.png';
      h.className = `heart ${i >= state.lives ? 'lost' : ''}`;
      h.alt = 'Life';
      livesEl.appendChild(h);
    }

    const buffEl = $('hud-buff');
    buffEl.innerHTML = '';
    if (state.doubleActive) {
      buffEl.innerHTML = `<span class="buff-badge"><img src="assets/images/icons/buff_double.png" class="buff-icon-small"> Overclock</span>`;
    } else if (state.fiftyFiftyAvailable && !state.fiftyFiftyUsed) {
      buffEl.innerHTML = `<span class="buff-badge"><img src="assets/images/icons/buff_fifty.png" class="buff-icon-small"> Data Hack</span>`;
    } else if (state.activeBuff && state.activeBuff.id === 'shield') {
      buffEl.innerHTML = `<span class="buff-badge"><img src="assets/images/icons/buff_shield.png" class="buff-icon-small"> Shield</span>`;
    }

    const totalQ = state.currentQuestions.length + state.currentBossQuestions.length;
    let done = state.currentQuestionIndex;
    if (state.isBossPhase) done = state.currentQuestions.length + state.bossPhaseIndex;
    const pct = Math.min(100, (done / totalQ) * 100);
    $('progress-fill').style.width = pct + '%';
  },
  
  openChest: function() {
    const chest = $('gacha-chest');
    if (chest.classList.contains('opening')) return;
    
    AudioManager.playSFX('chestOpen');
    chest.classList.add('opening');
    $('gacha-burst').classList.add('active');
    $('chest-hint').classList.add('hidden');

    const buff = BUFFS[Math.floor(Math.random() * BUFFS.length)];
    setTimeout(() => {
      AudioManager.playSFX('buffUnlock');
      chest.style.display = 'none';
      
      const buffIconEl = $('buff-icon');
      buffIconEl.innerHTML = `<img src="${buff.icon}" alt="${buff.name}" class="buff-icon-large">`;
      $('buff-name').textContent = buff.name;
      $('buff-desc').textContent = buff.desc;
      
      $('gacha-result').classList.remove('hidden');
      $('btn-continue').classList.remove('hidden');
      state.activeBuff = buff;
      StorageManager.saveProgress();
    }, 1100);
  }
};
