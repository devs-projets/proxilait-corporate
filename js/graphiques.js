/* Graphiques légers en HTML : colonnes, barres et répartition, avec info-bulle et tableau des chiffres. */
(() => {
const PX = window.PX, D = PX.data;
const nombre = v => v.toLocaleString('fr-FR');
const avec = (v, u) => `${nombre(v)}${u ? '\u00a0' + u : ''}`;
const plafond = v => {
  const e = 10 ** Math.floor(Math.log10(v)), m = v / e;
  return [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(x => m <= x) * e;
};
const tableau = (g) => `<details class="graphe__chiffres"><summary>Voir les chiffres</summary><table><tbody>${g.donnees.map(([n, v]) => `<tr><th scope="row">${n}</th><td>${avec(v, g.unite)}</td></tr>`).join('')}</tbody></table></details>`;

const colonnes = g => {
  const max = plafond(Math.max(...g.donnees.map(d => d[1])));
  return `<div class="colonnes" role="img" aria-label="${g.titre} : ${g.donnees.map(([n, v]) => `${n} ${avec(v, g.unite)}`).join(', ')}">
    <div class="colonnes__grille" aria-hidden="true">${[1, 0.5, 0].map(k => `<span style="bottom:${k * 100}%"><em>${nombre(max * k)}</em></span>`).join('')}</div>
    <div class="colonnes__barres">${g.donnees.map(([n, v], i) => `<div class="colonne" tabindex="0" data-bulle="${n} : ${avec(v, g.unite)}">
      <span class="colonne__barre" style="height:${v / max * 100}%">${i === g.donnees.length - 1 ? `<b>${nombre(v)}</b>` : ''}</span><span class="colonne__nom">${n}</span></div>`).join('')}</div>
  </div>`;
};
const barres = g => {
  const max = Math.max(...g.donnees.map(d => d[1]));
  return `<ul class="barres">${g.donnees.map(([n, v]) => `<li tabindex="0" data-bulle="${n} : ${avec(v, g.unite)}"><span class="barres__nom">${n}</span><span class="barres__piste"><span style="width:${v / max * 100}%"></span></span><span class="barres__val">${avec(v, g.unite)}</span></li>`).join('')}</ul>`;
};
const parts = g => `<div class="parts"><div class="parts__bande">${g.donnees.map(([n, v], i) => `<span class="parts__seg c${i + 1}" style="flex:${v}" tabindex="0" data-bulle="${n} : ${avec(v, g.unite)}" aria-label="${n} : ${avec(v, g.unite)}"></span>`).join('')}</div>
  <ul class="parts__legende">${g.donnees.map(([n, v], i) => `<li><span class="puce c${i + 1}"></span><span>${n}</span><b>${avec(v, g.unite)}</b></li>`).join('')}</ul></div>`;

const FORMES = { colonnes, barres, parts };
const graphe = (cle, { chiffres = true } = {}) => {
  const g = D.graphes[cle];
  return `<figure class="graphe"><figcaption>${g.titre}</figcaption>${FORMES[g.type](g)}${chiffres && g.type !== 'parts' ? tableau(g) : ''}</figure>`;
};

/* Info-bulle unique pour toutes les marques qui portent data-bulle. */
const bulle = () => document.getElementById('bulle');
const montrer = (cible, x, y) => {
  const b = bulle();
  b.textContent = cible.dataset.bulle;
  b.hidden = false;
  const r = b.getBoundingClientRect();
  b.style.left = Math.min(innerWidth - r.width - 8, Math.max(8, x - r.width / 2)) + 'px';
  b.style.top = Math.max(8, y - r.height - 12) + 'px';
};
document.addEventListener('pointermove', e => {
  const c = e.target.closest?.('[data-bulle]');
  if (c) montrer(c, e.clientX, e.clientY); else if (bulle() && !bulle().hidden) bulle().hidden = true;
});
document.addEventListener('focusin', e => {
  const c = e.target.closest?.('[data-bulle]');
  if (!c) return;
  const r = c.getBoundingClientRect();
  montrer(c, r.left + r.width / 2, r.top);
});
document.addEventListener('focusout', () => { if (bulle()) bulle().hidden = true; });
addEventListener('scroll', () => { if (bulle()) bulle().hidden = true; }, { passive: true });

Object.assign(PX, { graphe, barres, nombre });
})();
