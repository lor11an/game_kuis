// js/storage.js

const StorageManager = {
  loadProgress: function() {
    try {
      const data = JSON.parse(localStorage.getItem('cyberquest_progress') || '{}');
      state.unlockedLevel = data.unlockedLevel || 1;
      state.totalScore = data.totalScore || 0;
      state.activeBuff = data.activeBuff || null;
    } catch(e) {
      console.warn("Could not load progress", e);
    }
  },

  saveProgress: function() {
    localStorage.setItem('cyberquest_progress', JSON.stringify({
      unlockedLevel: state.unlockedLevel,
      totalScore: state.totalScore,
      activeBuff: state.activeBuff,
    }));
  },

  resetProgress: function() {
    if(!confirm('Are you sure you want to reset all progress?')) return false;
    localStorage.removeItem('cyberquest_progress');
    state.unlockedLevel = 1;
    state.totalScore = 0;
    state.activeBuff = null;
    AudioManager.play('buttonClick');
    return true;
  },
  
  loadSettings: function() {
    try {
      const settings = JSON.parse(localStorage.getItem('cyberquest_settings') || '{}');
      return {
        masterVolume: settings.masterVolume ?? 1.0,
        musicVolume: settings.musicVolume ?? 0.8,
        sfxVolume: settings.sfxVolume ?? 1.0,
        muted: settings.muted ?? false
      };
    } catch(e) {
      return { masterVolume: 1.0, musicVolume: 0.8, sfxVolume: 1.0, muted: false };
    }
  },
  
  saveSettings: function(settings) {
    localStorage.setItem('cyberquest_settings', JSON.stringify(settings));
  }
};
