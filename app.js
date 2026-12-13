/* أكاديمية سند — سكربت الموقع
   رقم واتساب الأكاديمية في مكان واحد فقط. */
var WA_NUMBER = '201273681231';

function waLink(text) {
  return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
}

(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- روابط واتساب الثابتة ---------- */
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.setAttribute('href', waLink(el.getAttribute('data-wa')));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  /* ---------- قائمة الجوال ---------- */
  var burger = document.querySelector('.burger');
  var mobileNav = document.getElementById('mobile-nav');
  if (burger && mobileNav) {
    var closeBtn = mobileNav.querySelector('.close');
    var setNav = function (open) {
      mobileNav.setAttribute('data-open', open ? 'true' : 'false');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) { var f = mobileNav.querySelector('a, button'); if (f) f.focus(); }
    };
    burger.addEventListener('click', function () {
      setNav(mobileNav.getAttribute('data-open') !== 'true');
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { setNav(false); burger.focus(); });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.getAttribute('data-open') === 'true') { setNav(false); burger.focus(); }
    });
  }

  /* ---------- قائمة المناهج المنسدلة ---------- */
  var menus = document.querySelectorAll('.has-menu');
  menus.forEach(function (menu) {
    var btn = menu.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.getAttribute('data-open') === 'true';
      menus.forEach(function (m) { m.setAttribute('data-open', 'false'); });
      menu.setAttribute('data-open', open ? 'false' : 'true');
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  });
  document.addEventListener('click', function () {
    menus.forEach(function (m) {
      m.setAttribute('data-open', 'false');
      var b = m.querySelector('button');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    menus.forEach(function (m) {
      m.setAttribute('data-open', 'false');
      var b = m.querySelector('button');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- بطاقة الطلب ---------- */
  var groups = document.querySelectorAll('.chips[data-group]');
  if (!groups.length) return;

  var state = {};
  groups.forEach(function (group) {
    var name = group.getAttribute('data-group');
    var pressed = group.querySelector('.chip[aria-pressed="true"]');
    state[name] = pressed ? pressed.getAttribute('data-value') : '';
    group.addEventListener('click', function (event) {
      var chip = event.target.closest('.chip');
      if (!chip || !group.contains(chip)) return;
      group.querySelectorAll('.chip').forEach(function (other) {
        other.setAttribute('aria-pressed', other === chip ? 'true' : 'false');
      });
      state[name] = chip.getAttribute('data-value');
      render();
    });
  });

  var summary = document.getElementById('summary');
  var requestLink = document.getElementById('request-link');
  var stickyLink = document.getElementById('sticky-link');
  var applyLink = document.getElementById('apply-link');
  var nameInput = document.getElementById('t-name');
  var subjectInput = document.getElementById('t-subject');

  function parentMessage() {
    return 'السلام عليكم، أنا ولي أمر وأبحث عن مدرّس مع أكاديمية سند. المنهج: ' +
      state.curriculum + ' — المرحلة: ' + state.stage + ' — المادة: ' + state.subject + '.';
  }

  function teacherMessage() {
    var name = (nameInput && nameInput.value || '').trim();
    var subject = (subjectInput && subjectInput.value || '').trim();
    return 'السلام عليكم، أنا مدرّس وأرغب في الانضمام إلى أكاديمية سند. الاسم: ' +
      (name || '(اكتب اسمك)') + ' — المادة: ' + (subject || '(اكتب مادتك)') +
      ' — المرحلة: ' + state.stage + ' — المنهج الذي لديّ خبرة فيه: ' + state.curriculum + '.';
  }

  function render() {
    var text = summary ? parentMessage() : teacherMessage();
    if (summary) {
      summary.innerHTML = 'طلبك: <b>' + state.curriculum + '</b> — ' + state.stage + ' — ' + state.subject;
    }
    [requestLink, stickyLink, applyLink].forEach(function (link) {
      if (!link) return;
      link.setAttribute('href', waLink(text));
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener');
    });
  }

  [nameInput, subjectInput].forEach(function (input) {
    if (input) input.addEventListener('input', render);
  });

  render();

  /* ---------- زر واتساب الثابت ---------- */
  if (stickyLink) {
    var onScroll = function () {
      var show = window.scrollY > 560;
      var bar = stickyLink.closest('.sticky-cta');
      if (bar) bar.setAttribute('data-show', show ? 'true' : 'false');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- ظهور هادئ ---------- */
  var reveal = document.querySelectorAll('[data-reveal]');
  if (reveal.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('in'); });
  }
})();
