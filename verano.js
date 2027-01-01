/* Samuel OS — Decoración de verano: sol, pileta y playa (Fase 114)
   - Se activa sola del 27 de diciembre al 20 de marzo (verano en Argentina).
   - Pruebas: agregar ?verano=1 a la URL (fuerza ON) o ?verano=0 (fuerza OFF).
   - Respeta "reducir movimiento" del sistema.
   - Todo es pointer-events:none: nunca bloquea botones. */
(function () {
  'use strict';
  try {
    var qs = new URLSearchParams(location.search).get('verano');
    var d = new Date(), m = d.getMonth(), day = d.getDate();
    var enFecha = (m === 11 && day >= 27) || m === 0 || m === 1 || (m === 2 && day <= 20);
    var on = qs === '1' ? true : qs === '0' ? false : enFecha;
    if (!on) return;
    if (document.getElementById('ver-deco')) return;

    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Ola como imagen SVG repetible (se mueve con background-position)
    function ola(color) {
      var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='46' viewBox='0 0 400 46'>" +
                "<path d='M0 22 Q50 2 100 22 T200 22 T300 22 T400 22 V46 H0Z' fill='" + color + "'/></svg>";
      return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    }

    var css = [
      '#ver-deco{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden}',
      '#ver-deco .sol{position:absolute;top:-30px;right:-30px;font-size:96px;line-height:1;filter:drop-shadow(0 0 18px rgba(251,191,36,.75));animation:verSol 24s linear infinite}',
      '#ver-deco .ola{position:absolute;left:0;right:0;bottom:0;background-repeat:repeat-x;background-size:400px 46px}',
      '#ver-deco .ola.a{height:34px;background-image:' + ola('%2338bdf8') + ';opacity:.40;animation:verOla 11s linear infinite}',
      '#ver-deco .ola.b{height:26px;background-image:' + ola('%230ea5e9') + ';opacity:.34;animation:verOla 7s linear infinite reverse}',
      '#ver-deco .corner{position:absolute;bottom:22px;font-size:34px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.22))}',
      '#ver-deco .corner.l{left:8px}#ver-deco .corner.r{right:8px}',
      '#ver-deco .burbuja{position:absolute;bottom:-40px;border-radius:50%;border:2px solid rgba(255,255,255,.95);background:rgba(186,230,253,.35);animation:verBurbuja linear infinite}',
      '@keyframes verSol{to{transform:rotate(360deg)}}',
      '@keyframes verOla{from{background-position-x:0}to{background-position-x:400px}}',
      '@keyframes verBurbuja{0%{transform:translate(0,0);opacity:0}10%{opacity:.9}50%{transform:translate(14px,-55vh)}100%{transform:translate(-10px,-115vh);opacity:0}}',
      '@media(max-width:600px){#ver-deco .sol{font-size:70px;top:-22px;right:-22px}#ver-deco .corner{font-size:26px}}',
      '@media(prefers-reduced-motion:reduce){#ver-deco .sol,#ver-deco .ola,#ver-deco .burbuja{animation:none}}'
    ].join('');
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var root = document.createElement('div');
    root.id = 'ver-deco';
    root.setAttribute('aria-hidden', 'true');

    var sol = document.createElement('span'); sol.className = 'sol'; sol.textContent = '☀️';
    root.appendChild(sol);

    var oa = document.createElement('div'); oa.className = 'ola a'; root.appendChild(oa);
    var ob = document.createElement('div'); ob.className = 'ola b'; root.appendChild(ob);

    var cl = document.createElement('span'); cl.className = 'corner l'; cl.textContent = '⛱️';
    var cr = document.createElement('span'); cr.className = 'corner r'; cr.textContent = '🛟';
    root.appendChild(cl); root.appendChild(cr);

    // Burbujas de pileta subiendo (pocas, para no saturar)
    if (!reduce) {
      for (var k = 0; k < 10; k++) {
        var b = document.createElement('span');
        b.className = 'burbuja';
        var t = 10 + Math.random() * 16;
        b.style.width = t + 'px';
        b.style.height = t + 'px';
        b.style.left = (Math.random() * 100) + '%';
        b.style.animationDuration = (11 + Math.random() * 10) + 's';
        b.style.animationDelay = (-Math.random() * 18) + 's';
        root.appendChild(b);
      }
    }

    document.body.appendChild(root);
  } catch (e) { /* la decoración nunca debe romper la app */ }
})();
