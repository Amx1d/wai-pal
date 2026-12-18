(function () {
  'use strict';

  var REPO = 'Amx1d/WAI-PAL-Releases';
  var ASSET = 'WAI-PAL-Setup.exe';
  var PAGE_ADDR = 'amx1d.github.io/wai-pal';

  var EN = {
    skip: 'Skip to content',
    title: 'Get WAI PAL on your PC',
    lead: 'WhatsApp, customer data, follow-ups and campaigns in one app.',
    btn: 'Download for Windows',
    started: 'Download started',
    retry: "Didn't start? Download again",
    soon: 'The first version is coming soon',
    soon_link: 'Follow the news in the community',
    mac: 'WAI PAL runs on Windows only',
    phone_h: 'Open this page on your computer',
    phone_p: 'WAI PAL is a Windows computer app and does not run on a phone. Send the link to yourself and open it on your computer.',
    phone_wa: 'Send the link to myself on WhatsApp',
    phone_copy: 'Copy the link',
    phone_copied: 'Link copied',
    phone_type: 'Or type this address in your computer’s browser:',
    warn_h: "Windows will warn you the first time. That's expected",
    warn_p: "WAI PAL is new and has no paid signature, so Windows doesn't know the publisher. It happens once, when you install. Updates after that install by themselves.",
    safety: 'Before "Run anyway", check two things: you downloaded it from this page, and the file name starts with <bdi dir="ltr" lang="en">WAI-PAL-Setup</bdi>. If the name is different, don\'t run it. Message us.',
    p1t: 'Illustration: the installer file',
    p2t: 'Illustration: the Windows warning window, with the More info link',
    p3t: 'Illustration: the Run anyway button',
    s1h: 'Open the file',
    s1p: 'Double-click <bdi dir="ltr" lang="en">WAI-PAL-Setup.exe</bdi> in your Downloads folder.',
    s2h: 'Click "More info"',
    s2p: 'On Arabic Windows it says «مزيد من المعلومات». On English Windows: <bdi dir="ltr" lang="en">More info</bdi>.',
    s3h: 'Click "Run anyway"',
    s3p: 'On Arabic Windows it says «تشغيل على أي حال».',
    pics: 'The pictures are drawings, not buttons.',
    after: "Then it installs and opens by itself. It doesn't need administrator rights.",
    help_h: 'Need help?',
    q1: "The browser says the file isn't commonly downloaded?",
    a1: 'In Edge: click ⋯ next to the file, then Keep, then Keep anyway.',
    q2: 'No "Run anyway" button?',
    a2: "Some new Windows 11 PCs block unsigned apps. Don't change your security settings. Message us and we'll sort it out with you.",
    sup_h: 'WAI PAL support',
    sup_p: "Message us on WhatsApp and we'll walk you through it.",
    sup_b: 'Message support',
    com_h: 'WAI PAL community',
    com_p: "Version news and collectors' questions. Don't post customer data there.",
    com_b: 'Join the community',
    foot: 'No sign-up, prices, tracking or cookies.'
  };
  var META_AR = 'آخر نسخة {v} · {size} · ويندوز 10 أو 11';
  var META_AR_SHORT = 'آخر نسخة · ويندوز 10 أو 11';
  var META_EN = 'Latest version {v} · {size} · Windows 10 or 11';
  var META_EN_SHORT = 'Latest version · Windows 10 or 11';

  var $ = function (id) { return document.getElementById(id); };
  var nodes = document.querySelectorAll('[data-i18n]');
  var AR = {};
  Array.prototype.forEach.call(nodes, function (n) {
    var k = n.getAttribute('data-i18n');
    if (!(k in AR)) AR[k] = n.innerHTML;
  });
  AR.phone_copied = 'تم نسخ الرابط';

  var lang = 'ar';
  var info = null; // {v, size} or null when unreadable
  var state = 'loading'; // loading | ok | none | unknown
  var isPhone = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  var isMac = !isPhone && /Mac/i.test(navigator.platform || navigator.userAgent) && !/Windows/i.test(navigator.userAgent);

  function t(k) { return lang === 'en' ? EN[k] : AR[k]; }

  function renderMeta() {
    var el = $('dl-meta');
    if (state === 'loading' || state === 'none') { el.textContent = ''; return; }
    var tpl, short;
    if (lang === 'en') { tpl = META_EN; short = META_EN_SHORT; } else { tpl = META_AR; short = META_AR_SHORT; }
    el.textContent = info ? tpl.replace('{v}', info.v).replace('{size}', info.size) : short;
    el.setAttribute('dir', 'auto');
  }

  function apply() {
    var de = document.documentElement;
    de.lang = lang;
    de.dir = lang === 'en' ? 'ltr' : 'rtl';
    Array.prototype.forEach.call(nodes, function (n) {
      var k = n.getAttribute('data-i18n');
      var val = t(k);
      if (val == null) return;
      if (n.tagName === 'TITLE') n.textContent = val; else n.innerHTML = val;
    });
    document.title = lang === 'en' ? 'Download WAI PAL' : 'تنزيل WAI PAL';
    var b = $('lang');
    b.textContent = lang === 'en' ? 'العربية' : 'English';
    b.lang = lang === 'en' ? 'ar' : 'en';
    b.setAttribute('aria-label', lang === 'en' ? 'عربي' : 'English');
    var cm = $('copy-msg');
    if (!cm.hidden) cm.textContent = t('phone_copied');
    renderMeta();
  }

  function setState(s) {
    state = s;
    var dl = $('dl');
    var none = s === 'none';
    $('dl-soon').hidden = !none;
    if (none) { dl.setAttribute('aria-disabled', 'true'); dl.removeAttribute('href'); dl.setAttribute('tabindex', '-1'); }
    renderMeta();
  }

  // --- platform
  if (isPhone) {
    document.body.classList.add('phone');
    $('dl-block').hidden = true;
    $('phone-block').hidden = false;
    var url = 'https://' + PAGE_ADDR + '/';
    $('wa-self').href = 'https://wa.me/?text=' + encodeURIComponent(url);
    $('copy').addEventListener('click', function () {
      var done = function () { var m = $('copy-msg'); m.hidden = false; m.textContent = t('phone_copied'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url); done(); });
      } else { fallbackCopy(url); done(); }
    });
  } else if (isMac) {
    var d = $('dl');
    d.setAttribute('aria-disabled', 'true'); d.removeAttribute('href'); d.setAttribute('tabindex', '-1');
    $('dl-mac').hidden = false;
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.className = 'sr-copy';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  // --- download pressed
  $('dl').addEventListener('click', function (e) {
    if (this.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
    $('dl-started').hidden = false;
    var s = $('steps');
    setTimeout(function () { s.scrollIntoView({ behavior: 'smooth', block: 'start' }); s.focus({ preventScroll: true }); }, 400);
  });

  // --- language
  $('lang').addEventListener('click', function () {
    lang = lang === 'en' ? 'ar' : 'en';
    try { localStorage.setItem('wp-lang', lang); } catch (e) {}
    apply();
  });
  try { if (localStorage.getItem('wp-lang') === 'en') lang = 'en'; } catch (e) {}
  apply();

  // --- latest release (public GitHub API, no key)
  if (!isPhone && !isMac) {
    fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) {
        if (r.status === 404) { setState('none'); return null; }
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
      })
      .then(function (j) {
        if (!j) return;
        var asset = (j.assets || []).filter(function (a) { return a.name === ASSET; })[0];
        if (!asset) { setState('none'); return; } // release exists but has no fixed-name file: the link would 404
        var v = String(j.tag_name || '').replace(/^v/i, '');
        info = v && asset.size ? { v: v, size: Math.round(asset.size / 1048576) + ' MB' } : null;
        setState('ok');
        apply();
      })
      .catch(function () { info = null; setState('unknown'); });
  }
})();
