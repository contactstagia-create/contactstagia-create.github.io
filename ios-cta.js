/* Sur iPhone et iPad : la version navigateur d'abord, Google Play ensuite (« sur Android »). Rien ne change ailleurs. */
(function () {
  var ua = navigator.userAgent;
  /* un iPad se présente souvent comme un Mac : on teste aussi l'écran tactile */
  if (!(/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1))) return;
  var T = {
    fr: ['Ouvrir InBeat dans le', 'Sur Android :'],
    en: ['Open InBeat in your', 'On Android:'],
    es: ['Abre InBeat en tu', 'En Android:'],
    pt: ['Abra o InBeat no seu', 'No Android:'],
    de: ['InBeat öffnen im', 'Für Android:'],
    it: ['Apri InBeat nel', 'Su Android:'],
    nl: ['Open InBeat in je', 'Op Android:']
  };
  var t = T[(document.documentElement.lang || 'fr').slice(0, 2).toLowerCase()] || T.en;
  Array.prototype.forEach.call(document.querySelectorAll('.hero-actions.dual'), function (box) {
    var web = box.querySelector('.web-badge'), play = box.querySelector('.gp-badge');
    if (!web || !play) return;
    var small = web.querySelector('small');
    if (small) small.textContent = t[0];
    web.setAttribute('aria-label', t[0] + ' ' + web.querySelector('b').textContent);
    var note = document.createElement('span');
    note.textContent = t[1];
    note.style.cssText = 'flex-basis:auto;font-size:14px;opacity:.75;margin-bottom:-8px';
    box.insertBefore(web, box.firstChild);
    box.insertBefore(note, play);
  });
  var haut = document.getElementById('obtenir');
  /* sur petit écran, le titre visible est celui placé avant la démo */
  var titre = document.querySelector(matchMedia('(max-width: 980px)').matches ? '.ib-hero-m .hero-h1-m' : '.hero h1');
  if (haut && titre) {
    haut.style.marginTop = '4px';
    haut.style.marginBottom = '24px';
    titre.parentNode.insertBefore(haut, titre.nextSibling);
  }
})();
