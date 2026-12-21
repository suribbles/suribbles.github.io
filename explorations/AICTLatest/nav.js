// Floating prototype navigation: Prev / position / Next / All screens.
(function () {
  var SCREENS = [
    ['Main', 'Home'],
    ['Inventory', 'AI asset inventory'],
    ['Security', 'Security and access'],
    ['AssetDetail', 'Insights · Monitor'],
    ['Value', 'Insights · Value'],
    ['AskResults', 'Ask · Top agents by value'],
    ['AgentOverview', 'Agent · Overview'],
    ['AgentDetails', 'Agent · Details'],
    ['AgentMonitor', 'Agent · Monitor'],
    ['AgentRisk', 'Agent · Risk & compliance'],
    ['AgentValue', 'Agent · Value & engagement'],
    ['MNotify', 'Mobile · Notification'],
    ['MHome', 'Mobile · Home'],
    ['MAlert', 'Mobile · Alert'],
    ['MScout', 'Mobile · Fix it'],
    ['MDone', 'Mobile · Done'],
    ['V1Main', 'v1 · Home'],
    ['V1Inventory', 'v1 · AI asset inventory'],
    ['V1Security', 'v1 · Security and access']
  ];
  var file = decodeURIComponent(location.pathname.split('/').pop() || '');
  var name = file.replace(/\.dc\.html$/, '');
  var i = -1;
  for (var k = 0; k < SCREENS.length; k++) if (SCREENS[k][0] === name) i = k;
  if (i < 0) return;

  var css = '.pnav{position:fixed;right:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:2px;max-width:calc(100vw - 32px);box-sizing:border-box;background:#0E1726;color:#fff;border-radius:999px;padding:5px;font:600 13px/18px Lato,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.28)}' +
    '.pnav a,.pnav .off{color:#fff;text-decoration:none;padding:8px 12px;border-radius:999px;white-space:nowrap}' +
    '.pnav a:hover{background:#2A3547}.pnav a:focus-visible{outline:2px solid #4AAE9B;outline-offset:-2px}' +
    '.pnav .off{color:#7C8494}.pnav .lbl{padding:0 8px;color:#D5DAE1;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}' +
    '.pnav .all{background:#2A3547}' +
    '@media(max-width:700px){.pnav .nm{display:none}.pnav{left:16px;justify-content:space-between}}' +
    '@media print{.pnav{display:none}}';

  function link(idx, text) {
    if (idx < 0 || idx >= SCREENS.length) return '<span class="off" aria-disabled="true">' + text + '</span>';
    return '<a href="' + SCREENS[idx][0] + '.dc.html">' + text + '</a>';
  }

  function mount() {
    if (!document.getElementById('pnav-css')) {
      var st = document.createElement('style');
      st.id = 'pnav-css';
      st.textContent = css;
      document.head.appendChild(st);
    }
    if (document.querySelector('nav.pnav')) return;
    var nav = document.createElement('nav');
    nav.className = 'pnav';
    nav.setAttribute('aria-label', 'Prototype navigation');
    nav.innerHTML = link(i - 1, '‹ Prev') +
      '<span class="lbl">' + (i + 1) + ' / ' + SCREENS.length + '<span class="nm"> · ' + SCREENS[i][1].replace(/&/g, '&amp;') + '</span></span>' +
      link(i + 1, 'Next ›') +
      '<a class="all" href="index.html">All screens</a>';
    document.body.appendChild(nav);
  }

  // Keyboard: left and right arrows move between screens.
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (e.altKey || e.ctrlKey || e.metaKey || (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))) return;
    if (e.key === 'ArrowLeft' && i > 0) location.href = SCREENS[i - 1][0] + '.dc.html';
    if (e.key === 'ArrowRight' && i < SCREENS.length - 1) location.href = SCREENS[i + 1][0] + '.dc.html';
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  // The page renders after load; put the bar back if the render replaced the body's contents.
  var tries = 0, timer = setInterval(function () { mount(); if (++tries > 20) clearInterval(timer); }, 250);
})();
