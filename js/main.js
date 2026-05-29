const burger = document.getElementById('burger');
const nav = document.querySelector('.navbar__nav');

if (burger && nav) {

  burger.addEventListener('click', function() {

    burger.classList.toggle('ouvert');
    nav.classList.toggle('ouvert');

    const estOuvert = nav.classList.contains('ouvert');
    burger.setAttribute('aria-expanded', estOuvert);
  });

  const liensNav = nav.querySelectorAll('.navbar__link');

  liensNav.forEach(function(lien) {
    lien.addEventListener('click', function() {
      burger.classList.remove('ouvert');
      nav.classList.remove('ouvert');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

const chips = document.querySelectorAll('.filter-chip');

chips.forEach(function(chip) {
  chip.addEventListener('click', function() {

    chips.forEach(function(c) {
      c.classList.remove('filter-chip--actif');
    });

    this.classList.add('filter-chip--actif');
  });
});

document.addEventListener('click', function(evenement) {

  if (!burger || !nav) return;

  const cliqueEnDehors =
    !burger.contains(evenement.target) &&
    !nav.contains(evenement.target);

  if (cliqueEnDehors && nav.classList.contains('ouvert')) {
    burger.classList.remove('ouvert');
    nav.classList.remove('ouvert');
    burger.setAttribute('aria-expanded', 'false');
  }
});

const observateur = new IntersectionObserver(
  function(entrees) {
    entrees.forEach(function(entree) {

      if (entree.isIntersecting) {
        entree.target.classList.add('visible');

        observateur.unobserve(entree.target);
      }
    });
  },
  { threshold: 0.1 }
);

document
  .querySelectorAll('.carte-annonce, .categorie-carte')
  .forEach(function(element) {

    element.classList.add('a-animer');

    observateur.observe(element);
  });