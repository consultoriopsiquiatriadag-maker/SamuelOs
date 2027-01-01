/* Samuel OS — Decoración navideña (autónoma)
   - Se activa sola del 1 al 26 de diciembre (desde el 27 sigue verano.js).
   - Pruebas: agregar ?navidad=1 a la URL (fuerza ON) o ?navidad=0 (fuerza OFF).
   - Respeta "reducir movimiento" del sistema.
   - Todo es pointer-events:none: nunca bloquea botones. */
(function () {
  'use strict';
  try {
    var qs = new URLSearchParams(location.search).get('navidad');
    var d = new Date(), m = d.getMonth(), day = d.getDate();
    var enFecha = (m === 11 && day <= 26);   // después toma la posta verano.js
    var on = qs === '1' ? true : qs === '0' ? false : enFecha;
    if (!on) return;
    if (document.getElementById('nav-deco')) return;

    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    var css = [
      '#nav-deco{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden}',
      '#nav-deco .garland{position:absolute;top:0;left:0;right:0;height:34px;display:flex;justify-content:space-around;align-items:flex-start;',
      'background:linear-gradient(to bottom,rgba(22,101,52,.55) 0,rgba(22,101,52,.55) 3px,transparent 3px)}',
      '#nav-deco .bulb{width:12px;height:16px;border-radius:50% 50% 55% 55%;margin-top:3px;position:relative;box-shadow:0 0 10px currentColor;animation:navTw 1.8s ease-in-out infinite}',
      '#nav-deco .bulb::before{content:"";position:absolute;top:-4px;left:3px;width:6px;height:5px;background:#374151;border-radius:2px 2px 0 0}',
      '#nav-deco .corner{position:absolute;bottom:6px;font-size:34px;opacity:.85;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}',
      '#nav-deco .corner.l{left:8px}#nav-deco .corner.r{right:8px}',
      '#nav-deco .flake{position:absolute;top:-30px;color:#fff;text-shadow:0 0 4px rgba(96,165,250,.9);opacity:.8;animation:navFall linear infinite}',
      '@keyframes navTw{0%,100%{opacity:1}50%{opacity:.35}}',
      '@keyframes navFall{to{transform:translateY(110vh) rotate(180deg)}}',
      '@media(max-width:600px){#nav-deco .corner{font-size:26px}}',
      '@media(prefers-reduced-motion:reduce){#nav-deco .bulb,#nav-deco .flake{animation:none}}'
    ].join('');
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var root = document.createElement('div');
    root.id = 'nav-deco';
    root.setAttribute('aria-hidden', 'true');

    // Guirnalda de luces
    var g = document.createElement('div');
    g.className = 'garland';
    var colores = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f472b6'];
    var n = Math.max(10, Math.min(28, Math.round(window.innerWidth / 70)));
    for (var i = 0; i < n; i++) {
      var b = document.createElement('span');
      b.className = 'bulb';
      b.style.background = colores[i % colores.length];
      b.style.color = colores[i % colores.length];
      b.style.animationDelay = (i % 5) * 0.35 + 's';
      g.appendChild(b);
    }
    root.appendChild(g);

    // Esquinas
    var cl = document.createElement('span'); cl.className = 'corner l'; cl.textContent = '🎄';
    var cr = document.createElement('span'); cr.className = 'corner r'; cr.textContent = '🎁';
    root.appendChild(cl); root.appendChild(cr);

    // Nieve suave (pocos copos, no satura)
    if (!reduce) {
      for (var k = 0; k < 14; k++) {
        var f = document.createElement('span');
        f.className = 'flake';
        f.textContent = '❄';
        f.style.left = (Math.random() * 100) + '%';
        f.style.fontSize = (12 + Math.random() * 14) + 'px';
        f.style.animationDuration = (9 + Math.random() * 9) + 's';
        f.style.animationDelay = (-Math.random() * 14) + 's';
        root.appendChild(f);
      }
    }

    document.body.appendChild(root);
  } catch (e) { /* la decoración nunca debe romper la app */ }
})();
