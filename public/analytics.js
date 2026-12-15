// Fake "analytics" tag: 300 ms of main-thread work, like a heavy third-party script.
(function () {
  var end = performance.now() + 300;
  while (performance.now() < end) {}
  window.__analytics = { loadedAt: Date.now() };
})();
