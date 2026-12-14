    (function () {
      var body = document.getElementById('termBody');
      if (!body) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var lines = Array.prototype.slice.call(body.children);
      var cursor = body.querySelector('.cursor');
      lines.forEach(function (l) {
        l.style.visibility = 'hidden';
        var tx = l.querySelector('.tx');
        if (tx) {
          var t = tx.textContent;
          tx.textContent = '';
          for (var i = 0; i < t.length; i++) {
            var c = document.createElement('span');
            c.textContent = t.charAt(i);
            c.style.visibility = 'hidden';
            tx.appendChild(c);
          }
        }
      });
      function showAll() {
        lines.forEach(function (l) {
          l.style.visibility = 'visible';
          Array.prototype.forEach.call(l.querySelectorAll('.tx > span'), function (c) { c.style.visibility = 'visible'; });
        });
        var last = lines[lines.length - 1].querySelector('.tx');
        if (last && cursor) last.appendChild(cursor);
      }
      function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
      (async function () {
        await sleep(500);
        for (var i = 0; i < lines.length; i++) {
          var l = lines[i];
          l.style.visibility = 'visible';
          if (l.classList.contains('cmd')) {
            var tx = l.querySelector('.tx');
            var chars = tx.children;
            if (cursor) tx.insertBefore(cursor, tx.firstChild);
            for (var j = 0; j < chars.length; j++) {
              if (chars[j] === cursor) continue;
              chars[j].style.visibility = 'visible';
              if (cursor) tx.insertBefore(cursor, chars[j].nextSibling);
              await sleep(30 + Math.random() * 45);
            }
            if (i < lines.length - 1) await sleep(450);
          } else if (l.classList.contains('out')) {
            await sleep(700);
          }
        }
      })().catch(showAll);
    })();
  
