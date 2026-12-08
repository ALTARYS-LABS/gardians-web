/*
 * GARDIAN'S ASSISTANCE v4 - CONTENUS À RENSEIGNER PAR LE CLIENT
 *
 * Fichier unique : remplacer le texte entre guillemets, sans toucher aux clés.
 * Chaque valeur s'affiche dans tous les éléments HTML portant data-content="cle".
 * Les valeurs actuelles sont les textes provisoires de la maquette, entre crochets.
 * Ne rien inventer : laisser le crochet tant que l'information n'est pas validée.
 */
window.GA_CONTENT = {
  // Pied de page (toutes les pages)
  annee: "2026",
  rccm: "CI-ABJ-2013-M-128888",
  agrement: "134/MEMIS/CAB du 02/04/2014",

  // Accueil - engagements
  horaires_permanence: "24h/24, 7j/7",
  agrement_accueil: "(agrément n° 134/MEMIS/CAB du 02/04/2014)",

  // Services - rondes et intervention
  rapport_ronde: "[À CONFIRMER]",
  zones_intervention: "[COMMUNES ET VILLES COUVERTES]",

  // À propos (agrément et RCCM : voir plus haut, partagés avec le pied de page)
  fondateur: "Frédéric CANDAS",
  histoire: "[COMPLÉTER : parcours du fondateur, premiers clients, évolution de l'entreprise, villes couvertes.]",
  recrutement_controles: "[À CONFIRMER]",
  formation: "[DURÉE ET CONTENU À CONFIRMER]",
  assurance: "[COMPAGNIE ET N° DE POLICE]",

  // Contact et recrutement
  horaires_bureaux: "8h à 17h",
  critere_experience: "[À CONFIRMER]"
};

(function () {
  var data = window.GA_CONTENT || {};
  document.querySelectorAll('[data-content]').forEach(function (el) {
    var key = el.getAttribute('data-content');
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      el.textContent = data[key];
    } else {
      el.textContent = '[' + key + ']';
      console.warn('content.js : clé absente', key);
    }
  });
})();
