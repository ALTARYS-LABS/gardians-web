/* Nos implantations : un clic sur une ville la met en surbrillance sur la carte et l'encart (et inversement) */
(function () {
  var cartes = document.querySelectorAll('[data-carte]');
  if (!cartes.length) return;
  var bloc = document.querySelector('.impl__map');
  var boutons = document.querySelectorAll('.ville[data-ville]');
  var active = null;
  var petitEcran = window.matchMedia('(max-width: 1023px)');
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)');

  function select(slug) {
    active = (slug === active) ? null : slug;
    boutons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.ville === active));
    });
    cartes.forEach(function (carte) {
      carte.classList.toggle('has-active', active !== null);
      carte.querySelectorAll('.carte__ville').forEach(function (g) {
        var on = g.dataset.ville === active;
        g.classList.toggle('is-active', on);
        if (on) carte.appendChild(g); // repère actif au premier plan
      });
    });
  }

  boutons.forEach(function (b) {
    b.addEventListener('click', function () {
      select(b.dataset.ville);
      // Écran étroit : la carte est au-dessus de la liste, on la ramène à l'écran si besoin
      if (active && petitEcran.matches) {
        var r = cartes[0].getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) {
          bloc.scrollIntoView({ behavior: reduit.matches ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });
  });
  cartes.forEach(function (carte) {
    carte.addEventListener('click', function (e) {
      var g = e.target.closest('.carte__ville');
      if (g) select(g.dataset.ville);
    });
  });
})();
