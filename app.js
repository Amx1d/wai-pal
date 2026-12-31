/* WAI PAL download page. No trackers, no cookies. The only outside call is GitHub's public releases API. */
(function () {
  'use strict';

  var REPO = 'Amx1d/WAI-PAL-Releases';
  var ASSET = 'WAI-PAL-Setup.exe';
  var PAGE_URL = 'https://amx1d.github.io/wai-pal/';
  var root = document.documentElement;

  function stored(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // ---- runs in <head>, before the page is drawn: theme and language without a flash
  var mqDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var themeChoice = stored('wp-theme'); // 'dark' | 'light' | null (follow the device)
  if (themeChoice !== 'dark' && themeChoice !== 'light') themeChoice = null;
  function effectiveTheme() { return themeChoice || (mqDark && mqDark.matches ? 'dark' : 'light'); }
  root.setAttribute('data-theme', effectiveTheme());

  var lang = stored('wp-lang') === 'en' ? 'en' : 'ar';
  if (lang === 'en') { root.lang = 'en'; root.dir = 'ltr'; root.classList.add('pending'); }
  setTimeout(function () { root.classList.remove('pending'); }, 1500); // never leave the page hidden

  var EN = {
    skip: 'Skip to content',
    nav_label: 'Page sections',
    nav1: 'What it does', nav2: 'Download and install', nav3: 'Help',
    theme: 'Dark mode', hd_dl: 'Download',
    eyebrow: 'For collectors · on Windows',
    title: 'All your collection work in one app',
    lead: "Your WhatsApp numbers, customer wallet, follow-ups and campaigns, all in front of you. And follow-ups are saved on the company's site for you.",
    btn: 'Download for Windows',
    started: 'The download has started.',
    retry: "Didn't start? Download it again",
    soon: 'The first version is coming soon',
    soon_link: 'Follow the news in the community',
    mac: 'WAI PAL runs on Windows only',
    warn_link: 'Windows will warn you the first time. See what to do',
    shots_note: 'Screens from the app, with made-up data',
    phone_h: 'Open this page on your PC',
    phone_p: "WAI PAL is a PC app (Windows) and doesn't run on a phone. Send yourself the link and open it on your PC.",
    phone_wa: 'Send the link to myself on WhatsApp',
    phone_copy: 'Copy the link',
    phone_copied: 'Link copied',
    phone_type: "Or type this address in your PC's browser:",
    vid_btn: 'Play the video',
    vid_h: 'See WAI PAL in 80 seconds',
    vid_p: "A short video of a collector's day with WAI PAL, from the morning to the last follow-up.",
    vid_l1: 'Every morning: what needs your attention',
    vid_l2: 'The chat and Quick Follow-Up',
    vid_l3: 'Send by link and campaigns',
    vid_l4: 'The shared customer',
    vid_note: 'It plays only when you press it. In Arabic.',
    vid_label: 'WAI PAL video, 80 seconds',
    f_h: 'What WAI PAL does',
    f_lead: 'What used to take copying and pasting between three screens is now in one place.',
    f1_h: "From the chat itself, the follow-up is saved on the company's site",
    f1_p: "Press Quick Follow-Up beside the chat and choose the status. The app saves it on the company's site for you.",
    f2_h: 'Every morning, it tells you what needs your attention',
    f2_p: "Today's promises, follow-ups that weren't saved, a number that dropped: all on Home.",
    f3_h: 'All your WhatsApp numbers in one window',
    f3_p: 'Link your numbers by scanning a code, and answer everyone from one place.',
    f4_h: 'The wallet from Excel or Drive',
    f4_p: 'Import the customer file in one press, then search by name or filter those with a promise.',
    f5_h: 'Campaigns in turn, at a calm pace',
    f5_p: 'They move across your numbers with gaps, and carry on by themselves tomorrow.',
    f6_h: 'Pick the customers, and each gets the message with their name',
    f6_p: 'Send by link: from your numbers in turn, and each follow-up is saved by itself.',
    f7_h: 'The payment link goes out in one press',
    f7_p: "One message with the customer's debts and their links, and the follow-up is saved by itself.",
    f8_h: 'A shared customer? Share it as a picture',
    f8_p: 'The app tells you when a customer is shared with a colleague, and prepares a picture you copy and send.',
    f9_h: 'It speaks to you in your form, with a dark mode',
    f9_p: 'Whether you are a man or a woman, in Arabic or English.',
    f10_h: 'Your streak 🔥',
    f10_p: 'Every day you work yourself counts, and you see your days in a row.',
    soon_badge: 'Soon',
    s1_h: 'Translation',
    s1_p: 'A customer writes in another language? WAI PAL translates it for you.',
    s2_h: 'Ranking and prizes',
    s2_p: 'A friendly competition among colleagues.',
    lock: 'Your data is encrypted, on your PC only.',
    alt_home: 'The WAI PAL Home screen: the numbers on top, "Needs your attention", and the streak and campaigns on the left (shown in Arabic)',
    alt_followup: 'A chat with the Quick Follow-Up panel beside it (shown in Arabic)',
    alt_wallet: 'The customer data screen: the wallet table and one customer\u2019s card (shown in Arabic)',
    alt_campaigns: 'The campaigns screen: two campaigns running "as fast as is safe" (shown in Arabic)',
    warn_h: "Windows will warn you the first time. That's expected",
    warn_p: "WAI PAL is new and has no paid signature, so Windows doesn't know the publisher. It happens once, when you install. Updates after that install by themselves.",
    safety: 'Before "Run anyway", check two things: you downloaded it from this page, and the file name starts with <b class="ltr" lang="en">WAI-PAL-Setup</b>. If the name is different, don\'t run it. Message us.',
    alt_step1: 'Drawing: the file WAI-PAL-Setup.exe in the Downloads folder',
    alt_step2: 'The Windows warning window, with a marker on the More info link',
    alt_step3: 'The Windows warning window, with a marker on the Run anyway button',
    s1h: 'Open the file',
    s1p: 'Double-click <span class="ltr">WAI-PAL-Setup.exe</span> in your Downloads folder.',
    s2h: 'Click "More info"',
    s2p: 'In Arabic Windows: <span lang="ar" dir="rtl">«مزيد من المعلومات»</span>.',
    s3h: 'Click "Run anyway"',
    s3p: 'In Arabic: <span lang="ar" dir="rtl">«تشغيل على أي حال»</span>.',
    pics: 'The pictures are from English Windows. Yours may be in Arabic; the place is the same.',
    after: 'Then it installs by itself and opens. No admin rights needed.',
    next_h: 'And once it opens?',
    next1: 'Create your account',
    next2: 'Choose your company and link your login',
    next3: 'Link WhatsApp by scanning the code',
    next4: 'Import your wallet',
    next_line: 'And the first time, "Let\'s start" walks you through both steps.',
    help_h: 'Need help?',
    q1: "The browser says the file isn't commonly downloaded?",
    a1: 'In Edge: click ⋯ next to the file, then Keep, then Keep anyway.',
    q2: 'No "Run anyway" button?',
    a2: "Some new Windows 11 PCs block unsigned apps. Don't change your security settings. Message us and we'll sort it out with you.",
    q3: 'Does it run on a Mac or a phone?',
    a3: 'No. Windows 10 or 11 only.',
    sup_h: 'WAI PAL support',
    sup_p: "Message us on WhatsApp and we'll walk you through it.",
    sup_b: 'Message support',
    com_h: 'WAI PAL community',
    com_p: "Version news and collectors' questions. Don't post customer data there.",
    com_b: 'Join the community',
    foot1: 'WAI PAL is an independent tool, not affiliated with WhatsApp.',
    foot2: 'No sign-up, tracking or cookies.'
  };
  var AR = { phone_copied: 'انتسخ الرابط', vid_label: 'فيديو WAI PAL، 80 ثانية' };
  var META = {
    ar: { pre: 'آخر نسخة', os: 'ويندوز 10 أو 11' },
    en: { pre: 'Latest version', os: 'Windows 10 or 11' }
  };

  function init() {
    var $ = function (id) { return document.getElementById(id); };
    // the footer year is always this year (no year written in the page)
    $('yr').textContent = ' ' + new Date().getFullYear();
    var all = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
    var ATTRS = [['data-i18n', null], ['data-i18n-alt', 'alt'], ['data-i18n-aria', 'aria-label']];

    // Arabic is the page as written; remember it so the switch can go back
    ATTRS.forEach(function (a) {
      all('[' + a[0] + ']').forEach(function (n) {
        var k = n.getAttribute(a[0]);
        if (!(k in AR)) AR[k] = a[1] ? n.getAttribute(a[1]) : n.innerHTML;
      });
    });
    function t(k) { return (lang === 'en' ? EN[k] : AR[k]) || AR[k] || ''; }

    var ua = navigator.userAgent || '';
    var isPhone = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    var isMac = !isPhone && /Mac/i.test(navigator.platform || ua) && !/Windows/i.test(ua);
    var state = 'loading'; // loading | ok | none | unknown
    var info = null;       // {v, size} when the release could be read
    var copiedUntil = 0;

    function renderMeta() {
      all('.js-meta').forEach(function (el) {
        el.textContent = '';
        el.hidden = state === 'none' || isMac; // no empty line where another message shows
        if (state === 'loading' || state === 'none' || isMac) return;
        var m = META[lang];
        el.appendChild(document.createTextNode(m.pre + ' '));
        if (info) {
          [info.v, info.size].forEach(function (x) {
            var s = document.createElement('span'); s.className = 'ltr'; s.textContent = x;
            el.appendChild(s); el.appendChild(document.createTextNode(' · '));
          });
        } else {
          el.appendChild(document.createTextNode('· '));
        }
        el.appendChild(document.createTextNode(m.os));
      });
    }

    function apply() {
      root.lang = lang;
      root.dir = lang === 'en' ? 'ltr' : 'rtl';
      ATTRS.forEach(function (a) {
        all('[' + a[0] + ']').forEach(function (n) {
          var val = t(n.getAttribute(a[0]));
          if (!val) return;
          if (a[1]) n.setAttribute(a[1], val); else n.innerHTML = val;
        });
      });
      document.title = lang === 'en' ? 'Download WAI PAL' : 'تنزيل WAI PAL';
      $('lang-t').textContent = lang === 'en' ? 'العربية' : 'English';
      $('lang').lang = lang === 'en' ? 'ar' : 'en';
      if (Date.now() < copiedUntil) $('copy-t').textContent = t('phone_copied');
      var v = document.querySelector('#vid-frame video');
      if (v) v.setAttribute('aria-label', t('vid_label'));
      renderMeta();
      root.classList.remove('pending');
    }

    // ---- theme: follows the device until the button is pressed, then remembered
    function applyTheme() {
      var th = effectiveTheme();
      root.setAttribute('data-theme', th);
      $('theme').setAttribute('aria-pressed', th === 'dark' ? 'true' : 'false');
    }
    $('theme').addEventListener('click', function () {
      themeChoice = effectiveTheme() === 'dark' ? 'light' : 'dark';
      store('wp-theme', themeChoice);
      applyTheme();
    });
    if (mqDark) {
      var onMq = function () { if (!themeChoice) applyTheme(); };
      if (mqDark.addEventListener) mqDark.addEventListener('change', onMq); else if (mqDark.addListener) mqDark.addListener(onMq);
    }
    applyTheme();

    // ---- language
    $('lang').addEventListener('click', function () {
      lang = lang === 'en' ? 'ar' : 'en';
      store('wp-lang', lang);
      apply();
    });

    // ---- download buttons
    var dls = all('.js-dl');
    function disable() {
      dls.forEach(function (a) { a.setAttribute('aria-disabled', 'true'); a.removeAttribute('href'); a.setAttribute('tabindex', '-1'); });
      $('hd-dl').hidden = true;
    }
    function setState(s) {
      state = s;
      if (s === 'none') { disable(); all('.js-soon').forEach(function (n) { n.hidden = false; }); }
      renderMeta();
    }
    dls.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (a.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
        all('.js-started').forEach(function (n) { n.hidden = false; });
        var sec = $('install');
        setTimeout(function () {
          sec.scrollIntoView({ block: 'start' });
          try { sec.focus({ preventScroll: true }); } catch (err) {}
        }, 400);
      });
    });

    // ---- device
    if (isPhone) {
      document.body.classList.add('phone');
      $('dl-block').hidden = true;
      $('phone-block').hidden = false;
      $('hd-dl').hidden = true;
      // the video gets its own section; the top shows the Quick Follow-Up window
      $('vslot').appendChild($('vid-frame'));
      var shot = $('hero-shot');
      shot.src = 'img/screen-followup.jpg';
      shot.setAttribute('data-i18n-alt', 'alt_followup');
      shot.alt = AR.alt_followup;
      $('wa-self').href = 'https://wa.me/?text=' + encodeURIComponent(PAGE_URL);
      $('copy').addEventListener('click', function () {
        var done = function () {
          copiedUntil = Date.now() + 2000;
          $('copy-t').textContent = t('phone_copied');
          $('copy-live').textContent = t('phone_copied');
          setTimeout(function () { $('copy-t').textContent = t('phone_copy'); $('copy-live').textContent = ''; }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(PAGE_URL).then(done, function () { fallbackCopy(PAGE_URL); done(); });
        } else { fallbackCopy(PAGE_URL); done(); }
      });
    } else if (isMac) {
      disable();
      all('.js-mac').forEach(function (n) { n.hidden = false; });
    }

    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.className = 'sr';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }

    // ---- the header's small download button, once the big one has scrolled away (not on phones)
    if (!isPhone && !isMac && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var away = !entries[0].isIntersecting;
        $('hd-dl').hidden = !(away && state !== 'none');
      }, { rootMargin: '-72px 0px 0px 0px' }).observe($('dl'));
    }

    // ---- video: nothing loads until it is pressed; then it plays in its place with the browser's controls
    var vid = $('vid');
    vid.addEventListener('click', function (e) {
      e.preventDefault();
      var frame = $('vid-frame');
      var v = document.createElement('video');
      v.controls = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.preload = 'none';
      v.poster = 'img/video-poster.jpg';
      v.setAttribute('aria-label', t('vid_label'));
      v.addEventListener('error', function () { // the file is missing: put the poster link back
        if (v.parentNode) frame.replaceChild(vid, v);
      });
      v.src = vid.getAttribute('href');
      frame.replaceChild(v, vid);
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
      try { v.focus({ preventScroll: true }); } catch (err) {}
    });

    // ---- sections rise in once (never with reduced motion, never without the observer)
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      root.classList.add('rv-on');
      all('.rv').forEach(function (n) { io.observe(n); });
      // a jump by link or keyboard must never land on something still hidden
      document.addEventListener('focusin', function (e) {
        var p = e.target.closest ? e.target.closest('.rv') : null;
        if (p) p.classList.add('in');
      });
    }

    apply();

    // ---- latest release: version and size are read, never typed
    if (!isPhone && !isMac && window.fetch) {
      // the list (not /releases/latest) answers 200 with [] while nothing is published, so the console stays clean
      fetch('https://api.github.com/repos/' + REPO + '/releases?per_page=10', { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('http ' + r.status);
          return r.json();
        })
        .then(function (list) {
          // "latest" on GitHub = the newest release that is neither a draft nor a pre-release
          var j = (Array.isArray(list) ? list : []).filter(function (x) { return x && !x.draft && !x.prerelease; })[0];
          if (!j) { setState('none'); return; }
          var asset = (j.assets || []).filter(function (a) { return a.name === ASSET; })[0];
          if (!asset) { setState('none'); return; } // a release without the fixed-name file: the link would 404
          var m = /^v?(\d+\.\d+\.\d+)$/.exec(String(j.tag_name || ''));
          info = m && asset.size > 0 ? { v: m[1], size: Math.round(asset.size / 1048576) + ' MB' } : null;
          setState('ok');
        })
        .catch(function () { info = null; setState('unknown'); });
    } else if (!isPhone && !isMac) {
      setState('unknown');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
