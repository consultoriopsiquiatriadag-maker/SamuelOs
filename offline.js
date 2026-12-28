/* Samuel OS — Aviso amable de "sin internet" (Fase 112)
   Uso:  SamuelOffline.requireOnline(function(){ ...algo que necesita internet... });
         SamuelOffline.show();   // mostrar el cartel directamente
   - Habla con voz y ofrece hasta 3 destinos que funcionan sin conexión.
   - Se cierra solo cuando vuelve internet. */
(function () {
  'use strict';

  var overlay = null;

  var DESTINOS = [
    { href: './juegos.html',  emoji: '🎮', texto: 'Juegos',  color: '#6168fb', depth: '#4349c9' },
    { href: './escuela.html', emoji: '📚', texto: 'Escuela', color: '#10b981', depth: '#065f46' },
    { href: './child.html',   emoji: '🏠', texto: 'Inicio',  color: '#f97316', depth: '#9a3412' }
  ];

  function say(t) {
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t);
      u.lang = 'es-AR'; u.rate = 0.95; u.pitch = 1.05;
      window.speechSynthesis.speak(u);
    } catch (e) { /* sin voz: no pasa nada */ }
  }

  function esPaginaActual(href) {
    var actual = location.pathname.split('/').pop() || 'child.html';
    return href.split('/').pop() === actual;
  }

  function ensureStyle() {
    if (document.getElementById('sam-offline-style')) return;
    var st = document.createElement('style');
    st.id = 'sam-offline-style';
    st.textContent = [
      '#sam-offline{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;',
      'background:linear-gradient(165deg,#e0f2fe,#ede9fe);font-family:"Nunito","Segoe UI",system-ui,sans-serif}',
      '#sam-offline .so-emoji{font-size:clamp(80px,18vw,130px);line-height:1;animation:soBob 2.2s ease-in-out infinite}',
      '#sam-offline .so-title{font-size:clamp(28px,6vw,44px);font-weight:900;color:#1e293b}',
      '#sam-offline .so-sub{font-size:clamp(17px,3.4vw,24px);font-weight:800;color:#475569;max-width:520px}',
      '#sam-offline .so-row{display:flex;gap:16px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
      '#sam-offline .so-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-width:130px;padding:18px 22px;border-radius:26px;',
      'color:#fff;text-decoration:none;font-weight:900;font-size:20px;cursor:pointer;border:none;transition:transform .1s ease,box-shadow .1s ease}',
      '#sam-offline .so-btn span:first-child{font-size:48px;line-height:1}',
      '#sam-offline .so-btn:active{transform:translateY(6px)}',
      '#sam-offline .so-close{margin-top:6px;background:none;border:none;font-size:18px;font-weight:900;color:#64748b;cursor:pointer;padding:10px 18px}',
      '@keyframes soBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}',
      '@media(prefers-reduced-motion:reduce){#sam-offline .so-emoji{animation:none}}'
    ].join('');
    document.head.appendChild(st);
  }

  function hide() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
  }

  function show() {
    if (overlay) return;
    ensureStyle();

    overlay = document.createElement('div');
    overlay.id = 'sam-offline';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Sin internet');

    var botones = DESTINOS.filter(function (d) { return !esPaginaActual(d.href); })
      .map(function (d) {
        return '<a class="so-btn" href="' + d.href + '" style="background:' + d.color +
               ';box-shadow:0 9px 0 ' + d.depth + ',0 16px 28px rgba(0,0,0,.18)">' +
               '<span aria-hidden="true">' + d.emoji + '</span><span>' + d.texto + '</span></a>';
      }).join('');

    overlay.innerHTML =
      '<div class="so-emoji" aria-hidden="true">📡</div>' +
      '<div class="so-title">No hay internet</div>' +
      '<div class="so-sub">¡Vamos a jugar con otra cosa!</div>' +
      '<div class="so-row">' + botones + '</div>' +
      '<button class="so-close" type="button">✖ Seguir acá</button>';

    overlay.querySelector('.so-close').addEventListener('click', hide);
    document.body.appendChild(overlay);
    say('No hay internet. ¡Vamos a jugar con otra cosa!');
  }

  function requireOnline(cb) {
    if (navigator.onLine) { cb(); return true; }
    show();
    return false;
  }

  window.addEventListener('online', hide);

  window.SamuelOffline = { show: show, hide: hide, requireOnline: requireOnline };
})();
