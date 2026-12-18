/* DarkroomMeter — behaviour events for GA4.
 *
 * The page already sends a page_view through gtag (G-GDYVRYCJWP). This file adds
 * the things GA4 cannot see by itself: how far down the page someone got, which
 * sections they actually read and for how long, which call to action they pressed,
 * which clip they played, and the darkroom-lamp toggle.
 *
 * Everything here reads the page; nothing changes it. Events are dropped silently
 * when gtag is blocked, so the page behaves the same either way.
 */
(function () {
  'use strict';

  if (typeof window.gtag !== 'function') return;

  var doc = document;
  var started = Date.now();
  var done = Object.create(null);

  /* Ko-fi product ids → the two products, so reports read "dongle", not a hash. */
  var KOFI = {
    '636cfb67aa': 'dongle',
    '84316fa3dc': 'seven-inch',
    'safelightio': 'shop'
  };

  function once(key) {
    if (done[key]) return false;
    done[key] = true;
    return true;
  }

  function trim(value, max) {
    var text = (value || '').replace(/\s+/g, ' ').trim();
    return text.length > max ? text.slice(0, max - 1) + '…' : text;
  }

  function elapsed() {
    return Math.round((Date.now() - started) / 100) / 10;
  }

  /* beacon:true keeps the hit alive when the click navigates away from the page. */
  function send(name, params, beacon) {
    var payload = params || {};
    if (beacon) payload.transport_type = 'beacon';
    try {
      window.gtag('event', name, payload);
    } catch (error) {}
  }

  function ownerId(el) {
    var owner = el.closest ? el.closest('[data-od-id]') : null;
    return owner ? owner.getAttribute('data-od-id') || '' : '';
  }

  function productFrom(href) {
    var match = href.match(/ko-fi\.com\/(?:s\/)?([^\/?#]+)/i);
    if (!match) return 'unknown';
    var slug = match[1].toLowerCase();
    return KOFI[slug] || slug;
  }

  /* ─── Scroll depth ────────────────────────────────────────────────
   * GA4's own scroll event only fires once, at 90%. These marks show whether
   * people stop at the pair band or read all the way to the buy block. */
  var marks = [25, 50, 75, 90, 100];

  function depthPercent() {
    var root = doc.scrollingElement || doc.documentElement;
    var vh = window.innerHeight || doc.documentElement.clientHeight;
    var scrollable = root.scrollHeight - vh;
    if (scrollable <= 0) return 100;
    var y = window.pageYOffset || window.scrollY || 0;
    return Math.min(100, Math.max(0, Math.round((y / scrollable) * 100)));
  }

  /* ─── Sections ────────────────────────────────────────────────────
   * A section counts as seen once 40% of it, or 40% of the viewport, is on
   * screen. Its view time accumulates while it is the dominant section and is
   * reported when the page is left. */
  var sections = [];
  var viewed = Object.create(null);
  var dwell = Object.create(null);
  var active = null;
  var activeSince = 0;

  function collectSections() {
    sections = [].slice
      .call(doc.querySelectorAll('section[id], section[data-od-id]'))
      .map(function (el) {
        return { el: el, name: el.getAttribute('data-od-id') || el.id || 'section' };
      });
  }

  function visibleShare(el) {
    var box = el.getBoundingClientRect();
    var vh = window.innerHeight || doc.documentElement.clientHeight;
    var shown = Math.min(box.bottom, vh) - Math.max(box.top, 0);
    if (shown <= 0) return 0;
    var reference = Math.min(box.height || 1, vh);
    return shown / reference;
  }

  function trackScroll() {
    var depth = depthPercent();
    for (var i = 0; i < marks.length; i++) {
      if (depth >= marks[i] && once('scroll:' + marks[i])) {
        send('scroll_depth', { percent: marks[i], on_page_s: elapsed() });
      }
    }

    var best = null;
    var bestShare = 0;
    for (var j = 0; j < sections.length; j++) {
      var share = visibleShare(sections[j].el);
      if (share > bestShare) {
        bestShare = share;
        best = sections[j];
      }
    }
    if (!best || bestShare < 0.4 || best.name === active) return;

    closeSection();
    active = best.name;
    activeSince = Date.now();
    if (!viewed[active]) {
      viewed[active] = true;
      send('section_view', { section: active, on_page_s: elapsed() });
    }
  }

  function closeSection() {
    if (active === null) return;
    var spent = Date.now() - activeSince;
    if (spent > 1000) dwell[active] = (dwell[active] || 0) + spent;
    activeSince = Date.now();
  }

  function flushDwell() {
    closeSection();
    for (var name in dwell) {
      if (!Object.prototype.hasOwnProperty.call(dwell, name)) continue;
      var ms = dwell[name];
      if (ms < 1500) continue;
      send('section_dwell', { section: name, dwell_ms: Math.round(ms / 100) * 100 }, true);
    }
    dwell = Object.create(null);
  }

  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    (window.requestAnimationFrame || function (fn) { setTimeout(fn, 16); })(function () {
      ticking = false;
      trackScroll();
    });
  }

  /* ─── Clicks ──────────────────────────────────────────────────────
   * One listener, bubble phase, so the page's own handlers have already run and
   * the safelight button's aria-pressed holds the new state. */
  doc.addEventListener('click', function (event) {
    var el = event.target;
    if (!el || !el.closest) return;

    var lamp = el.closest('[data-safelight-toggle]');
    if (lamp) {
      var pressed = lamp.getAttribute('aria-pressed') === 'true';
      send('ui_toggle', { ui: 'safelight', state: pressed ? 'on' : 'off', on_page_s: elapsed() });
      return;
    }

    var link = el.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    var abs = link.href || href;
    var cta = ownerId(link) || trim(link.textContent, 40);
    var section = active || 'top';

    if (/ko-fi\.com/i.test(abs)) {
      send('buy_click', { cta: cta, product: productFrom(abs), section: section, on_page_s: elapsed() }, true);
      return;
    }

    if (link.hasAttribute('download') || /\.(apk|zip|uf2|pdf)$/i.test(href)) {
      send('download_click', {
        cta: cta,
        file: trim(href.split('/').pop(), 60),
        section: section,
        on_page_s: elapsed()
      }, true);
      return;
    }

    if (/\/manual\//i.test(abs)) {
      send('manual_open', {
        cta: cta,
        doc: trim(href.split('/').slice(-2).join('/'), 60),
        section: section,
        on_page_s: elapsed()
      }, true);
      return;
    }

    if (/^https?:\/\//i.test(abs) && abs.indexOf(window.location.host) === -1) {
      var host = abs.replace(/^https?:\/\//i, '').split(/[\/?#]/)[0];
      send('outbound_click', { cta: cta, destination: host, section: section, on_page_s: elapsed() }, true);
      return;
    }

    if (href.charAt(0) === '#') {
      send('jump_click', {
        cta: cta,
        target: href.slice(1) || 'top',
        section: section,
        on_page_s: elapsed()
      });
    }
  }, false);

  /* ─── FAQ and paper list ──────────────────────────────────────────
   * Which questions people open says more than which ones they scroll past.
   * 'toggle' does not bubble, hence the capture listener. */
  doc.addEventListener('toggle', function (event) {
    var details = event.target;
    if (!details || details.tagName !== 'DETAILS' || !details.open) return;
    var summary = details.querySelector('summary');
    send('faq_open', {
      question: trim(summary ? summary.textContent : details.textContent, 80),
      section: active || 'top',
      on_page_s: elapsed()
    });
  }, true);

  /* ─── Clips ───────────────────────────────────────────────────────
   * Nine self-hosted mp4s; GA4's video engagement only covers YouTube. */
  [].slice.call(doc.querySelectorAll('video')).forEach(function (video) {
    var reel = video.closest('[data-od-id]');
    var name = reel ? reel.getAttribute('data-od-id') : 'reel';
    var titleEl = reel ? reel.querySelector('.reel-title') : null;
    var title = trim(titleEl ? titleEl.textContent : name, 40);

    video.addEventListener('play', function () {
      if (!once('reel:' + name)) return;
      send('reel_play', { reel: name, title: title, on_page_s: elapsed() });
    });

    video.addEventListener('timeupdate', function () {
      if (!video.duration) return;
      if (video.currentTime / video.duration < 0.9) return;
      if (!once('reel-complete:' + name)) return;
      send('reel_complete', { reel: name, title: title, clip_s: Math.round(video.duration) });
    });
  });

  /* ─── Wiring ──────────────────────────────────────────────────── */
  function init() {
    collectSections();
    trackScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    doc.addEventListener('visibilitychange', function () {
      if (doc.visibilityState === 'hidden') flushDwell();
    });
    window.addEventListener('pagehide', flushDwell);
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
