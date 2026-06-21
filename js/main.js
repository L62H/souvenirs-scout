/* ==========================================================================
   Souvenirs Scout — JavaScript natif (aucune dépendance)
   1. Menu de navigation mobile (hamburger)
   2. Visionneuse plein écran accessible (clavier + ARIA)
   3. Mise à jour automatique de l'année dans le pied de page
   ========================================================================== */
(function () {
  "use strict";

  /* --- 1. Menu mobile ----------------------------------------------------- */
  var boutonMenu = document.querySelector(".nav-bouton");
  var menu = document.getElementById("menu-principal");

  if (boutonMenu && menu) {
    boutonMenu.addEventListener("click", function () {
      var ouvert = menu.classList.toggle("est-ouvert");
      boutonMenu.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
    // Refermer le menu après un clic sur un lien (utile sur mobile)
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("est-ouvert");
        boutonMenu.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* --- 2. Année dynamique dans le pied de page ---------------------------- */
  var anneeEl = document.getElementById("annee-courante");
  if (anneeEl) { anneeEl.textContent = new Date().getFullYear(); }

  /* --- 2 bis. Apparition en douceur au défilement -------------------------- */
  var aReveler = document.querySelectorAll(".reveler");
  var animationsReduites = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // On n'anime QUE si l'animation est possible ET souhaitée. Sinon, on ne
  // touche à rien : le contenu reste visible (état par défaut du CSS).
  if (aReveler.length && !animationsReduites && "IntersectionObserver" in window) {
    // On masque juste avant d'observer (jamais caché sans ce script)
    aReveler.forEach(function (el) { el.classList.add("pre-reveal"); });

    // Filet de sécurité : si, pour une raison quelconque, l'observateur ne
    // répond jamais (onglet en arrière-plan, environnement particulier…),
    // on révèle tout au bout de 4 s pour ne JAMAIS laisser de contenu caché.
    var filet = setTimeout(function () {
      aReveler.forEach(function (el) { el.classList.remove("pre-reveal"); });
    }, 4000);

    var observateur = new IntersectionObserver(function (entrees, obs) {
      clearTimeout(filet); // l'observateur fonctionne : on annule le filet
      entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
          entree.target.classList.remove("pre-reveal"); // apparition
          obs.unobserve(entree.target);                 // une seule fois
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    aReveler.forEach(function (el) { observateur.observe(el); });
  }

  /* --- 3. Visionneuse (lightbox) ------------------------------------------ */
  var galerie = document.querySelector(".galerie");
  var visionneuse = document.getElementById("visionneuse");
  if (!galerie || !visionneuse) { return; }

  var visImage   = visionneuse.querySelector(".visionneuse__image");
  var visLegende = visionneuse.querySelector(".visionneuse__texte");
  var visCompteur= visionneuse.querySelector(".visionneuse__compteur");
  var btnFermer  = visionneuse.querySelector(".vis-btn--fermer");
  var btnPrec    = visionneuse.querySelector(".vis-btn--prec");
  var btnSuiv    = visionneuse.querySelector(".vis-btn--suiv");

  // On récupère toutes les images de la galerie dans l'ordre du DOM
  var boutons = Array.prototype.slice.call(galerie.querySelectorAll(".galerie__item button"));
  var indexCourant = 0;
  var dernierDeclencheur = null; // pour restaurer le focus à la fermeture

  function afficher(index) {
    if (index < 0) { index = boutons.length - 1; }
    if (index >= boutons.length) { index = 0; }
    indexCourant = index;

    var img = boutons[index].querySelector("img");
    // On charge la version pleine résolution (ici la même image source)
    visImage.src = img.currentSrc || img.src;
    visImage.alt = img.alt;
    visLegende.textContent = img.alt;
    visCompteur.textContent = (index + 1) + " / " + boutons.length;
  }

  function ouvrir(index, declencheur) {
    dernierDeclencheur = declencheur || null;
    afficher(index);
    visionneuse.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // on bloque le défilement de fond
    btnFermer.focus();
    document.addEventListener("keydown", auClavier);
  }

  function fermer() {
    visionneuse.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", auClavier);
    visImage.removeAttribute("src");
    if (dernierDeclencheur) { dernierDeclencheur.focus(); }
  }

  function suivant() { afficher(indexCourant + 1); }
  function precedent() { afficher(indexCourant - 1); }

  function auClavier(e) {
    switch (e.key) {
      case "Escape":     fermer(); break;
      case "ArrowRight": suivant(); break;
      case "ArrowLeft":  precedent(); break;
      case "Tab":        piegerFocus(e); break;
    }
  }

  // Piège à focus : la tabulation reste à l'intérieur de la visionneuse
  function piegerFocus(e) {
    var focusables = [btnFermer, btnPrec, btnSuiv];
    var premier = focusables[0];
    var dernier = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === premier) {
      e.preventDefault(); dernier.focus();
    } else if (!e.shiftKey && document.activeElement === dernier) {
      e.preventDefault(); premier.focus();
    }
  }

  // Branchement des clics sur chaque vignette
  boutons.forEach(function (bouton, i) {
    bouton.addEventListener("click", function () { ouvrir(i, bouton); });
  });

  btnFermer.addEventListener("click", fermer);
  btnSuiv.addEventListener("click", suivant);
  btnPrec.addEventListener("click", precedent);

  // Clic sur le fond sombre = fermeture
  visionneuse.addEventListener("click", function (e) {
    if (e.target === visionneuse) { fermer(); }
  });
})();
