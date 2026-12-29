/* Portails : une petite adresse autonome par organisation, futur sous-domaine <nom>.proxilait.com. */
(() => {
const PX = window.PX, D = PX.data, A = PX.art;
const { $, $$, icone } = PX;

const ONGLET = { producteur: ['production', 'Production'], collecteur: ['collectes', 'Collectes'], transformateur: ['produits', 'Nos produits'], distributeur: ['boutique', 'La boutique'], livraison: ['tournees', 'Tournées'] };
const SUIVI = { producteur: 'elever', collecteur: 'collecter', transformateur: 'transformer', distributeur: 'vendre', livraison: 'vendre' };
const onglets = o => [['', 'Aperçu'], ONGLET[o.type], ['contact', 'Contact']];
const lien = (o, k) => `#/portail/${o.slug}${k ? '/' + k : ''}`;
const FLUX = { 'cooperative-nagge': ['relais-du-fleuve'], 'cooperative-wuro': ['collecte-goroubi'], 'relais-du-fleuve': ['cooperative-nagge', 'amansi'], 'collecte-goroubi': ['cooperative-wuro', 'amansi'],
  amansi: ['relais-du-fleuve', 'collecte-goroubi', 'amansi-shop', 'satu-market', 'refell'], 'amansi-shop': ['amansi'], 'satu-market': ['amansi', 'kabu-kabu'], refell: ['amansi', 'kabu-kabu'], 'kabu-kabu': ['satu-market', 'refell'] };

/* ---------- En-tête du portail ---------- */
const chrome = (o, actif) => `
<div class="portail-barre"><div class="wrap">
  <p class="portail-barre__adresse">${icone('lock')}<span><b>${o.sous}</b>.proxilait.com</span><em>adresse à venir</em></p>
  <a href="#/reseau">${icone('left')}Retour au réseau Proxilait</a>
</div></div>
<header class="portail-entete" style="--c:${o.couleur}"><div class="wrap">
  <a class="portail-marque" href="${lien(o)}"><span class="mono">${o.monogramme}</span><span><b>${o.nom}</b><small>${D.types[o.type].un}</small></span></a>
  <nav class="portail-onglets" aria-label="Rubriques de ${o.nom}">${onglets(o).map(([k, n]) => `<a href="${lien(o, k)}" ${k === actif ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
  <a class="btn portail-acces" href="#/espace/${o.type}">${icone('user')}<span>Espace membre</span></a>
</div></header>`;

/* ---------- Visuel et bandeau ---------- */
const etagere = () => `<div class="etagere" aria-label="Produits d’A’mansi" role="img">${['lait-frais', 'yaourt', 'manshanou', 'kindirmou', 'frais-sucre', 'yaourt-sucre'].map((p, i) => `<img class="etagere__p etagere__p--${p}" src="assets/img/${p}.png" alt="">`).join('')}</div>`;
const visuel = o => {
  if (o.slug === 'amansi') return etagere();
  if (o.type === 'distributeur') return `<div class="portail-visuel">${A.devanture(o.couleur, o.nom, 'portail-' + o.slug)}</div>`;
  return `<div class="portail-visuel">${A.scene(SUIVI[o.type], 'portail-' + o.slug)}</div>`;
};
const ouvertureBoutique = o => {
  if (!o.horaires) return '';
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Niamey', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const ouvert = p.weekday !== 'Sun' && +p.hour >= 9 && +p.hour < 19;
  return `<span class="statut ${ouvert ? 'statut--ouvert' : ''}">${ouvert ? 'Ouvert maintenant' : 'Fermé pour le moment'}</span>`;
};
const bandeau = o => `
<section class="portail-bandeau" style="--c:${o.couleur}"><div class="wrap portail-bandeau__grille">
  <div>
    <p class="portail-bandeau__etat">${o.reel ? `<span class="statut statut--partenaire">${icone('shield')}Présent sur la plateforme</span>` : PX.demo('Portail de démonstration, nom fictif')}${ouvertureBoutique(o)}</p>
    <h1 class="h1">${o.nom}</h1>
    <p class="portail-bandeau__slogan">${o.slogan}</p>
    <p class="portail-bandeau__lieu">${icone('pin')}${o.adresse || o.ville}</p>
  </div>
  ${visuel(o)}
</div></section>`;

/* ---------- Blocs ---------- */
const reperes = liste => `<dl class="reperes">${liste.map(([t, v, n]) => `<div><dt>${t}</dt><dd>${v}</dd>${n ? `<small>${n}</small>` : ''}</div>`).join('')}</dl>`;
const tableau = (t, exemple = true) => `<div class="tableau"><div class="tableau__tete"><h3 class="h3">${t.titre}</h3>${exemple ? PX.demo('Données d’exemple') : ''}</div>
  <div class="tableau__defile"><table><thead><tr>${t.colonnes.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${t.lignes.map(l => `<tr>${l.map((c, i) => `<td ${i === l.length - 1 ? 'data-etat="' + c + '"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
const graphe = cle => `<div class="carton">${PX.demo('Données d’exemple')}${PX.graphe(cle)}</div>`;
const voisins = o => {
  const liste = (FLUX[o.slug] || []).map(PX.org);
  return `<div class="voisins"><h3 class="h3">Ses liens dans la chaîne</h3><ul>${liste.map(v => `<li><a href="#/portail/${v.slug}" style="--c:${v.couleur}"><span class="mono">${v.monogramme}</span><span><b>${v.nom}</b><small>${D.types[v.type].un}, ${v.ville}</small></span>${v.reel ? '' : PX.demo()}${icone('right')}</a></li>`).join('')}</ul></div>`;
};
const chaineRole = o => `<ol class="role-chaine" aria-label="Sa place dans la filière">${Object.entries(D.types).map(([k, t]) => `<li ${k === o.type ? 'class="est-ici" aria-current="step"' : ''} style="--c:${t.couleur}"><span>${icone(t.icone)}</span>${t.court}</li>`).join('')}</ol>`;

const produitsAmansi = () => `<ul class="gamme">${D.produits.map(([n, img]) => `<li><div><img src="assets/img/${img}.png" alt="" loading="lazy"></div><p>${n}</p></li>`).join('')}</ul>
  <p class="gamme__note">La gamme d’A’mansi, telle qu’elle est distribuée par les points de vente du réseau. Les prix et les commandes se trouvent dans l’application.</p>`;

/* ---------- Contenu par rubrique ---------- */
const apercu = o => {
  const r = D.roles[o.type];
  const chiffres = o.slug === 'amansi'
    ? [['Producteurs', '60', 'dans le réseau d’A’mansi'], ['Collecteurs indépendants', '4', ''], ['Points de vente', '25', ''], ['Personnes formées', '200+', 'dont 95 % de femmes']]
    : o.type === 'distributeur' ? [['Horaires', o.horaires ? '9 h à 19 h' : 'Dans l’application', o.horaires ? 'du lundi au samedi' : ''], ['Téléphone', o.tel || 'Dans l’application', ''], ['Paiement', 'Mobile money', 'ou sur place'], ['Fidélité', 'Points cumulés', 'à chaque commande']]
    : o.type === 'producteur' ? [['Membres', String(o.membres), 'éleveuses et éleveurs'], ...r.indicateurs.slice(0, 3)]
    : r.indicateurs;
  return `
  <div class="wrap portail-corps">
    <div class="portail-presentation"><div><h2 class="h2">Qui nous sommes</h2><p class="chapo">${o.texte}</p>${o.slug === 'amansi' ? '<p>Créée en 2019 et formalisée en 2021, la laiterie collecte, pasteurise et transforme le lait local, et forme les acteurs de la filière.</p>' : ''}</div>${chaineRole(o)}</div>
    <div class="portail-reperes">${o.reel ? '' : PX.demo('Chiffres d’exemple')}${reperes(chiffres)}</div>
    ${o.type === 'livraison' ? '<p class="encart-avenir">Le module livraison est en préparation. Cette page montre ce qu’une agence y trouvera.</p>' : ''}
    <div class="portail-duo">${voisins(o)}
      <div class="portail-faire"><h3 class="h3">Avec Proxilait, ${o.type === 'transformateur' ? 'la laiterie peut' : o.type === 'distributeur' ? 'le point de vente peut' : o.type === 'producteur' ? 'la coopérative peut' : o.type === 'collecteur' ? 'le centre peut' : 'l’agence pourra'}</h3><ul>${r.fonctions.map(f => `<li>${icone('check')}${f}</li>`).join('')}</ul></div></div>
  </div>`;
};

const rubrique = {
  production: o => `<div class="wrap portail-corps"><div class="portail-presentation"><div><h2 class="h2">La production de la coopérative</h2><p class="chapo">Chaque membre déclare son lait. La coopérative voit le total, la qualité et les paiements.</p></div></div>
    <div class="portail-duo">${graphe('production')}${tableau(D.roles.producteur.tableau)}</div>
    ${tableau({ titre: 'Contrôles de qualité', colonnes: ['Date', 'Température', 'pH', 'Falsification'], lignes: [['29 décembre', '27 °C', '6,7', 'Conforme'], ['28 décembre', '28 °C', '6,6', 'Conforme'], ['27 décembre', '26 °C', '6,7', 'Conforme']] })}</div>`,
  collectes: o => `<div class="wrap portail-corps"><div class="portail-presentation"><div><h2 class="h2">Le lait reçu et disponible</h2><p class="chapo">Les laiteries voient ce qui est disponible et passent commande, sans appeler chaque centre un par un.</p></div>
    <div class="disponible"><p>Lait disponible maintenant</p><b>180 L</b>${PX.demo('Exemple')}<a class="btn btn--plein" href="#/espace/transformateur">Commander ce lait</a></div></div>
    <div class="portail-duo">${graphe('semaine')}${tableau(D.roles.collecteur.tableau)}</div></div>`,
  produits: o => `<div class="wrap portail-corps"><div class="portail-presentation"><div><h2 class="h2">Du lait local, transformé à Niamey</h2><p class="chapo">Yaourts, lait caillé, fromages et beurre clarifié, produits à la laiterie.</p></div></div>
    ${produitsAmansi()}
    <div class="portail-duo">${graphe('fabrication')}${graphe('provenance')}</div></div>`,
  boutique: o => `<div class="wrap portail-corps"><div class="portail-presentation"><div><h2 class="h2">La boutique</h2><p class="chapo">${o.slug === 'amansi-shop' ? 'Les produits de la laiterie, servis au comptoir et commandés depuis l’application.' : 'Les produits disponibles, leurs quantités et les commandes se consultent dans l’application Proxilait.'}</p>
    <div class="btns"><a class="btn btn--plein" href="${D.magasins.android}" target="_blank" rel="noopener">Ouvrir sur Android</a><a class="btn btn--contour" href="${D.magasins.ios}" target="_blank" rel="noopener">Ouvrir sur iPhone</a></div></div></div>
    ${o.slug === 'amansi-shop' ? produitsAmansi() : `<div class="boutique-app"><img src="assets/app/points-de-vente.jpg" alt="Liste des points de vente dans l’application" loading="lazy"></div>`}
    <div class="portail-duo">${graphe('commandes')}${tableau(D.roles.distributeur.tableau)}</div></div>`,
  tournees: o => `<div class="wrap portail-corps"><div class="portail-presentation"><div><h2 class="h2">La tournée du jour</h2><p class="chapo">Les courses des points de vente arrivent au même endroit, dans l’ordre du trajet.</p></div>${PX.statut('a-completer', 'Module en préparation')}</div>
    <div class="portail-duo">${tableau(D.roles.livraison.tableau)}
    <div class="carton"><h3 class="h3">Frais de livraison</h3><p>Chaque point de vente règle déjà ses frais sur la plateforme :</p><ul class="liste-reglages"><li>Frais de base</li><li>Frais par article</li><li>Montant maximal</li><li>Livraison offerte à partir d’un nombre d’articles ou d’un montant</li></ul></div></div></div>`,
  contact: o => `<div class="wrap portail-corps"><div class="portail-contact">
    <div><h2 class="h2">Nous contacter</h2>
      <ul class="coordonnees">
        <li>${icone('pin')}<span>${o.adresse || o.ville + ', Niger'}</span></li>
        ${o.horaires ? `<li>${icone('clock')}<span>${o.horaires}</span></li>` : ''}
        ${o.tel ? `<li>${icone('call')}<a href="tel:${o.tel.replace(/\s/g, '')}">${o.tel}</a></li>` : ''}
        ${!o.tel ? `<li>${icone('chat')}<span>${o.reel ? 'Coordonnées dans l’application' : PX.aCompleter('Numéro à compléter')}</span></li>` : ''}
      </ul>
      <form class="formulaire" data-demo="Prototype : votre message n’est pas envoyé à ${o.nom}.">
        <div class="formulaire__duo"><label class="champ">Votre nom<input name="nom" required autocomplete="off"></label><label class="champ">Téléphone<input name="tel" inputmode="tel" autocomplete="off"></label></div>
        <label class="champ">Votre message<textarea name="message" required></textarea></label>
        <button class="btn btn--plein" type="submit">Envoyer le message</button>
      </form>
    </div>
    <div>${PX.carteReseau()}</div>
  </div></div>`
};

const introuvable = () => `<section class="page-tete"><div class="wrap"><h1 class="h1">Ce portail n’existe pas.</h1><p class="chapo"><a class="lien" href="#/reseau">Voir les portails du réseau</a></p></div></section>`;

const rendre = ({ slug, onglet = '' }) => {
  const o = PX.org(slug);
  if (!o) return introuvable();
  const vue = onglet && rubrique[onglet] && ONGLET[o.type][0] === onglet || onglet === 'contact' ? rubrique[onglet](o) : apercu(o);
  return `<div class="portail" style="--c:${o.couleur}">${onglet ? '' : bandeau(o)}${onglet ? `<div class="portail-espace"></div>` : ''}${vue}
    <footer class="portail-pied"><div class="wrap"><p>Portail de <b>${o.nom}</b>, propulsé par Proxilait.</p><p><a href="#/">proxilait.com</a><a href="#/rejoindre">Ouvrir un portail</a></p></div></footer></div>`;
};

const def = {
  titre: p => PX.org(p.slug)?.nom || 'Portail',
  chrome: p => { const o = PX.org(p.slug); return o ? chrome(o, p.onglet || '') : ''; },
  render: rendre,
  monte: (m, p, signal) => {
    PX.animerCarte(m, signal);
    const n = $(`.noeud[data-org="${p.slug}"]`, m);
    n?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true }));
  }
};
PX.route('/portail/:slug', def);
PX.route('/portail/:slug/:onglet', def);
})();
