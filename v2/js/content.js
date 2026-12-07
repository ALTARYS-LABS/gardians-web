/*
 * GARDIAN'S ASSISTANCE v2 - CONTENUS À RENSEIGNER PAR LE CLIENT
 *
 * Fichier unique : remplacer le texte entre guillemets, sans toucher aux clés.
 * Chaque valeur s'affiche dans tous les éléments HTML portant data-content="cle".
 * Les valeurs actuelles sont les textes provisoires de la maquette, entre crochets.
 * Ne rien inventer : laisser le crochet tant que l'information n'est pas validée.
 */
window.GA_CONTENT = {
  // Pied de page (toutes les pages)
  annee: "[ANNÉE]",
  rccm: "[N° RCCM]",
  agrement: "[N° D'AGRÉMENT]",

  // Accueil - engagements
  horaires_permanence: "[HORAIRES À CONFIRMER]",
  agrement_accueil: "[AGRÉMENT À RENSEIGNER]",

  // Accueil - témoignages (texte, puis "Nom, fonction, entreprise")
  temoignage_1_texte: "[TÉMOIGNAGE CLIENT À INSÉRER : une ou deux phrases sur la qualité du service et la réactivité des équipes.]",
  temoignage_1_auteur: "[Nom, fonction, entreprise]",
  temoignage_2_texte: "[TÉMOIGNAGE CLIENT À INSÉRER : une ou deux phrases sur la qualité du service et la réactivité des équipes.]",
  temoignage_2_auteur: "[Nom, fonction, entreprise]",
  temoignage_3_texte: "[TÉMOIGNAGE CLIENT À INSÉRER : une ou deux phrases sur la qualité du service et la réactivité des équipes.]",
  temoignage_3_auteur: "[Nom, fonction, entreprise]",

  // Services - rondes et intervention
  rapport_ronde: "[À CONFIRMER]",
  zones_intervention: "[COMMUNES ET VILLES COUVERTES]",

  // À propos (agrément et RCCM : voir plus haut, partagés avec le pied de page)
  // Points à trancher : Gardian's fondée en 1998, SARL GARDIAN'S ASSISTANCE créée en 2003
  annee_creation: "[ANNÉE DE CRÉATION]",
  fondateur: "[NOM DU FONDATEUR]",
  histoire: "[COMPLÉTER : parcours du fondateur, premiers clients, évolution de l'entreprise, villes couvertes.]",
  recrutement_controles: "[À CONFIRMER]",
  formation: "[DURÉE ET CONTENU À CONFIRMER]",
  assurance: "[COMPAGNIE ET N° DE POLICE]",

  // Contact et recrutement
  horaires_bureaux: "[HORAIRES]",
  carte_bureaux: "[CARTE : emplacement des bureaux à Abidjan]",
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
