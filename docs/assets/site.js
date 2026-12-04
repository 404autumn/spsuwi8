// Progressive enhancement only: every page works as static links and selectable text.
(function () {
  var ko = document.documentElement.lang === 'ko';
  var text = ko
    ? { copy: '복사', copied: '복사했어요. 붙여넣기 전에 내용을 확인하세요.', manual: '자동 복사를 사용할 수 없어 내용을 선택했어요. Ctrl+C(맥은 Cmd+C)로 복사하세요.' }
    : { copy: 'Copy', copied: 'Copied. Check the first line and content before pasting.', manual: 'Clipboard unavailable. The text is selected; press Ctrl+C (Cmd+C on Mac) to copy.' };
  // Remember only an explicit language choice; direct language URLs always win.
  document.querySelectorAll('[data-lang]').forEach(function (link) {
    link.addEventListener('click', function () {
      try { localStorage.setItem('spsuwi8-lang', link.getAttribute('data-lang')); } catch (e) { /* storage unavailable */ }
    });
  });
  // Optional prompt selection: use the same text-copy path as all other buttons.
  document.querySelectorAll('.planning-examples').forEach(function (group) {
    var controls = group.querySelector('[data-prompt-selection]');
    var choices = Array.from(group.querySelectorAll('[data-prompt-select]'));
    if (!controls || !choices.length) return;
    var combined = controls.querySelector('.prompt-combined');
    var copy = controls.querySelector('[data-copy]');
    var count = controls.querySelector('[data-prompt-count]');
    if (!combined || !copy || !count) return;
    controls.hidden = false;
    choices.forEach(function (choice) { choice.closest('label').hidden = false; });
    var update = function () {
      var values = choices.filter(function (choice) { return choice.checked; }).map(function (choice) {
        return document.getElementById(choice.getAttribute('data-prompt-select'));
      }).filter(Boolean).map(function (target) { return target.textContent; });
      combined.textContent = values.join('\n\n');
      combined.hidden = !values.length;
      copy.disabled = !values.length;
      count.textContent = ko ? '선택한 요청 ' + values.length + '개' : values.length + ' selected requests';
    };
    choices.forEach(function (choice) { choice.addEventListener('change', update); });
    update();
  });
  // Fragment targets remain reachable inside nested native disclosures.
  function revealTarget(hash) {
    if (!hash || hash.length < 2) return;
    var target = document.getElementById(hash.slice(1));
    if (!target) return;
    for (var element = target; element; element = element.parentElement) {
      if (element.tagName === 'DETAILS') element.open = true;
    }
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () { revealTarget(link.hash); });
  });
  window.addEventListener('hashchange', function () { revealTarget(location.hash); });
  revealTarget(location.hash);
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    var target = document.getElementById(button.getAttribute('data-copy'));
    if (!target) return;
    button.hidden = false;
    if (!button.textContent.trim()) button.textContent = text.copy;
    var status = document.createElement('span');
    status.className = 'copy-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    button.after(status);
    button.addEventListener('click', function () {
      var select = function () {
        var range = document.createRange();
        range.selectNodeContents(target);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = text.manual;
      };
      if (!navigator.clipboard || !window.isSecureContext) return select();
      navigator.clipboard.writeText(target.textContent).then(function () {
        status.textContent = text.copied;
      }, select);
    });
  });
})();
