/* Page d'accueil : ouverture, constat, parcours d'un litre de lait, produits, réseau, voix, actualités. */
(() => {
const PX = window.PX, D = PX.data, A = PX.art;
const { $, $$, icone } = PX;

const typeDe = t => D.types[t] || { couleur: '#b5532c', icone: 'users', court: 'Famille' };

/* ---------- Blocs partagés avec les autres pages ---------- */
PX.appel = (titre = 'Construisons la filière ensemble.', texte = 'Vous êtes une coopérative, un collecteur, une laiterie, un point de vente, un livreur ou une institution ? Parlons de votre place dans le réseau.') => `
  <section class="appel"><div class="wrap appel__grille">
    <div><h2 class="h2">${titre}</h2><p>${texte}</p></div>
    <div class="btns"><a class="btn btn--clair" href="#/rejoindre">Devenir partenaire</a><a class="btn btn--contour" href="#/contact">Nous contacter</a></div>
  </div></section>`;

PX.actuCarte = n => `<a class="actu" href="#/actualites/${n.slug}">
  <div class="actu__image">${A.scene(n.scene, 'actu-' + n.slug)}</div>
  <p class="actu__meta"><span>${n.tag}</span> le ${n.date}</p>
  <h3>${n.titre}</h3></a>`;

PX.citations = () => `<div class="citations">${D.temoignages.map(t => `<figure class="citation"><blockquote><p>« ${t.q} »</p></blockquote><figcaption><b>${t.qui}</b><span>${t.role}, à propos d’A’mansi</span></figcaption></figure>`).join('')}</div>`;

PX.partenaires = () => `<div class="partenaires"><p>Ils accompagnent A’mansi et Proxilait</p><ul>${D.partenaires.map(p => `<li>${p}</li>`).join('')}</ul></div>`;

/* ---------- Ouverture ---------- */
const ouverture = () => `
<section class="hero">
  ${A.vue('accueil', 'hero__photo')}
  <div class="wrap hero__texte">
    <h1 class="h1">Nous connectons la filière laitière du Sahel.</h1>
    <p class="hero__chapo">Une application, un tableau de bord et un portail pour chaque organisation : Proxilait réunit éleveurs, collecteurs, laiteries, points de vente et livreurs sur une même plateforme, au départ de Niamey.</p>
    <div class="btns"><a class="btn btn--clair" href="#/solutions">Découvrir nos solutions</a><a class="btn btn--contour" href="#/reseau">Explorer le réseau</a></div>
  </div>
  <div class="hero__bas">
    <div class="hero__decor">${A.paysage()}</div>
    <nav class="chaine wrap" aria-label="Les étapes de la filière">
      <div class="chaine__piste">
        <ol>${D.parcours.map((e, i) => `<li style="--i:${i}"><button data-aller="#etape-${e.id}" style="--c:${typeDe(e.type).couleur}"><span class="chaine__point">${icone(typeDe(e.type).icone)}</span><span>${e.verbe}</span></button></li>`).join('')}</ol>
        <span class="chaine__goutte" aria-hidden="true"></span>
      </div>
    </nav>
  </div>
</section>`;

/* ---------- En bref ---------- */
const enBref = () => `
<section class="section enbref"><div class="wrap enbref__grille">
  <p class="enbref__phrase">Proxilait est une entreprise nigérienne qui fait circuler l’information aussi bien que le lait, de l’éleveur à la famille qui le consomme.</p>
  <div class="enbref__faits">
    <p>Née à la laiterie A’mansi, devenue une entreprise à part entière.</p>
    <p>Application publiée sur Android et sur iPhone.</p>
    <p>Lancement à Niamey en janvier 2027.</p>
    <a class="lien" href="#/entreprise">Notre histoire</a>
  </div>
</div></section>`;

/* ---------- Le constat ---------- */
const chiffre = (c, mot) => `<div class="constat__chiffre"><b${PX.court(c.v)}>${c.v}</b><p>${mot || c.t}</p><small>${c.source ? 'Source : ' + c.source : PX.statut('a-confirmer', 'Source à confirmer')}</small></div>`;
const constat = () => {
  const c = D.contexte;
  return `
<section class="section section--nuit constat"><div class="wrap">
  <div class="tete-section"><h2 class="h2">Le Niger a des troupeaux. Il importe pourtant son lait.</h2>
    <p class="chapo">Aucune offre structurée ne relie aujourd’hui par le numérique les producteurs, les collecteurs, les transformateurs, les points de vente et les consommateurs. C’est ce lien que nous construisons.</p></div>
  <div class="constat__grille">${chiffre(c.bovins)}${chiffre(c.imports)}${chiffre(c.poudre)}${chiffre(c.mobiles)}</div>
</div></section>`;
};

/* ---------- Le parcours d'un litre de lait (élément signature) ---------- */
const bloc = (e, i) => {
  const t = typeDe(e.type);
  return `<li class="fiche__bloc" data-bloc="${i}" style="--c:${t.couleur}">
    <span class="fiche__point" aria-hidden="true">${icone(t.icone)}</span>
    <div class="fiche__titre"><h4>${e.fiche.titre}</h4><span class="fiche__par">${e.fiche.par}</span><span class="fiche__resume">${e.fiche.resume}</span></div>
    <div class="fiche__corps"><dl>${e.fiche.lignes.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
  </li>`;
};
const fiche = (etapes, cls = '') => `<div class="fiche ${cls}">
  <div class="fiche__tete"><p><b>Fiche du lait</b> ${PX.demo('Exemple')}</p><p class="fiche__compte" aria-live="polite"></p></div>
  <ol>${etapes.map(([e, i]) => bloc(e, i)).join('')}</ol>
</div>`;

const parcours = () => `
<section class="section parcours" id="parcours"><div class="wrap">
  <div class="tete-section"><h2 class="h2">Suivez un litre de lait.</h2>
    <p class="chapo">Cinq acteurs se le passent de main en main. À chaque étape, la plateforme garde ce qui compte, et la fiche se remplit.</p></div>
  <div class="parcours__grille">
    <div class="parcours__etapes">${D.parcours.map((e, i) => `
      <article class="etape" id="etape-${e.id}" data-etape="${i}">
        <div class="etape__image">${A.scene(e.id)}</div>
        <p class="etape__verbe" style="--c:${typeDe(e.type).couleur}">${icone(typeDe(e.type).icone)} ${e.verbe}</p>
        <h3 class="h3">${e.titre}</h3>
        <p>${e.texte}</p>
        ${fiche([[e, i]], 'fiche--etape')}
      </article>`).join('')}
    </div>
    <div class="parcours__visuel" aria-hidden="true">
      <div class="parcours__images">${D.parcours.map((e, i) => `<div class="parcours__image" data-image="${i}">${A.scene(e.id)}</div>`).join('')}</div>
      ${fiche(D.parcours.map((e, i) => [e, i]), 'fiche--vive')}
    </div>
  </div>
  <p class="parcours__note">Ces informations sont celles que la plateforme enregistre aujourd’hui ; les valeurs sont des exemples. Suivre un même lot de bout en bout est la prochaine étape.</p>
</div></section>`;

const activer = (racine, i) => {
  $$('.etape', racine).forEach(el => el.classList.toggle('est-actif', +el.dataset.etape === i));
  $$('.parcours__image', racine).forEach(el => el.classList.toggle('est-actif', +el.dataset.image === i));
  const f = $('.fiche--vive', racine);
  $$('.fiche__bloc', f).forEach(b => {
    const k = +b.dataset.bloc;
    b.classList.toggle('est-actif', k === i);
    b.classList.toggle('est-passe', k < i);
    b.classList.toggle('est-futur', k > i);
  });
  $('.fiche__compte', f).textContent = `Étape ${i + 1} sur ${D.parcours.length}`;
};

/* ---------- Les trois produits ---------- */
const tel = (img, alt, cls = '') => `<div class="tel ${cls}"><img src="assets/app/${img}.jpg" alt="${alt}" loading="lazy"></div>`;
const adresse = o => `<a class="adresse" href="#/portail/${o.slug}" style="--c:${o.couleur}"><span class="mono">${o.monogramme}</span><span class="adresse__texte">${icone('lock')}<b>${o.sous}</b>.proxilait.com</span><span class="adresse__nom">${o.nom}</span></a>`;
const produits = () => `
<section class="section section--blanc produits"><div class="wrap">
  <div class="tete-section"><h2 class="h2">Trois produits, une seule plateforme.</h2>
    <p class="chapo">Chacun parle à un public différent. Tous travaillent sur les mêmes données : ce qui est saisi une fois sert à toute la chaîne.</p></div>

  <article class="produit">
    <div class="produit__texte">
      <h3 class="h3">L’application Proxilait</h3>
      <p>Sur Android et sur iPhone. Les familles trouvent les points de vente et commandent ; les laiteries et les boutiques gèrent leur activité, là où elles sont.</p>
      <a class="lien" href="#/solutions/application">Découvrir l’application</a>
    </div>
    <div class="produit__visuel produit__visuel--app">${tel('marche', 'Accueil de l’application Proxilait côté consommateur', 'tel--un')}${tel('transformateur', 'Espace transformateur dans l’application Proxilait', 'tel--deux')}</div>
  </article>

  <article class="produit produit--inverse">
    <div class="produit__texte">
      <h3 class="h3">Le tableau de bord</h3>
      <p>Sur le web, pour l’équipe Proxilait et les partenaires : collectes, stocks, approvisionnements, commandes et provenance du lait, chacun selon son métier.</p>
      <a class="lien" href="#/solutions/tableau-de-bord">Voir le tableau de bord</a>
    </div>
    <div class="produit__visuel">
      <a class="navigateur" href="#/solutions/tableau-de-bord" aria-label="Voir la démonstration du tableau de bord">
        <span class="navigateur__barre"><i></i><i></i><i></i><em>proxilait.com/tableau-de-bord</em></span>
        <span class="navigateur__corps">
          <span class="navigateur__kpis">${D.roles.admin.indicateurs.slice(0, 2).map(([t, v]) => `<span><small>${t}</small><b>${v}</b></span>`).join('')}</span>
          ${PX.graphe('collecte', { chiffres: false })}
        </span>
      </a>
    </div>
  </article>

  <article class="produit">
    <div class="produit__texte">
      <h3 class="h3">Les portails</h3>
      <p>Chaque coopérative, centre de collecte, laiterie, point de vente ou agence de livraison a sa propre page, avec son identité. Demain, chacune aura sa propre adresse.</p>
      <a class="lien" href="#/reseau">Explorer les portails</a>
    </div>
    <div class="produit__visuel adresses">${['amansi', 'satu-market', 'cooperative-nagge', 'relais-du-fleuve', 'kabu-kabu'].map(s => adresse(PX.org(s))).join('')}</div>
  </article>
</div></section>`;

/* ---------- Le réseau en aperçu ---------- */
const reseauApercu = () => `
<section class="section section--brume apercu"><div class="wrap apercu__grille">
  <div class="apercu__texte">
    <h2 class="h2">Les organisations qui font Proxilait.</h2>
    <p class="chapo">La plateforme vaut par ceux qui la rejoignent. Voici comment ils se répartissent, du fleuve à la ville.</p>
    <ul class="metiers">${Object.entries(D.types).map(([k, t]) => `<li><a href="#/reseau/${k}" style="--c:${t.couleur}"><span class="metiers__icone">${icone(t.icone)}</span><span><b>${t.pluriel}</b><small>${PX.orgsDe(k).length} ${PX.orgsDe(k).length > 1 ? 'portails' : 'portail'}</small></span></a></li>`).join('')}</ul>
    <a class="btn btn--plein" href="#/reseau">Voir tout le réseau</a>
  </div>
  <div class="apercu__carte">${PX.carteReseau()}</div>
</div></section>`;

const voix = () => `
<section class="section voix"><div class="wrap">
  <div class="tete-section"><h2 class="h2">La filière en parle.</h2><p class="chapo">Des éleveurs racontent ce que change un débouché organisé, chez le transformateur à l’origine de Proxilait.</p></div>
  ${PX.citations()}
  ${PX.partenaires()}
</div></section>`;

const actus = () => `
<section class="section section--blanc actus-accueil"><div class="wrap">
  <div class="tete-section"><h2 class="h2">Actualités</h2><p class="tete-section__suite"><a class="lien" href="#/actualites">Toutes les actualités</a></p></div>
  <div class="actus">${D.actualites.map(PX.actuCarte).join('')}</div>
</div></section>`;

PX.route('/', {
  sombre: true,
  render: () => ouverture() + enBref() + constat() + parcours() + produits() + reseauApercu() + voix() + actus() + PX.appel(),
  monte: (main, p, signal) => {
    const racine = $('.parcours', main);
    activer(racine, 0);
    PX.observer($$('.etape', racine), entrees => entrees.forEach(e => { if (e.isIntersecting) activer(racine, +e.target.dataset.etape); }), { rootMargin: '-45% 0px -54% 0px' });
    $$('.fiche--etape .fiche__bloc', racine).forEach(b => b.classList.add('est-actif'));
    PX.animerCarte(main, signal);
  }
});
})();
