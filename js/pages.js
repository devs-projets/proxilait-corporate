/* Pages de l'entreprise : histoire, solutions, application, impact, actualités, adhésion, contact. */
(() => {
const PX = window.PX, D = PX.data, A = PX.art;
const { $, $$, icone } = PX;

const fil = (...etapes) => `<nav class="fil" aria-label="Fil d’Ariane">${etapes.map(([t, h], i) => h ? `<a href="${h}">${t}</a>${icone('right')}` : `<span aria-current="page">${t}</span>`).join('')}</nav>`;
const aConfirmer = t => PX.statut('a-confirmer', t || 'Texte proposé, à valider');
const coches = liste => `<ul class="coches">${liste.map(x => `<li>${icone('check')}<span>${x}</span></li>`).join('')}</ul>`;

/* ---------- L'entreprise ---------- */
PX.route('/entreprise', {
  titre: 'L’entreprise',
  render: () => `
<section class="page-tete"><div class="wrap page-tete__duo">
  <div><h1 class="h1">Une entreprise née dans une laiterie, au service de toute la filière.</h1>
    <p class="chapo">Proxilait est une entreprise à part entière. Elle numérise la filière laitière au Niger et au Sahel : la production, la collecte, la transformation, la distribution et la livraison.</p></div>
  <div class="vignette">${A.scene('transformer', 'entreprise')}</div>
</div></section>

<section class="section section--blanc"><div class="wrap mission">
  <div><h2 class="h3">Notre mission</h2><p class="mission__phrase">Relier par le numérique chaque acteur de la filière, pour que le lait local trouve ses consommateurs et que chacun soit payé à sa juste valeur.</p>${aConfirmer()}</div>
  <div><h2 class="h3">Notre vision</h2><p class="mission__phrase">Une filière laitière du Sahel organisée et transparente, où le lait d’ici prend peu à peu la place de la poudre importée.</p>${aConfirmer()}</div>
</div></section>

<section class="section"><div class="wrap">
  <div class="tete-section"><h2 class="h2">D’A’mansi à Proxilait</h2><p class="chapo">La plateforme est née des besoins d’une laiterie. Elle s’ouvre aujourd’hui à toutes les organisations de la filière.</p></div>
  <ol class="histoire">
    <li><time>2019</time><h3>La laiterie A’mansi voit le jour</h3><p>À Niamey, elle transforme le lait local en yaourts, fromages et beurre clarifié.</p></li>
    <li><time>2021</time><h3>A’mansi se formalise</h3><p>Elle structure sa collecte et forme les acteurs qui l’entourent.</p></li>
    <li><time>2026</time><h3>Proxilait prend son indépendance</h3><p>Le projet imaginé à la laiterie devient une entreprise. A’mansi en devient un transformateur partenaire.</p></li>
    <li class="est-a-venir"><time>Janvier 2027</time><h3>Lancement à Niamey</h3><p>Cinq points de vente aménagés et une équipe de dix personnes.</p></li>
  </ol>
</div></section>

<section class="section section--brume"><div class="wrap">
  <div class="tete-section"><h2 class="h2">Ce que nous défendons</h2><p>${aConfirmer('Valeurs proposées, à valider')}</p></div>
  <dl class="valeurs">
    <div><dt>La proximité</dt><dd>Au plus près des éleveurs et des familles. C’est le sens de « Proxi ».</dd></div>
    <div><dt>La confiance</dt><dd>Des contrôles notés, des dates affichées et des paiements suivis.</dd></div>
    <div><dt>La juste valeur</dt><dd>Un lait compté et payé, du village à la ville.</dd></div>
    <div><dt>L’ancrage local</dt><dd>Une plateforme pensée au Niger : téléphone, mobile money, points de vente de quartier.</dd></div>
  </dl>
</div></section>

<section class="section"><div class="wrap">
  <div class="tete-section"><h2 class="h2">La filière en chiffres</h2><p class="chapo">Ce que nous savons du terrain, avec les sources.</p></div>
  <dl class="reperes-filiere">${Object.values(D.contexte).map(c => `<div><dt${PX.court(c.v)}>${c.v}</dt><dd>${c.t}<small>${c.source ? 'Source : ' + c.source : PX.statut('a-confirmer', 'Source à confirmer')}</small></dd></div>`).join('')}</dl>
</div></section>

<section class="section section--blanc"><div class="wrap etude">
  <div><h2 class="h2">Ce que les consommateurs attendent</h2>
    <p class="chapo">Nous avons interrogé ${D.etude.n} personnes. ${D.etude.utile} jugent une telle application utile.</p></div>
  <figure class="carton"><figcaption class="etude__titre">Attentes prioritaires, en pourcentage des réponses</figcaption>${PX.barres({ donnees: D.etude.attentes, unite: '%' })}</figure>
</div></section>

<section class="section"><div class="wrap equipe">
  <div><h2 class="h2">Dix personnes au lancement</h2>
    <p class="chapo">Une petite équipe, à Niamey, entre le numérique et le terrain.</p>
    <a class="btn btn--plein" href="#/rejoindre/emploi">Voir les postes</a></div>
  <ul class="equipe__liste">${D.metiersEquipe.map(([m, n]) => `<li><span>${m}</span><b>${n}</b></li>`).join('')}</ul>
</div></section>

<section class="section section--serree section--blanc"><div class="wrap">${PX.partenaires()}</div></section>
${PX.appel()}`
});

/* ---------- Solutions ---------- */
const SERVICES = ['Comptes et droits par métier', 'Production et contrôle qualité', 'Collecte et stocks', 'Transformation et dates', 'Commandes et livraison', 'Paiement mobile', 'Fidélité et notifications'];
PX.route('/solutions', {
  titre: 'Solutions',
  render: () => `
<section class="page-tete"><div class="wrap">
  <h1 class="h1">Une plateforme, trois portes d’entrée.</h1>
  <p class="chapo">L’application, le tableau de bord et les portails servent des publics différents et partagent les mêmes données.</p>
</div></section>
<section class="architecture"><div class="wrap">
  <ul class="architecture__entrees">
    <li><a href="#/solutions/application">${icone('mobile')}<b>L’application</b><span>Familles, boutiques, laiteries</span></a></li>
    <li><a href="#/solutions/tableau-de-bord">${icone('chart')}<b>Le tableau de bord</b><span>Équipe Proxilait et partenaires</span></a></li>
    <li><a href="#/reseau">${icone('globe')}<b>Les portails</b><span>Une page par organisation</span></a></li>
  </ul>
  <div class="architecture__liens" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="architecture__coeur">
    <p><img src="assets/img/logo.png" alt="" width="44" height="44">La plateforme Proxilait</p>
    <ul>${SERVICES.map(s => `<li>${s}</li>`).join('')}</ul>
  </div>
</div></section>
<section class="section"><div class="wrap solutions-liste">
  <a href="#/solutions/application"><div class="solutions-liste__visuel solutions-liste__visuel--app"><img src="assets/app/marche.jpg" alt="Application Proxilait"></div><h2 class="h3">L’application</h2><p>Sur Android et sur iPhone, pour commander comme pour gérer son activité.</p><span class="lien">Découvrir l’application</span></a>
  <a href="#/solutions/tableau-de-bord"><div class="solutions-liste__visuel"><div class="carton">${PX.graphe('provenance', { chiffres: false })}</div></div><h2 class="h3">Le tableau de bord</h2><p>Sur le web, avec un écran pour chaque métier de la filière.</p><span class="lien">Voir le tableau de bord</span></a>
  <a href="#/reseau"><div class="solutions-liste__visuel solutions-liste__visuel--carte">${PX.carteReseau()}</div><h2 class="h3">Les portails</h2><p>L’identité de chaque organisation, bientôt sur sa propre adresse.</p><span class="lien">Explorer les portails</span></a>
</div></section>
${PX.appel()}`
});

/* ---------- L'application ---------- */
const ecranPhone = e => `<div class="tel tel--grand"><img src="assets/app/${e.img}.jpg" alt="Écran de l’application : ${e.titre}" data-ecran></div>`;
PX.route('/solutions/application', {
  titre: 'L’application',
  sombre: true,
  render: () => `
<section class="page-tete page-tete--nuit app-tete"><div class="wrap page-tete__duo">
  <div>${fil(['Solutions', '#/solutions'], ['Application'])}
    <h1 class="h1">L’application Proxilait.</h1>
    <p class="chapo">Une application en deux versions, Android et iPhone, et deux usages : les familles qui commandent et les professionnels qui gèrent leur activité.</p>
    <div class="magasins">
      <a class="magasin" href="${D.magasins.android}" target="_blank" rel="noopener"><img src="assets/img/qr-android.png" alt="QR code vers Google Play" width="112" height="112"><span>Sur Android<b>Google Play</b></span></a>
      <a class="magasin" href="${D.magasins.ios}" target="_blank" rel="noopener"><img src="assets/img/qr-ios.png" alt="QR code vers l’App Store" width="112" height="112"><span>Sur iPhone<b>App Store</b></span></a>
    </div>
  </div>
  <div class="app-tete__tel"><div class="tel tel--grand"><img src="assets/app/accueil-app.jpg" alt="Écran d’accueil de l’application Proxilait"></div></div>
</div></section>

<section class="section"><div class="wrap">
  <div class="tete-section"><h2 class="h2">Ce que l’on y fait</h2><p class="chapo">Les écrans ci-dessous viennent de l’application en service.</p></div>
  <div class="explorateur">
    <div class="explorateur__liste" role="tablist" aria-label="Écrans de l’application">
      ${D.ecrans.map((e, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}"><b>${e.titre}</b><span>${e.texte}</span>${e.profil === 'pro' ? '<em>Professionnels</em>' : ''}</button>`).join('')}
    </div>
    <div class="explorateur__tel">${ecranPhone(D.ecrans[0])}</div>
  </div>
</div></section>

<section class="section section--blanc"><div class="wrap aussi">
  <h2 class="h2">Pensée pour le terrain</h2>
  ${coches(['En français et en anglais', 'Connexion par téléphone ou par e-mail, et par empreinte ou visage', 'Une notification à chaque étape d’une commande', 'Paiement par mobile money ou sur place', 'Reçu de commande au format PDF', 'Points de fidélité cumulés à chaque achat'])}
</div></section>
${PX.appel('Professionnels, travaillez depuis votre téléphone.', 'Laiteries et points de vente gèrent déjà leur activité dans l’application. Les coopératives et les collecteurs sont les prochains.')}`,
  monte: (m, p, signal) => {
    const liste = $('.explorateur__liste', m), img = $('[data-ecran]', m);
    const choisir = b => {
      const e = D.ecrans[+b.dataset.i];
      $$('[role="tab"]', liste).forEach(x => x.setAttribute('aria-selected', x === b));
      img.classList.remove('entre'); void img.offsetWidth;
      img.src = `assets/app/${e.img}.jpg`; img.alt = `Écran de l’application : ${e.titre}`; img.classList.add('entre');
    };
    liste.addEventListener('click', ev => { const b = ev.target.closest('[role="tab"]'); if (b) choisir(b); }, { signal });
    liste.addEventListener('keydown', ev => {
      const sens = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[ev.key];
      if (!sens) return;
      ev.preventDefault();
      const t = $$('[role="tab"]', liste), i = (t.indexOf(document.activeElement) + sens + t.length) % t.length;
      t[i].focus(); choisir(t[i]);
    }, { signal });
  }
});

/* ---------- Impact ---------- */
// numéro officiel de l'objectif, titre, contribution, couleur officielle, couleur du texte sur ce fond
const ODD = [[2, 'Faim « zéro »', 'Des débouchés sûrs pour les petits producteurs de lait.', '#dda63a'], [5, 'Égalité entre les sexes', 'Des femmes formées et visibles dans la filière.', '#ff3a21'], [8, 'Travail décent', 'Dix emplois au lancement à Niamey.', '#a21942', '#fff'], [9, 'Innovation et infrastructure', 'Une infrastructure numérique pour une filière encore informelle.', '#fd6925'], [12, 'Consommation responsable', 'Moins de pertes grâce au suivi des stocks et des dates.', '#bf8b2e']];
const jalons = () => `<ol class="jalons">${D.jalons.map(j => `<li ${j.actuel ? 'class="est-actuel" aria-current="step"' : ''}><p class="jalons__quand">${j.quand}${j.actuel ? ' <span class="note note--a-completer">En cours</span>' : ''}</p><h3>${j.titre}</h3><p>${j.texte}</p></li>`).join('')}</ol>`;
PX.route('/impact', {
  titre: 'Impact',
  sombre: true,
  render: () => `
<section class="page-tete page-tete--nuit"><div class="wrap">
  <h1 class="h1">Des revenus plus sûrs, du lait d’ici, moins de pertes.</h1>
  <p class="chapo">Proxilait agit sur trois leviers : la vie des producteurs, la souveraineté laitière et les ressources.</p>
</div></section>

<section class="section"><div class="wrap leviers">
  <article><h2 class="h3">Les personnes</h2>${coches(['Dix emplois créés à Niamey', 'Des débouchés sécurisés et plus visibles pour les petites unités de production', 'Des formations : qualité du lait, hygiène, gestion des volumes', 'Le mobile money pour les achats et les paiements, en ville comme au village'])}</article>
  <article><h2 class="h3">La souveraineté</h2>${coches(['Rendre le lait local plus accessible et traçable', 'Réduire la dépendance aux produits laitiers importés', 'Ouvrir aux transformateurs un réseau de points de vente'])}</article>
  <article><h2 class="h3">Les ressources</h2>${coches(['Moins d’invendus grâce au suivi des stocks et aux alertes', 'Moins de trajets inutiles : tournées de collecte et stocks localisés', 'Des circuits plus courts, donc moins de transport de produits importés'])}</article>
</div></section>

<section class="section section--blanc"><div class="wrap">
  <div class="tete-section"><h2 class="h2">Les objectifs de développement durable</h2><p class="chapo">Les Nations unies ont fixé 17 objectifs de développement durable (ODD) pour 2030. Voici les cinq auxquels Proxilait veut contribuer, chacun avec son numéro officiel. ${aConfirmer('Proposition à valider')}</p></div>
  <ul class="odd">${ODD.map(([n, t, d, fond, texte]) => `<li><span class="odd__n" style="--fond:${fond};--texte:${texte || '#14201a'}"><span>ODD</span> <b>${n}</b></span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ul>
</div></section>

<section class="section"><div class="wrap">
  <div class="tete-section"><h2 class="h2">Ce que nous mesurerons</h2><p class="chapo">Un point de départ et une cible pour chaque indicateur, suivis dans le tableau de bord.</p></div>
  <div class="tableau indicateurs"><div class="tableau__defile"><table>
    <thead><tr><th scope="col">Indicateur</th><th scope="col">Point de départ</th><th scope="col">Cible</th></tr></thead>
    <tbody>
      <tr><td>Emplois directs</td><td>0</td><td>10 au lancement</td></tr>
      <tr><td>Points de vente aménagés</td><td>0</td><td>5 en janvier 2027</td></tr>
      <tr><td>Producteurs dans le réseau</td><td>60, réseau d’A’mansi</td><td>${PX.aCompleter()}</td></tr>
      <tr><td>Part de femmes parmi les personnes formées</td><td>95 %, formations d’A’mansi</td><td>${PX.aCompleter()}</td></tr>
      <tr><td>Articles distribués par an</td><td>0</td><td>1 million en 2028</td></tr>
    </tbody></table></div></div>
</div></section>

<section class="section section--brume"><div class="wrap">
  <div class="tete-section"><h2 class="h2">La feuille de route</h2><p class="chapo">De Niamey au Sahel, étape par étape.</p></div>
  ${jalons()}
</div></section>

<section class="section"><div class="wrap"><div class="tete-section"><h2 class="h2">Sur le terrain</h2></div>${PX.citations()}${PX.partenaires()}</div></section>
${PX.appel('Soutenez la filière.', 'Institutions et bailleurs : formation, chaîne du froid, équipement des collecteurs, données de la filière. Parlons-en.')}`
});

/* ---------- Actualités ---------- */
PX.route('/actualites', {
  titre: 'Actualités',
  render: () => `
<section class="page-tete"><div class="wrap"><h1 class="h1">Actualités</h1><p class="chapo">La filière sur le terrain : formations, rencontres et événements.</p></div></section>
<section class="section--serree"><div class="wrap">
  <div class="une">${PX.actuCarte(D.actualites[0])}</div>
  <div class="actus actus--deux">${D.actualites.slice(1).map(PX.actuCarte).join('')}</div>
</div></section>
${PX.appel()}`
});
PX.route('/actualites/:slug', {
  titre: p => D.actualites.find(n => n.slug === p.slug)?.titre || 'Actualités',
  render: p => {
    const n = D.actualites.find(x => x.slug === p.slug);
    if (!n) return introuvable();
    return `<article class="article wrap">${fil(['Actualités', '#/actualites'], [n.tag])}
      <h1 class="h2">${n.titre}</h1><p class="actu__meta"><span>${n.tag}</span> le ${n.date}</p>
      <div class="article__image">${A.scene(n.scene, 'actu-' + n.slug)}</div>
      <p class="chapo">${PX.aCompleter('Article à rédiger')}</p>
      <p>Le récit de cet événement, avec ses photos et les paroles des participants, prendra place ici.</p>
      <h2 class="h3">À lire aussi</h2><div class="actus actus--deux">${D.actualites.filter(x => x !== n).map(PX.actuCarte).join('')}</div>
    </article>`;
  }
});

/* ---------- Rejoindre ---------- */
const PROFILS = [['producteur', 'Coopérative ou éleveur'], ['collecteur', 'Centre de collecte'], ['transformateur', 'Laiterie'], ['distributeur', 'Point de vente'], ['livraison', 'Livraison'], ['institution', 'Institution ou bailleur'], ['emploi', 'Emploi']];
const volet = cle => {
  const t = D.types[cle], r = D.roles[cle];
  if (cle === 'institution') return `<h2 class="h3">Institutions et bailleurs</h2><p>La plateforme peut porter des programmes de formation, de chaîne du froid, d’équipement des collecteurs ou de suivi de la filière.</p>${coches(['Un interlocuteur pour vos programmes dans la filière', 'Des indicateurs suivis dans le tableau de bord', 'Un réseau d’organisations déjà identifiées'])}`;
  if (cle === 'emploi') return `<h2 class="h3">Travailler chez Proxilait</h2><p>Les postes ouverts pour le lancement, à Niamey.</p><ul class="equipe__liste">${D.metiersEquipe.map(([m, n]) => `<li><span>${m}</span><b>${n}</b></li>`).join('')}</ul>`;
  return `<h2 class="h3">${t.un} : ce que vous y gagnez</h2><p>${t.resume}</p>${coches(['Un portail à votre nom, bientôt sur votre propre adresse', ...r.fonctions])}`;
};
const formulaire = cle => cle === 'emploi' ? `
  <form class="formulaire" data-demo="Prototype : votre candidature n’est pas envoyée.">
    <div class="formulaire__duo"><label class="champ">Nom et prénom<input name="nom" required autocomplete="off"></label><label class="champ">Téléphone<input name="tel" inputmode="tel" required autocomplete="off"></label></div>
    <label class="champ">Poste<select name="poste">${D.metiersEquipe.map(([m]) => `<option>${m}</option>`).join('')}</select></label>
    <label class="champ">Parlez-nous de vous<textarea name="message"></textarea></label>
    <button class="btn btn--plein" type="submit">Envoyer ma candidature</button>
  </form>` : `
  <form class="formulaire" data-demo="Prototype : votre demande n’est pas envoyée.">
    <label class="champ">Nom de l’organisation<input name="organisation" required autocomplete="off"></label>
    <div class="formulaire__duo"><label class="champ">Votre nom<input name="nom" required autocomplete="off"></label><label class="champ">Téléphone<input name="tel" inputmode="tel" required autocomplete="off"></label></div>
    <label class="champ">Ville ou village<input name="ville" autocomplete="off"></label>
    <label class="champ">Votre projet<textarea name="message"></textarea></label>
    <button class="btn btn--plein" type="submit">Envoyer la demande</button>
  </form>`;
const rejoindre = choisi => {
  const cle = PROFILS.some(([k]) => k === choisi) ? choisi : 'producteur';
  return `
<section class="page-tete"><div class="wrap"><h1 class="h1">Rejoignez le réseau.</h1><p class="chapo">Dites-nous qui vous êtes : nous vous montrons ce que la plateforme fait pour vous.</p></div></section>
<section class="rejoindre"><div class="wrap">
  <nav class="filtres" aria-label="Vous êtes">${PROFILS.map(([k, n]) => `<a href="#/rejoindre/${k}" ${k === cle ? 'aria-current="true"' : ''}>${n}</a>`).join('')}</nav>
  <div class="rejoindre__grille"><div>${volet(cle)}</div><div class="carton rejoindre__form">${formulaire(cle)}</div></div>
</div></section>`;
};
PX.route('/rejoindre', { titre: 'Nous rejoindre', render: () => rejoindre() });
PX.route('/rejoindre/:type', { titre: 'Nous rejoindre', render: p => rejoindre(p.type) });

/* ---------- Contact ---------- */
const QUESTIONS = [
  ['Qu’est-ce que Proxilait ?', 'Une entreprise qui numérise la filière laitière au Niger et au Sahel, avec une application, un tableau de bord et des portails pour les organisations.'],
  ['Quel est le lien avec A’mansi ?', 'La laiterie A’mansi est à l’origine du projet. Proxilait est devenue une entreprise à part entière, et A’mansi y est un transformateur partenaire.'],
  ['Qui peut avoir un portail ?', 'Les coopératives de producteurs, les centres de collecte, les laiteries, les points de vente et les agences de livraison.'],
  ['L’application est-elle gratuite ?', 'Oui, le téléchargement et l’usage sont gratuits pour le consommateur.'],
  ['Où commence Proxilait ?', 'À Niamey, à partir de janvier 2027.'],
  ['Comment les données sont-elles protégées ?', null]
];
PX.route('/contact', {
  titre: 'Contact',
  render: () => `
<section class="page-tete"><div class="wrap"><h1 class="h1">Parlons de la filière.</h1><p class="chapo">Partenariat, portail, presse ou question : écrivez-nous.</p></div></section>
<section class="contact"><div class="wrap contact__grille">
  <div><ul class="coordonnees">
      <li>${icone('pin')}<span>Niamey, Niger <br>${PX.aCompleter('Adresse de l’entreprise à compléter')}</span></li>
      <li>${icone('mail')}<span>${PX.aCompleter('Adresse e-mail à compléter')}</span></li>
      <li>${icone('call')}<span>${PX.aCompleter('Numéro à compléter')}</span></li>
    </ul>
    <p>La boutique d’A’mansi, transformateur partenaire, se trouve au 11770, boulevard Mali Béro. <a class="lien" href="#/portail/amansi/contact">Voir son portail</a></p>
  </div>
  <div class="carton">
    <form class="formulaire" data-demo="Prototype : votre message n’est pas envoyé.">
      <div class="formulaire__duo"><label class="champ">Nom<input name="nom" required autocomplete="off"></label><label class="champ">E-mail ou téléphone<input name="contact" required autocomplete="off"></label></div>
      <label class="champ">Sujet<select name="sujet"><option>Partenariat</option><option>Ouvrir un portail</option><option>Institution ou bailleur</option><option>Presse</option><option>Autre</option></select></label>
      <label class="champ">Message<textarea name="message" required></textarea></label>
      <button class="btn btn--plein" type="submit">Envoyer le message</button>
    </form>
  </div>
</div></section>
<section class="section"><div class="wrap questions">
  <h2 class="h2">Questions fréquentes</h2>
  <div>${QUESTIONS.map(([q, r]) => `<details><summary>${q}${icone('plus')}</summary><p>${r || PX.aCompleter('Réponse à rédiger avec la politique de confidentialité')}</p></details>`).join('')}</div>
</div></section>`
});

const introuvable = () => `<section class="page-tete"><div class="wrap"><h1 class="h1">Cette page n’existe pas.</h1><p class="chapo"><a class="lien" href="#/">Retour à l’accueil</a></p></div></section>`;
PX.route('/introuvable', { titre: 'Page introuvable', render: introuvable });
})();
