/* أكاديمية سند — رقم واتساب الأكاديمية في مكان واحد */
var WA_NUMBER = '201273681231';
function waLink(text) {
  return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
}
(function () {
  // روابط واتساب الثابتة
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.setAttribute('href', waLink(el.getAttribute('data-wa')));
    el.setAttribute('target', '_blank');
  });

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

  function message() {
    if (summary) {
      return 'السلام عليكم، أنا ولي أمر وأبحث عن مدرّس مع أكاديمية سند. المنهج: ' +
        state.curriculum + ' — المرحلة: ' + state.stage + ' — المادة: ' + state.subject + '.';
    }
    var name = (document.getElementById('t-name') || {}).value || '';
    var subject = (document.getElementById('t-subject') || {}).value || '';
    return 'السلام عليكم، أنا مدرّس وأرغب في الانضمام إلى أكاديمية سند. الاسم: ' +
      (name.trim() || '(اكتب اسمك)') + ' — المادة: ' + (subject.trim() || '(اكتب مادتك)') +
      ' — المرحلة: ' + state.stage + ' — المنهج الذي لديّ خبرة فيه: ' + state.curriculum + '.';
  }

  function render() {
    var text = message();
    if (summary) summary.textContent = 'طلبك: ' + state.curriculum + ' — ' + state.stage + ' — ' + state.subject;
    [requestLink, stickyLink].forEach(function (link) {
      if (link) { link.setAttribute('href', waLink(text)); link.setAttribute('target', '_blank'); }
    });
    var applyLink = document.getElementById('apply-link');
    if (applyLink) { applyLink.setAttribute('href', waLink(text)); applyLink.setAttribute('target', '_blank'); }
  }

  ['t-name', 't-subject'].forEach(function (id) {
    var input = document.getElementById(id);
    if (input) input.addEventListener('input', render);
  });

  render();
})();
