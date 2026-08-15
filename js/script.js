// ===== Kouassi — Portfolio interactions =====
// JavaScript pur, sans framework.

document.addEventListener('DOMContentLoaded', function () {
  // Défilement fluide vers la section "projets" lors du clic sur le CTA.
  document.querySelectorAll('a[href="#projets"]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      console.log('CTA cliqué :', el.textContent.trim());

      const target = document.getElementById('projets');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
