/* Nos implantations : un clic sur une ville la met en surbrillance sur la carte (et inversement) */
(function () {
  var carte = document.querySelector('[data-carte]');
  if (!carte) return;
  var boutons = document.querySelectorAll('.ville[data-ville]');
  var active = null;
  var petitEcran = window.matchMedia('(max-width: 1023px)');
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)');

  function select(slug) {
    active = (slug === active) ? null : slug;
    boutons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.ville === active));
    });
    carte.classList.toggle('has-active', active !== null);
    carte.querySelectorAll('.carte__ville').forEach(function (g) {
      var on = g.dataset.ville === active;
      g.classList.toggle('is-active', on);
      if (on) carte.appendChild(g); // repère actif au premier plan
    });
  }

  boutons.forEach(function (b) {
    b.addEventListener('click', function () {
      select(b.dataset.ville);
      // Écran étroit : la carte est au-dessus de la liste, on la ramène à l'écran si besoin
      if (active && petitEcran.matches) {
        var r = carte.getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) {
          carte.closest('.impl__map').scrollIntoView({ behavior: reduit.matches ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });
  });
  carte.addEventListener('click', function (e) {
    var g = e.target.closest('.carte__ville');
    if (g) select(g.dataset.ville);
  });
})();
