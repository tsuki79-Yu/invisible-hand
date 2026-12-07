/* Visitor stats with GoatCounter (https://www.goatcounter.com).
   Privacy-friendly: no cookies, no personal data, nothing that follows people across websites.
   It counts:
   - page views: each section a visitor opens (/today, /learn, /topic/inflation, /laws, /law/commons...)
   - engagement events: quiz completed, history chain finished, law story finished, Yu's tour started,
     feedback sent, country picked, Gen Z mode, presentation mode, search used.
   Your GoatCounter code lives in data/config.js (goatcounter). Leave it empty to switch counting off.
   Visits from localhost (testing on your own computer) are not counted. */
(function () {
  'use strict';
  var code = window.IH_CONFIG && window.IH_CONFIG.goatcounter;
  if (!code || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return;

  var queue = [], ready = false;
  function send(o) {
    if (ready && window.goatcounter && window.goatcounter.count) { try { window.goatcounter.count(o); } catch (e) { /* never break the site */ } }
    else if (queue.length < 30) queue.push(o);
  }

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + code + '.goatcounter.com/count');
  s.setAttribute('data-goatcounter-settings', '{"no_onload": true}'); // we count each section ourselves
  s.onload = function () { ready = true; var q = queue; queue = []; q.forEach(send); };
  document.head.appendChild(s);

  /* page views: the site uses #sections, so each one is counted as its own page */
  function pagePath() {
    var h = (location.hash || '#today').slice(1);
    if (h.indexOf('topic-') === 0) return '/topic/' + h.slice(6);
    if (h.indexOf('law-') === 0) return '/law/' + h.slice(4);
    if (h.indexOf('case-') === 0) return '/case/' + h.slice(5);
    return '/' + (h || 'today');
  }
  var last = '';
  function countPage() {
    var p = pagePath(); if (p === last) return; last = p;
    send({ path: p, title: document.title });
  }
  setTimeout(countPage, 50); // after the first section has rendered and set the title
  window.addEventListener('hashchange', function () { setTimeout(countPage, 50); });

  /* engagement events */
  var seen = {};
  function event(name, once) {
    if (once) { if (seen[name]) return; seen[name] = 1; }
    send({ path: name, title: name, event: true });
  }
  document.addEventListener('ih:track', function (e) { var d = e.detail || {}; if (d.name) event(d.name, d.once); });
  document.addEventListener('ih:quiz', function (e) {
    var d = e.detail || {};
    if (d.answered === d.total) event('quiz-completed/' + d.id);
  });
  document.addEventListener('ih:chain', function (e) {
    var d = e.detail || {};
    if (d.n && d.idx === d.n - 1 && d.id && d.id.indexOf('law-') !== 0) event('history-finished/' + d.id, true);
  });
})();
