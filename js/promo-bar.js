/* Holiday VIP Pricing promo bar
   Shows a notice at the very top of every page that loads this script.
   It hides itself automatically after Dec 31, 2026 (Central time),
   so nothing needs to be removed on Jan 1. Visitors can close it. */
(function () {
  var ENDS = Date.UTC(2027, 0, 1, 6, 0, 0); // Jan 1 2027, 12:00 AM Central
  var LINK = '/holiday-promo/';
  var KEY = 'newera-vip-bar-closed';

  if (Date.now() >= ENDS) return;
  if (location.pathname.indexOf(LINK) === 0) return;
  try { if (sessionStorage.getItem(KEY) === '1') return; } catch (e) {}

  var css = ''
    + '.vip-bar{position:relative;z-index:60;background:#D62839;color:#fff;font-family:Inter,system-ui,sans-serif}'
    + '.vip-bar__in{max-width:1200px;margin:0 auto;padding:10px 52px 10px 20px;display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;text-align:center}'
    + '.vip-bar__txt{font-size:15px;line-height:1.4;margin:0}'
    + '.vip-bar__txt strong{font-weight:700}'
    + '.vip-bar__short{display:none}'
    + '.vip-bar__btn{display:inline-block;background:#FFD23F;color:#1E2A5A;font-weight:700;font-size:14px;padding:7px 16px;border-radius:999px;text-decoration:none;white-space:nowrap}'
    + '.vip-bar__btn:hover{background:#fff}'
    + '.vip-bar__x{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:34px;height:34px;border:0;background:transparent;color:#fff;font-size:22px;line-height:1;cursor:pointer;border-radius:50%}'
    + '.vip-bar__x:hover{background:rgba(255,255,255,.15)}'
    + '@media (max-width:720px){.vip-bar__long{display:none}.vip-bar__short{display:inline}.vip-bar__txt{font-size:14px}.vip-bar__in{gap:8px;padding:9px 46px 9px 14px}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var bar = document.createElement('div');
  bar.className = 'vip-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Holiday VIP pricing offer');
  bar.innerHTML = ''
    + '<div class="vip-bar__in">'
    +   '<p class="vip-bar__txt">'
    +     '<span class="vip-bar__long">&#127876; <strong>Holiday VIP Pricing:</strong> 7% management fee for the first 8 new clients who sign by December 31</span>'
    +     '<span class="vip-bar__short">&#127876; <strong>Holiday VIP Pricing</strong> | Only 8 spots</span>'
    +   '</p>'
    +   '<a class="vip-bar__btn" href="' + LINK + '">See the offer</a>'
    + '</div>'
    + '<button type="button" class="vip-bar__x" aria-label="Close offer notice">&times;</button>';

  bar.querySelector('.vip-bar__x').addEventListener('click', function () {
    bar.parentNode.removeChild(bar);
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
  });

  function mount() { document.body.insertBefore(bar, document.body.firstChild); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
