const AudioManager = {
  bgm: null,
  sfx: {},

  settings: {
    masterVolume: 1.0,
    musicVolume: 0.8,
    sfxVolume: 1.0,
    muted: false
  },

  init: function () {
    this.settings = StorageManager.loadSettings();
    this.sfx = {
      buttonClick: new Audio('assets/audio/sfx/click.mp3'),
      hover: new Audio('assets/audio/sfx/hover.mp3'),
      correct: new Audio('assets/audio/sfx/correct.mp3'),
      wrong: new Audio('assets/audio/sfx/wrong.mp3'),
      tick: new Audio('assets/audio/sfx/tick.mp3'),
      timeout: new Audio('assets/audio/sfx/timeout.mp3'),
      bossSpawn: new Audio('assets/audio/sfx/boss_spawn.mp3'),
      bossHit: new Audio('assets/audio/sfx/boss_hit.mp3'),
      bossDeath: new Audio('assets/audio/sfx/boss_death.mp3'),
      levelComplete: new Audio('assets/audio/sfx/level_complete.mp3'),
      chestOpen: new Audio('assets/audio/sfx/chest_open.mp3'),
      buffUnlock: new Audio('assets/audio/sfx/buff_unlock.mp3'),
      victory: new Audio('assets/audio/sfx/victory.mp3'),
      gameOver: new Audio('assets/audio/sfx/game_over.mp3')
    };


    this.tracks = {
      menu: 'assets/audio/bgm/menu.mp3',
      battle: 'assets/audio/bgm/battle.mp3',
      boss: 'assets/audio/bgm/boss.mp3',
      chest: 'assets/audio/bgm/chest.mp3'
    };
  },

  playSFX: function (id) {
    if (this.settings.muted || !this.sfx[id]) return;
    const sound = this.sfx[id].cloneNode(); // Allow overlapping sounds
    sound.volume = this.settings.masterVolume * this.settings.sfxVolume;
    sound.play().catch(e => console.warn("Audio play blocked", e));
  },

  playBGM: function (trackId) {
    if (this.settings.muted || !this.tracks[trackId]) return;

    if (this.bgm && this.bgm.src.includes(this.tracks[trackId])) {
      return;
    }

    const playNew = () => {
      this.bgm = new Audio(this.tracks[trackId]);
      this.bgm.loop = true;
      this.bgm.volume = this.settings.masterVolume * this.settings.musicVolume;
      this.bgm.play().catch(e => console.warn("BGM play blocked", e));
    };

    if (this.bgm) {
      this.fadeOutBGM(() => playNew());
    } else {
      playNew();
    }
  },

  stopBGM: function () {
    if (this.bgm) {
      this.bgm.pause();
      this.bgm.currentTime = 0;
      this.bgm = null;
    }
  },

  fadeOutBGM: function (callback) {
    if (!this.bgm) {
      if (callback) callback();
      return;
    }
    const fadeOutInterval = setInterval(() => {
      if (this.bgm.volume > 0.05) {
        this.bgm.volume -= 0.05;
      } else {
        clearInterval(fadeOutInterval);
        this.bgm.pause();
        this.bgm = null;
        if (callback) callback();
      }
    }, 50);
  },

  setMute: function (muted) {
    this.settings.muted = muted;
    if (muted && this.bgm) {
      this.bgm.pause();
    } else if (!muted && this.bgm) {
      this.bgm.play().catch(e => { });
    }
    StorageManager.saveSettings(this.settings);
  },

  updateVolumes: function (master, music, sfx) {
    this.settings.masterVolume = master;
    this.settings.musicVolume = music;
    this.settings.sfxVolume = sfx;
    if (this.bgm) {
      this.bgm.volume = master * music;
    }
    StorageManager.saveSettings(this.settings);
  }
};
