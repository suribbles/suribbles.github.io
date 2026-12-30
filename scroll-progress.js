/* Thin bar along the top edge that fills left to right as the page is scrolled. */
(function () {
  if (window.__scrollProgress) return;
  window.__scrollProgress = true;

  var root = document.documentElement;
  var style = document.createElement('style');
  style.textContent =
    '#scroll-progress{position:fixed;top:0;left:0;width:100%;height:4px;z-index:200;' +
    'background:var(--accent,#a9d1f9);transform:scaleX(0);transform-origin:0 50%;pointer-events:none}' +
    '@media print{#scroll-progress{display:none}}';
  document.head.appendChild(style);

  // Attached to <html>, not <body>, so it survives the page content being rendered.
  var bar = document.createElement('div');
  bar.id = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');

  var queued = false;
  function draw() {
    queued = false;
    if (!bar.isConnected) root.appendChild(bar);
    var max = root.scrollHeight - root.clientHeight;
    // Pages that barely scroll get no bar.
    var done = max > 40 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (max > 40 && max - window.scrollY < 1.5) done = 1;
    bar.style.transform = 'scaleX(' + done + ')';
  }
  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(draw); }
  }

  function start() {
    draw();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    // Page length changes as images load and sections open.
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(queue);
      ro.observe(root);
      ro.observe(document.body);
    }
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
