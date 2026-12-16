// Idioma: ?lang=es|en, si no lo que se eligió antes, si no el del navegador (español → es, resto → en).
(function () {
  var root = document.documentElement;
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('taktik-lang'); } catch (e) {}
  var nav = (navigator.language || 'es').toLowerCase();
  var lang = q === 'es' || q === 'en' ? q : saved || (nav.indexOf('es') === 0 ? 'es' : 'en');
  function apply(l) {
    root.setAttribute('data-lang', l);
    root.setAttribute('lang', l);
    var b = document.querySelectorAll('.lang button');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-set') === l));
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.getAttribute('content');
  }
  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    var b = document.querySelectorAll('.lang button');
    for (var i = 0; i < b.length; i++) b[i].addEventListener('click', function () {
      lang = this.getAttribute('data-set');
      try { localStorage.setItem('taktik-lang', lang); } catch (e) {}
      apply(lang);
    });
  });
})();
