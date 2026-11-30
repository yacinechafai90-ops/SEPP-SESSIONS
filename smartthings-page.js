'use strict';

(() => {
  const symbols = {
    insight: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#5da5ff" d="M7 50h16V18L7 47zm21 0h10V30H28zm15 0h14V11H43z"/></svg>',
    control: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M23 15c2-7 16-7 18 0" fill="none" stroke="#e797e9" stroke-width="4" stroke-linecap="round"/><rect x="21" y="19" width="22" height="39" rx="7" fill="#45454a"/><g fill="#b6a5ff"><circle cx="28" cy="29" r="2.5"/><circle cx="36" cy="29" r="2.5"/><circle cx="28" cy="37" r="2.5"/><circle cx="36" cy="37" r="2.5"/><circle cx="28" cy="45" r="2.5"/><circle cx="36" cy="45" r="2.5"/></g></svg>',
    routines: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#5cafff"/><path d="m26 19 18 13-18 13z" fill="white"/></svg>',
    ecosystem: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 29 32 7l26 22v24a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="#73d7d6"/><circle cx="32" cy="36" r="13" fill="none" stroke="white" stroke-width="5"/><circle cx="32" cy="36" r="5" fill="white"/></svg>',
    security: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5 54 13v17c0 17-11 27-22 32C21 57 10 47 10 30V13z" fill="#8797f0"/><rect x="26" y="30" width="12" height="13" rx="2" fill="white"/><path d="M28 30v-5a4 4 0 0 1 8 0v5" fill="none" stroke="white" stroke-width="3"/></svg>'
  };

  const nav = [
    ['insight', 'Home Insight', 'st-insight'],
    ['control', 'Easy Control', 'st-control'],
    ['routines', 'Les routines', 'st-routines'],
    ['ecosystem', "L’écosystème", 'st-ecosystem'],
    ['security', 'Sécurité', 'st-security']
  ];

  window.renderSmartThings = main => {
    main.innerHTML = `
      <div class="st-page" lang="fr" dir="ltr" id="st-top">
        <div class="st-wrap">
          <section class="st-intro" aria-labelledby="st-title">
            <p class="st-kicker">La maison connectée</p>
            <h1 id="st-title">SmartThings. Découvrez l’application</h1>
            <p>Simplifiez-vous la vie avec SmartThings</p>
            <nav class="st-icon-nav" aria-label="Explorer SmartThings">
              ${nav.map(([key, label, target]) => `<button class="st-icon-link" type="button" data-st-target="${target}" aria-label="Aller à ${label}"><span class="st-icon">${symbols[key]}</span><span>${label}</span></button>`).join('')}
            </nav>
          </section>

          <section class="st-section" id="st-insight" aria-labelledby="st-insight-title">
            <h2 id="st-insight-title">Conseils pour améliorer votre quotidien</h2>
            <p class="st-lead">Home Insight vous donne des recommandations et vous aide à gérer les appareils de la maison.</p>
            <div class="st-wide-art st-insight-art" role="img" aria-label="Application SmartThings montrant des recommandations pour la maison"></div>
          </section>

          <section class="st-section" id="st-control" aria-labelledby="st-control-title">
            <h2 id="st-control-title">Connectez-vous facilement</h2>
            <div class="st-card-grid">
              <article class="st-card"><div class="st-card-art st-easy-one" role="img" aria-label="Mode énergie IA et réfrigérateur connecté"></div><h3>1. Connectez-vous en toute simplicité</h3><p>Approchez-vous d’un produit compatible pour faciliter son enregistrement.</p></article>
              <article class="st-card"><div class="st-card-art st-easy-two" role="img" aria-label="Code QR pour partager votre maison SmartThings"></div><h3>Partagez votre maison</h3><p>Invitez votre famille à découvrir et à utiliser vos appareils connectés.</p></article>
              <article class="st-card"><div class="st-card-art st-easy-three" role="img" aria-label="Vue en trois dimensions du domicile dans SmartThings"></div><h3>2. Gérez votre domicile en 3D</h3><p>Gardez une vue d’ensemble de votre maison, où que vous soyez.</p></article>
              <article class="st-card"><div class="st-card-art st-easy-four" role="img" aria-label="Télécommande SmartThings pour le téléviseur"></div><h3>Contrôlez vos appareils</h3><p>Votre téléphone peut également servir de télécommande.</p></article>
            </div>
          </section>

          <section class="st-section" id="st-routines" aria-labelledby="st-routines-title">
            <h2 id="st-routines-title">Simplifiez vos tâches quotidiennes</h2>
            <div class="st-feature-grid">
              <article><span aria-hidden="true">🚪</span><h3>Économisez de l’énergie pendant vos déplacements</h3><p>Les appareils dont vous n’avez pas besoin peuvent s’éteindre lorsque vous quittez la maison.</p></article>
              <article><span aria-hidden="true">❄️</span><h3>Dites oui à la fraîcheur</h3><p>Retrouvez une température agréable à votre retour.</p></article>
              <article><span aria-hidden="true">🧹</span><h3>Nettoyage automatique</h3><p>Lancez une routine de nettoyage adaptée à votre journée.</p></article>
            </div>
            <div class="st-split"><div><h3>Instaurez de nouvelles routines</h3><p>SmartThings vous propose des routines basées sur les appareils que vous possédez déjà.</p></div><div class="st-split-art st-routine-art" role="img" aria-label="Routines SmartThings sur un téléphone"></div></div>
            <div class="st-split st-split-reverse"><div class="st-split-art st-share-art" role="img" aria-label="Partage d’une routine SmartThings par code QR"></div><div><h3>Partagez vos routines qui sont utiles</h3><p>Partagez vos routines avec vos invités.</p></div></div>
          </section>

          <section class="st-section" id="st-ecosystem" aria-labelledby="st-ecosystem-title">
            <h2 id="st-ecosystem-title">Connectez tous vos produits</h2>
            <div class="st-hub"><div class="st-hub-copy"><h3>SmartThings Hub intégré</h3><p>Commencez votre expérience de maison connectée avec des produits Samsung compatibles.</p></div><div class="st-hub-art" role="img" aria-label="Téléviseur, réfrigérateur et appareils connectés autour du hub SmartThings"></div></div>
            <div class="st-compat-grid">
              <article><div class="st-compat-logo st-smartthings-logo"><span>✣</span><strong>Works with<br>Samsung SmartThings</strong></div><p>Repérez le badge SmartThings sur les appareils compatibles pour les connecter et les contrôler depuis l’application.</p></article>
              <article><div class="st-compat-logo st-matter-logo"><span>✱</span><strong>matter</strong></div><p>Les appareils compatibles avec Matter peuvent être ajoutés à votre maison connectée.</p></article>
              <article><div class="st-compat-logo st-hca-logo"><span>⬡</span><strong>Home Connectivity<br>Alliance</strong></div><p>Certains appareils compatibles peuvent être contrôlés depuis SmartThings, quelle que soit leur marque.</p></article>
            </div>
          </section>

          <section class="st-section st-security" id="st-security" aria-labelledby="st-security-title"><h2 id="st-security-title">Votre vie privée. Sécurisée.</h2><p>Vos données restent protégées avec Samsung Knox.</p><div class="st-knox-art" role="img" aria-label="Emblème Samsung Knox"></div></section>
          <section class="st-outro"><h2>Inspirez-vous de SmartThings</h2><a href="https://www.samsung.com/fr/smartthings/" target="_blank" rel="noopener noreferrer">En savoir plus <span aria-hidden="true">↗</span></a></section>
        </div>
        <button class="st-back-top" type="button" aria-label="Revenir en haut">↑</button>
      </div>`;

    main.querySelectorAll('[data-st-target]').forEach(button => {
      button.addEventListener('click', () => {
        main.querySelectorAll('[data-st-target]').forEach(item => item.classList.toggle('is-active', item === button));
        document.getElementById(button.dataset.stTarget)?.scrollIntoView({behavior:'smooth',block:'start'});
      });
    });
    main.querySelector('.st-back-top').addEventListener('click', () => document.getElementById('st-top').scrollIntoView({behavior:'smooth',block:'start'}));
  };
})();
