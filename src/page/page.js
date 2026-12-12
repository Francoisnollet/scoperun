(function () {
  'use strict';
  var data = {};
  try { data = JSON.parse(document.getElementById('scoperun-data').textContent); } catch (e) { /* page still readable */ }

  var toast = document.getElementById('toast');
  var toastTimer;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2600);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy')); }
      catch (err) { reject(err); }
      finally { document.body.removeChild(ta); }
    });
  }

  function copyPrompt(step) {
    if (!data.prompt) return;
    var n = String(step || 1);
    var text = data.prompt.split('[N]').join(n);
    copyText(text).then(function () { say((data.copiedStep || data.copied).split('{n}').join(n)); }, function () {
      var pre = document.querySelector('.sec.prompt pre');
      if (pre) {
        var range = document.createRange();
        range.selectNodeContents(pre);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  }

  var btnPrompt = document.getElementById('btn-prompt');
  var stepSelect = document.getElementById('step-select');
  if (btnPrompt) btnPrompt.addEventListener('click', function () { copyPrompt(stepSelect ? stepSelect.value : 1); });
  document.querySelectorAll('.copy-prompt').forEach(function (b) {
    b.addEventListener('click', function () { copyPrompt(b.getAttribute('data-step')); });
  });

  var btnMd = document.getElementById('btn-md');
  if (btnMd) btnMd.addEventListener('click', function () {
    var blob = new Blob([data.markdown || ''], { type: 'text/markdown;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = data.fileName || 'SCOPE.md';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1000);
  });

  var btnPdf = document.getElementById('btn-pdf');
  if (btnPdf) btnPdf.addEventListener('click', function () {
    say(data.pdfHint);
    document.querySelectorAll('details').forEach(function (d) { d.open = true; });
    setTimeout(function () { window.print(); }, 350);
  });

  // Mobile: table of contents starts closed.
  if (window.matchMedia && window.matchMedia('(max-width: 820px)').matches) {
    var det = document.querySelector('.toc details');
    if (det) det.open = false;
  }

  // Keep the local server alive while the page is open; it stops on its own afterwards.
  function ping() { if (location.protocol.indexOf('http') === 0) fetch('/ping', { cache: 'no-store' }).catch(function () {}); }
  ping();
  setInterval(ping, 15000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) ping(); });
  window.addEventListener('pagehide', function () {
    if (navigator.sendBeacon && location.protocol.indexOf('http') === 0) navigator.sendBeacon('/bye');
  });
})();
