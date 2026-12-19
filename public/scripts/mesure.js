// Mesure d'audience respectueuse de la Loi 25 :
// aucun témoin ni appel à Google Analytics avant le consentement explicite.
(function () {
  var GA_ID = ''; // ex. 'G-XXXXXXX' : à renseigner au lancement
  var CLE = 'lp-consentement';
  var file = [];
  window.mesurer = function (nom, params) {
    if (localStorage.getItem(CLE) === 'oui' && window.gtag) window.gtag('event', nom, params || {});
    else file.push([nom, params]);
  };
  function chargerGA() {
    if (!GA_ID || window.gtag) return;
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID, { anonymize_ip: true });
    file.forEach(function (e) { gtag('event', e[0], e[1] || {}); }); file = [];
  }
  function bandeau() {
    if (!GA_ID) return;
    var b = document.createElement('div');
    b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Témoins');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:auto;background:#F4F0EA;border:1px solid #C4A984;padding:18px;z-index:50;font:14px/1.5 Jost,sans-serif;color:#1F1C1A';
    b.innerHTML = '<p style="margin:0 0 12px">Acceptez-vous des statistiques de visite anonymes pour nous aider à améliorer le site ? <a href="/confidentialite/">En savoir plus</a></p>' +
      '<button data-c="oui" class="btn btn-plein" style="margin-right:8px">Accepter</button><button data-c="non" class="btn">Refuser</button>';
    b.addEventListener('click', function (e) { var c = e.target.getAttribute && e.target.getAttribute('data-c'); if (!c) return; localStorage.setItem(CLE, c); b.remove(); if (c === 'oui') chargerGA(); });
    document.body.appendChild(b);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var c = localStorage.getItem(CLE);
    if (c === 'oui') chargerGA(); else if (!c) bandeau();
    document.querySelectorAll('[data-temoins-ouvrir]').forEach(function (el) { el.addEventListener('click', function () { localStorage.removeItem(CLE); bandeau(); }); });
  });
})();
