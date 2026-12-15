// Fake third-party chat widget: heavy startup work, then a floating button.
(function () {
  var end = performance.now() + 400;
  while (performance.now() < end) {}
  var b = document.createElement('button');
  b.textContent = '💬 Chat';
  b.style.cssText = 'position:fixed;right:16px;bottom:16px;padding:12px 16px;border:0;border-radius:12px;background:#2b1d14;color:#fff;font:inherit;cursor:pointer';
  document.body.appendChild(b);
})();
