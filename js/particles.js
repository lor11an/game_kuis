// js/particles.js

const Particles = {
  spawn: function(x, y, color) {
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.background = color;
      p.style.boxShadow = `0 0 8px ${color}`;
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      
      const angle = (Math.PI * 2 * i) / 14;
      const dist = 80 + Math.random() * 60;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      
      document.body.appendChild(p);
      
      p.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) scale(0)`, opacity: 0 }
      ], {
        duration: 900,
        easing: 'cubic-bezier(.2,.7,.3,1)'
      });
      
      setTimeout(() => p.remove(), 900);
    }
  }
};
