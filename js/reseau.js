/* Le réseau : carte vivante du Sud-Ouest du Niger et annuaire des portails. */
(() => {
const PX = window.PX, D = PX.data, A = PX.art;
const { $, $$, icone } = PX;

const W = 800, H = 540;
const pr = ([lon, lat]) => [(lon - 0.85) * 275, (14.55 - lat) * 275];
// ville, longitude, latitude, décalage du nom (x, y), alignement
const VILLES = [['Niamey', 2.11, 13.51], ['Tillabéri', 1.45, 14.21, -10, -30, 'end'], ['Gothèye', 1.58, 13.83, -10, -30, 'end'], ['Say', 2.36, 13.10, 30, 14, 'start'], ['Dosso', 3.19, 13.05, -10, -30, 'end']];
const PAYS = [['Mali', 1.05, 14.42], ['Burkina Faso', 1.0, 13.05], ['Bénin', 2.78, 12.70], ['Nigeria', 3.45, 12.75]];
const FLUX = [['cooperative-nagge', 'relais-du-fleuve'], ['relais-du-fleuve', 'amansi'], ['cooperative-wuro', 'collecte-goroubi'], ['collecte-goroubi', 'amansi'],
  ['amansi', 'amansi-shop'], ['amansi', 'satu-market'], ['amansi', 'refell'], ['kabu-kabu', 'satu-market'], ['kabu-kabu', 'refell']];

const position = o => { const [x, y] = pr(o.pos), [dx, dy] = o.decalage || [0, 0]; return [x + dx, y + dy]; };
const courbe = (a, b, k) => {
  const [x1, y1] = a, [x2, y2] = b, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${(mx - dy / l * k).toFixed(1)} ${(my + dx / l * k).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

let serie = 0;
const carteReseau = (filtre = null) => {
  const id = 'carte' + (++serie);
  const liens = FLUX.map(([a, b], i) => {
    const A1 = PX.org(a), B = PX.org(b), pa = position(A1), pb = position(B), proche = Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) < 90;
    const d = courbe(pa, pb, proche ? 10 : 28), actif = !filtre || A1.type === filtre || B.type === filtre;
    return `<g class="lien ${actif ? '' : 'attenue'}" data-a="${a}" data-b="${b}"><path id="${id}-l${i}" d="${d}" class="lien__trait"/>
      ${PX.calme() ? '' : `<circle r="3.600" class="lien__point"><animateMotion dur="${proche ? 2.400 : 4.200}s" begin="${(i * 0.470).toFixed(2)}s" repeatCount="indefinite"><mpath href="#${id}-l${i}"/></animateMotion></circle>`}</g>`;
  }).join('');
  const noeuds = D.organisations.map(o => {
    const t = D.types[o.type], [x, y] = position(o), actif = !filtre || o.type === filtre, enVille = o.ville === 'Niamey';
    return `<a href="#/portail/${o.slug}" class="noeud ${enVille ? 'noeud--ville' : ''} ${o.reel ? '' : 'noeud--demo'} ${actif ? '' : 'attenue'}" data-org="${o.slug}" aria-label="${o.nom}, ${t.un.toLowerCase()} à ${o.ville}. Ouvrir le portail.">
      <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="noeud__anneau" r="25" style="stroke:${t.couleur}"/><circle class="noeud__fond" r="19" style="fill:${t.couleur}"/>
      <g transform="translate(-11 -11)" class="noeud__icone">${icone(t.icone).replace('<svg ', '<svg width="22" height="22" ')}</g>
      <text y="42" class="noeud__nom">${o.nom}</text></g></a>`;
  }).join('');
  return `<div class="carte-reseau">
    <svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Carte du réseau Proxilait dans le Sud-Ouest du Niger">
      <rect class="carte__fond" width="${W}" height="${H}"/>
      <path class="carte__pays" d="${A.chemin(A.FRONTIERE, pr, true)}"/>
      <path class="carte__fleuve" d="${A.lisse(A.FLEUVE, pr)}"/><path class="carte__courant" d="${A.lisse(A.FLEUVE, pr)}"/>
      ${PAYS.map(([n, lo, la]) => { const [x, y] = pr([lo, la]); return `<text x="${x}" y="${y}" class="carte__voisin">${n}</text>`; }).join('')}
      ${VILLES.map(([n, lo, la, dx, dy, al]) => { const [x, y] = pr([lo, la]); return n === 'Niamey' ? `<g class="carte__ville"><circle cx="${x}" cy="${y}" r="104" class="carte__aire"/><text x="${x}" y="${y + 6}" class="carte__niamey">Niamey</text></g>` : `<g class="carte__ville"><circle cx="${x}" cy="${y}" r="3.500"/><text x="${x + dx}" y="${y + dy}" style="text-anchor:${al}">${n}</text></g>`; }).join('')}
      ${liens}${noeuds}
    </svg>
    <ul class="carte__legende">${Object.values(D.types).map(t => `<li style="--c:${t.couleur}"><i></i>${t.pluriel}</li>`).join('')}<li class="carte__legende-demo"><i></i>Démonstration</li></ul>
  </div>`;
};

/* Survol d'un nœud ou d'une ligne de l'annuaire : ses liens s'allument. */
const animerCarte = (racine, signal) => {
  $$('.carte-reseau', racine).forEach(carte => {
    const svg = $('svg', carte);
    const allumer = slug => {
      svg.classList.toggle('survol', !!slug);
      const voisins = new Set([slug]);
      $$('.lien', svg).forEach(l => { const on = l.dataset.a === slug || l.dataset.b === slug; l.classList.toggle('allume', on); if (on) { voisins.add(l.dataset.a); voisins.add(l.dataset.b); } });
      $$('.noeud', svg).forEach(n => { n.classList.toggle('allume', voisins.has(n.dataset.org)); n.classList.toggle('choisi', n.dataset.org === slug); });
    };
    const zone = carte.closest('.reseau__grille, .apercu__grille') || carte;
    ['pointerover', 'focusin'].forEach(ev => zone.addEventListener(ev, e => { const n = e.target.closest('[data-org]'); if (n) allumer(n.dataset.org); }, { signal }));
    ['pointerout', 'focusout'].forEach(ev => zone.addEventListener(ev, e => { const n = e.target.closest('[data-org]'); if (n && !n.contains(e.relatedTarget)) allumer(null); }, { signal }));
  });
};

/* ---------- Annuaire ---------- */
const ligne = o => `<li><a class="annuaire__ligne" href="#/portail/${o.slug}" data-org="${o.slug}" style="--c:${o.couleur}">
  <span class="mono">${o.monogramme}</span>
  <span class="annuaire__texte"><b>${o.nom}</b><small>${D.types[o.type].un}, ${o.ville}</small></span>
  ${o.reel ? '' : PX.demo()}
  ${icone('right', 'annuaire__fleche')}
</a></li>`;

const page = (filtre) => {
  const t = filtre && D.types[filtre];
  const liste = D.organisations.filter(o => !filtre || o.type === filtre);
  return `
<section class="page-tete"><div class="wrap">
  <h1 class="h1">${t ? t.pluriel + ' du réseau' : 'Les organisations qui font Proxilait.'}</h1>
  <p class="chapo">${t ? t.resume : 'Une coopérative, un centre de collecte, une laiterie, un point de vente ou une agence de livraison : chaque organisation présente sur la plateforme a son portail.'}</p>
</div></section>
<section class="reseau"><div class="wrap">
  <nav class="filtres" aria-label="Filtrer par métier">
    <a href="#/reseau" ${!filtre ? 'aria-current="true"' : ''}>Toutes <span>${D.organisations.length}</span></a>
    ${Object.entries(D.types).map(([k, v]) => `<a href="#/reseau/${k}" style="--c:${v.couleur}" ${filtre === k ? 'aria-current="true"' : ''}><i></i>${v.pluriel} <span>${PX.orgsDe(k).length}</span></a>`).join('')}
  </nav>
  <div class="reseau__grille">
    <div class="reseau__carte">${carteReseau(filtre)}</div>
    <div class="reseau__liste">
      <ul class="annuaire">${liste.map(ligne).join('')}</ul>
      ${filtre === 'livraison' ? `<p class="reseau__encart">Le module livraison est en préparation. Il s’appuiera sur les frais de livraison déjà paramétrables par les points de vente.</p>` : ''}
      <a class="rejoindre-ligne" href="#/rejoindre${filtre ? '/' + filtre : ''}">${icone('plus')}<span><b>Votre organisation ici</b><small>Demander l’ouverture d’un portail</small></span></a>
    </div>
  </div>
</div></section>
<section class="section section--brume sousdomaines"><div class="wrap sousdomaines__grille">
  <div><h2 class="h2">Une adresse pour chaque organisation.</h2>
    <p class="chapo">Les portails vivent aujourd’hui à l’intérieur de ce site. Demain, chacun aura sa propre adresse, avec la même identité et les mêmes outils.</p></div>
  <ul class="sousdomaines__liste">${liste.slice(0, 4).map(o => `<li><a class="adresse" href="#/portail/${o.slug}" style="--c:${o.couleur}"><span class="mono">${o.monogramme}</span><span class="adresse__texte">${icone('lock')}<b>${o.sous}</b>.proxilait.com</span><span class="adresse__nom">${o.nom}</span></a></li>`).join('')}</ul>
</div></section>
${PX.appel('Rejoignez le réseau.', 'Nous ouvrons les premiers portails à Niamey avec le lancement, en janvier 2027.')}`;
};

PX.route('/reseau', { titre: 'Le réseau', render: () => page(null), monte: (m, p, s) => animerCarte(m, s) });
PX.route('/reseau/:type', {
  titre: p => D.types[p.type] ? D.types[p.type].pluriel : 'Le réseau',
  render: p => page(D.types[p.type] ? p.type : null),
  monte: (m, p, s) => animerCarte(m, s)
});

Object.assign(PX, { carteReseau, animerCarte });
})();
