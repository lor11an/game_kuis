const Effects = {
  spawnFloatText: function (x, y, text, color) {
    const el = document.createElement('div');
    el.className = 'float-text';
    el.textContent = text;
    el.style.color = color;
    el.style.left = (x - 60) + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  },

  flashRed: function () {
    document.body.classList.add('flash-red');
    setTimeout(() => document.body.classList.remove('flash-red'), 500);
  },

  shakeScreen: function () {
    const arena = $('arena');
    if (arena) {
      arena.classList.add('shake-screen');
      setTimeout(() => arena.classList.remove('shake-screen'), 500);
    }
  }
};
