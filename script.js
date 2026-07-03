/* ------------------------------------------------------------
   BesideMe landing — click/tap-to-copy email buttons.
   Every element with .js-copy copies its data-copy-email value,
   flips its label to "Copied!" with a check icon, then reverts.
   Works on desktop + mobile, with an offline (file://) fallback.
   ------------------------------------------------------------ */
(function () {
  var REVERT_MS = 1900;

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { ta.setSelectionRange(0, text.length); } catch (e) {}
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {}
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  document.querySelectorAll('.js-copy').forEach(function (btn) {
    var email = btn.getAttribute('data-copy-email');
    var origIcon = btn.getAttribute('data-icon') || 'ph ph-copy';
    var label = btn.querySelector('.copy-label');
    var icon = btn.querySelector('.copy-icon');
    var origLabel = label ? label.textContent : '';
    var timer = null;

    btn.addEventListener('click', function () {
      copyText(email);
      if (label) label.textContent = 'Copied!';
      if (icon) icon.className = 'copy-icon ph-fill ph-check-circle';
      btn.classList.add('is-copied');

      clearTimeout(timer);
      timer = setTimeout(function () {
        if (label) label.textContent = origLabel;
        if (icon) icon.className = 'copy-icon ' + origIcon;
        btn.classList.remove('is-copied');
      }, REVERT_MS);
    });
  });
})();
