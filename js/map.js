/* Carte Google Maps chargée uniquement après clic du visiteur */
(function () {
  var box = document.querySelector('[data-map]');
  if (!box) return;
  var m = { query: box.dataset.mapQuery || "GARDIAN'S ASSISTANCE Treichville Abidjan", zoom: Number(box.dataset.mapZoom) || 16 };
  var q = m.query;
  var btn = box.querySelector('[data-map-load]');
  var link = box.querySelector('[data-map-link]');

  link.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  btn.hidden = false;

  btn.addEventListener('click', function () {
    var frame = document.createElement('iframe');
    frame.className = 'map-frame';
    frame.title = "Carte Google Maps : siège de GARDIAN'S ASSISTANCE à Treichville, Abidjan";
    frame.src = 'https://www.google.com/maps?q=' + encodeURIComponent(q) + '&z=' + m.zoom + '&hl=fr&output=embed';
    frame.setAttribute('loading', 'lazy');
    frame.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
    frame.setAttribute('allowfullscreen', '');
    box.classList.add('is-loaded');
    box.replaceChildren(frame, link.parentNode);
    btn.remove();
    frame.focus();
  });
})();
