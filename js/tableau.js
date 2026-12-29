/* Tableau de bord de démonstration : un écran par métier, et l'espace partenaires. */
(() => {
const PX = window.PX, D = PX.data;
const { $, $$, icone } = PX;

const contenu = cle => {
  const r = D.roles[cle], o = r.org && PX.org(r.org);
  return `
  <aside class="bord__menu" aria-label="Menu du tableau de bord">
    <p class="bord__org"><span class="mono" style="--c:${o ? o.couleur : '#0e5a3f'}">${o ? o.monogramme : 'Px'}</span><span>${o ? o.nom : 'Proxilait'}</span></p>
    ${r.menu.map((m, i) => `<button type="button" ${i === 0 ? 'class="est-actif" aria-current="page"' : 'data-rubrique="' + m + '"'}>${m}</button>`).join('')}
  </aside>
  <div class="bord__main">
    <div class="bord__tete"><div><h3>${r.titre}</h3><p>${r.pour}</p></div>${r.aVenir ? PX.statut('a-completer', 'Module en préparation') : PX.demo('Données d’exemple')}</div>
    <dl class="bord__reperes">${r.indicateurs.map(([t, v, n]) => `<div><dt>${t}</dt><dd>${v}</dd><small>${n || '&nbsp;'}</small></div>`).join('')}</dl>
    ${r.graphes.length ? `<div class="bord__graphes ${r.graphes.length === 1 ? 'bord__graphes--un' : ''}">${r.graphes.map(g => `<div class="carton">${PX.graphe(g, { chiffres: false })}</div>`).join('')}</div>` : ''}
    <div class="tableau"><div class="tableau__tete"><h4>${r.tableau.titre}</h4></div><div class="tableau__defile"><table><thead><tr>${r.tableau.colonnes.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
      <tbody>${r.tableau.lignes.map(l => `<tr>${l.map((c, i) => `<td ${i === l.length - 1 ? 'data-etat="' + c + '"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>
  </div>`;
};

const fenetre = cle => `
<div class="fenetre">
  <div class="navigateur__barre"><i></i><i></i><i></i><em>proxilait.com/tableau-de-bord</em></div>
  <div class="bord" data-bord>${contenu(cle)}</div>
</div>`;

const profils = actif => `<div class="roles" role="group" aria-label="Choisir un profil">${Object.entries(D.roles).map(([k, r]) => `<button type="button" data-role="${k}" aria-pressed="${k === actif}">${r.nom}${r.aVenir ? ' <small>bientôt</small>' : ''}</button>`).join('')}</div>`;

const fonctions = cle => `<div class="bord-fonctions"><h2 class="h3">${D.roles[cle].nom} : ce que l’on fait ici</h2><ul>${D.roles[cle].fonctions.map(f => `<li>${icone('check')}${f}</li>`).join('')}</ul></div>`;

const brancher = (racine, signal) => {
  racine.addEventListener('click', e => {
    const bouton = e.target.closest('[data-role]');
    if (bouton) {
      const cle = bouton.dataset.role, zone = $('[data-bord]', racine);
      $$('[data-role]', racine).forEach(b => b.setAttribute('aria-pressed', b === bouton));
      const changer = () => {
        zone.innerHTML = contenu(cle);
        const f = $('[data-fonctions]', racine); if (f) f.innerHTML = fonctions(cle);
        PX.typo(racine); PX.majRelecture();
      };
      if (document.startViewTransition && !PX.calme()) document.startViewTransition(changer).finished.catch(() => {}); else changer();
      return;
    }
    const rub = e.target.closest('[data-rubrique]');
    if (rub) PX.toast(`Démonstration : la rubrique « ${rub.dataset.rubrique} » s’ouvre dans la version connectée.`);
  }, { signal });
};

PX.route('/solutions/tableau-de-bord', {
  titre: 'Le tableau de bord',
  render: () => `
  <section class="page-tete"><div class="wrap">
    <nav class="fil" aria-label="Fil d’Ariane"><a href="#/solutions">Solutions</a>${icone('right')}<span aria-current="page">Tableau de bord</span></nav>
    <h1 class="h1">Un tableau de bord qui parle le métier de chacun.</h1>
    <p class="chapo">Le même outil, sur le web, pour l’équipe Proxilait et ses partenaires. Chaque compte voit ce qui le concerne. Choisissez un profil.</p>
  </div></section>
  <section class="bord-section"><div class="wrap">
    ${profils('admin')}
    ${fenetre('admin')}
    <div data-fonctions>${fonctions('admin')}</div>
  </div></section>
  ${PX.appel('Voulez-vous essayer avec vos données ?', 'Nous accompagnons les premiers partenaires : mise en route, formation et reprise de leurs informations.')}`,
  monte: (m, p, s) => brancher(m, s)
});

/* ---------- Espace partenaires : entrée en démonstration, sans mot de passe ---------- */
PX.route('/espace', {
  titre: 'Espace partenaires',
  render: () => `
  <section class="page-tete"><div class="wrap">
    <h1 class="h1">Espace partenaires</h1>
    <p class="chapo">Ici se connectent les organisations du réseau. Dans ce prototype, choisissez un profil : aucun identifiant n’est demandé.</p>
  </div></section>
  <section class="espace"><div class="wrap"><ul class="espace__liste">${Object.entries(D.roles).map(([k, r]) => {
    const o = r.org && PX.org(r.org);
    return `<li><a href="#/espace/${k}"><span class="mono" style="--c:${o ? o.couleur : '#0e5a3f'}">${o ? o.monogramme : 'Px'}</span><span><b>${r.nom}</b><small>${o ? o.nom : r.pour}</small></span>${r.aVenir ? PX.statut('a-completer', 'Bientôt') : icone('right')}</a></li>`;
  }).join('')}</ul></div></section>`
});
PX.route('/espace/:role', {
  titre: p => D.roles[p.role] ? `Espace ${D.roles[p.role].nom.toLowerCase()}` : 'Espace partenaires',
  render: p => {
    const cle = D.roles[p.role] ? p.role : 'admin';
    return `<section class="espace-ouvert"><div class="wrap">
      <div class="espace-ouvert__tete"><a class="lien" href="#/espace">${icone('left')}Changer de profil</a>${profils(cle)}</div>
      ${fenetre(cle)}
      <div data-fonctions>${fonctions(cle)}</div>
    </div></section>`;
  },
  monte: (m, p, s) => brancher(m, s)
});

PX.tableauDeBord = fenetre;
})();
