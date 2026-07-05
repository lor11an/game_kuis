// js/main.js

document.addEventListener('DOMContentLoaded', () => {
  AudioManager.init();
  StorageManager.loadProgress();
  
  // Add global click listener to start background music on first interaction
  let interacted = false;
  document.body.addEventListener('click', () => {
    if (!interacted) {
      interacted = true;
      AudioManager.playBGM('menu');
    }
  }, { once: true });
  
  // Also hook up hover sounds to all buttons
  document.querySelectorAll('.btn-neon').forEach(btn => {
    btn.addEventListener('mouseenter', () => AudioManager.playSFX('hover'));
    // Make sure click plays sound
    btn.addEventListener('click', () => {
      AudioManager.playSFX('buttonClick');
    });
  });

  UI.renderMap();
});
