/* Socle : navigation, en-tête, typographie, mode relecture, petits messages. */
window.PX = window.PX || {};
(() => {
const PX = window.PX, D = PX.data;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icone = (n, c) => PX.art.icon(n, c);
const org = slug => D.organisations.find(o => o.slug === slug);
const orgsDe = type => D.organisations.filter(o => o.type === type);

/* Étiquette d'un contenu fictif ou à confirmer, visible seulement en mode relecture (ou toujours pour le fictif). */
const statut = (s, texte) => `<span class="note note--${s}" data-statut="${s}">${texte}</span>`;
const demo = (t = 'Démonstration') => statut('exemple', t);
const aCompleter = (t = 'À compléter') => statut('a-completer', t);

/* ---------- Routes ---------- */
const routes = [];
const route = (motif, def) => {
  const cles = [];
  const re = new RegExp('^' + motif.replace(/:(\w+)/g, (_, k) => (cles.push(k), '([^/]+)')) + '$');
  routes.push({ re, cles, def });
};
const trouver = chemin => {
  for (const r of routes) {
    const m = chemin.match(r.re);
    if (m) return { def: r.def, p: Object.fromEntries(r.cles.map((k, i) => [k, decodeURIComponent(m[i + 1])])) };
  }
  return null;
};
const cheminCourant = () => (location.hash.slice(1) || '/').replace(/(.)\/+$/, '$1');

let controle = null;
const observateurs = [];
const observer = (cibles, fn, options) => {
  const o = new IntersectionObserver(fn, options);
  [].concat(cibles).filter(Boolean).forEach(c => o.observe(c));
  observateurs.push(o);
  return o;
};

/* ---------- Typographie française : espaces insécables ---------- */
const typo = racine => {
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const s = n.nodeValue;
    if (!s.trim()) continue;
    const t = s.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
      .replace(/(\d) (?=(L|%|h|t|°C|unités|pots|millions|FCFA)\b|%|°C)/g, '$1\u00a0');
    if (t !== s) n.nodeValue = t;
  }
};

/* ---------- Grands chiffres ----------
   Un chiffre s'écrit en entier ; s'il débordait, « millions » devient « M ». */
const court = v => /millions?/i.test(v) ? ` data-court="${v.replace(/\s*millions?/i, '\u00a0M')}"` : '';
const ajusterChiffres = racine => {
  const liste = $$('[data-court]', racine);
  if (!liste.length) return;
  liste.forEach(el => { el.dataset.long = el.textContent; });
  const mettre = el => {
    el.textContent = el.dataset.long;
    if (el.scrollWidth <= el.clientWidth + 1) return;
    const [nombre, unite] = el.dataset.court.split('\u00a0');
    el.innerHTML = `${nombre}\u00a0<abbr title="millions">${unite}</abbr>`;
  };
  const o = new ResizeObserver(entrees => entrees.forEach(e => mettre(e.target)));
  liste.forEach(el => o.observe(el));
  observateurs.push(o);
  document.fonts?.ready.then(() => liste.forEach(el => el.isConnected && mettre(el)));
};

/* ---------- Mode relecture ---------- */
let relectureVisible = false; // outil de validation masqué : Option (Alt) + R l'affiche ou le retire
const majRelecture = () => {
  const b = $('#relecture');
  const n = $$('#contenu [data-statut], #entete-portail [data-statut]').filter(e => e.offsetParent || e.parentElement?.offsetParent).length;
  b.querySelector('b').textContent = n;
  b.hidden = !relectureVisible || (!n && !document.body.classList.contains('relecture'));
};
const basculerRelecture = () => {
  const actif = document.body.classList.toggle('relecture');
  $('#relecture').setAttribute('aria-pressed', actif);
  $('#legende').hidden = !actif;
};

/* ---------- Messages courts ---------- */
const toast = texte => {
  const zone = $('#toasts'), t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `${icone('check')}<span>${texte}</span>`;
  zone.append(t);
  setTimeout(() => { t.classList.add('toast--sort'); setTimeout(() => t.remove(), 350); }, 3600);
};

/* ---------- En-tête ---------- */
let sombre = false;
const majEntete = () => {
  const e = $('#entete');
  const haut = scrollY < 24 && !document.body.classList.contains('menu-ouvert');
  e.classList.toggle('entete--claire', sombre && haut);
  e.classList.toggle('entete--pleine', !haut);
};
const majNav = chemin => {
  $$('[data-nav]').forEach(a => {
    const actif = chemin === a.dataset.nav || chemin.startsWith(a.dataset.nav + '/') || (a.dataset.nav === '/reseau' && chemin.startsWith('/portail'));
    a.classList.toggle('est-actif', actif);
    if (actif) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  $$('.sousmenu__liste a:not(.sousmenu__tout)').forEach(a => {
    if (a.getAttribute('href') === '#' + chemin) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
};
const ouvrirGroupe = (g, ouvert) => {
  g.classList.toggle('est-ouvert', ouvert);
  $('.nav__plus', g)?.setAttribute('aria-expanded', ouvert);
};
const fermerMenu = () => {
  document.body.classList.remove('menu-ouvert');
  $('#burger')?.setAttribute('aria-expanded', 'false');
  $$('.nav__groupe').forEach(g => ouvrirGroupe(g, false));
  majEntete();
};

/* Une rangée de pastilles qui défile montre d'emblée le choix actif. */
const montrerChoix = racine => $$('.filtres, .roles', racine).forEach(rangee => {
  const choix = $('[aria-current], [aria-pressed="true"]', rangee);
  if (!choix) return;
  const r = rangee.getBoundingClientRect(), c = choix.getBoundingClientRect();
  rangee.scrollLeft += c.left + c.width / 2 - (r.left + r.width / 2);
});

/* ---------- Rendu d'une page ---------- */
let cheminPrecedent = null, garderDefilement = false;
const peindre = () => {
  const chemin = cheminCourant();
  const t = trouver(chemin) || trouver('/introuvable');
  controle?.abort();
  controle = new AbortController();
  observateurs.splice(0).forEach(o => o.disconnect());
  fermerMenu();

  const main = $('#contenu'), def = t.def;
  main.innerHTML = def.render(t.p);
  const chrome = def.chrome?.(t.p) || '';
  $('#entete-portail').innerHTML = chrome;
  document.body.classList.toggle('portail-ouvert', !!chrome);
  sombre = !!def.sombre;
  const titre = typeof def.titre === 'function' ? def.titre(t.p) : def.titre;
  document.title = titre ? `${titre} · Proxilait` : 'Proxilait, la filière laitière du Sahel connectée';
  typo(main);
  typo($('#entete-portail'));
  if (cheminPrecedent !== null) {
    if (!garderDefilement) window.scrollTo({ top: 0, behavior: 'instant' });
    main.focus({ preventScroll: true });
  }
  garderDefilement = false;
  cheminPrecedent = chemin;
  majNav(chemin);
  majEntete();
  def.monte?.(main, t.p, controle.signal);
  montrerChoix(main);
  ajusterChiffres(main);
  majRelecture();
};
const aller = () => {
  if (!document.startViewTransition || calme() || cheminPrecedent === null) return peindre();
  const vt = document.startViewTransition(peindre);
  vt.ready.catch(() => {});
  vt.finished.catch(() => {});
};

const demarrer = () => {
  history.scrollRestoration = 'manual';
  addEventListener('hashchange', aller);
  addEventListener('scroll', majEntete, { passive: true });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"], [data-aller], [data-action]');
    if (!e.target.closest('.nav__groupe') && !document.body.classList.contains('menu-ouvert')) $$('.nav__groupe').forEach(g => ouvrirGroupe(g, false));
    if (!a) return;
    if (a.matches('.evitement')) { e.preventDefault(); $('#contenu').focus(); $('#contenu').scrollIntoView(); return; }
    if (a.dataset.aller) { e.preventDefault(); $(a.dataset.aller)?.scrollIntoView({ behavior: calme() ? 'auto' : 'smooth', block: 'start' }); return; }
    if (a.dataset.action === 'menu') {
      const o = document.body.classList.toggle('menu-ouvert'); a.setAttribute('aria-expanded', o);
      if (o) $$('.nav__groupe').forEach(g => ouvrirGroupe(g, !!$('a.est-actif', g))); // la rubrique en cours est déjà dépliée
      majEntete(); return;
    }
    if (a.dataset.action === 'groupe') {
      const g = a.closest('.nav__groupe'), o = !g.classList.contains('est-ouvert');
      $$('.nav__groupe').forEach(x => ouvrirGroupe(x, x === g && o)); return;
    }
    if (a.dataset.action === 'relecture') { basculerRelecture(); return; }
    const href = a.getAttribute('href');
    const filtre = !!a.closest('.filtres'); // changer de filtre ne doit pas renvoyer en haut de page
    if (href && href.slice(1) === cheminCourant()) { e.preventDefault(); if (e.detail) a.blur(); if (filtre) return; fermerMenu(); window.scrollTo({ top: 0, behavior: calme() ? 'auto' : 'smooth' }); }
    else if (filtre && !(e.metaKey || e.ctrlKey || e.shiftKey)) garderDefilement = true;
  });
  document.addEventListener('submit', e => {
    if (!e.target.matches('[data-demo]')) return;
    e.preventDefault();
    toast(e.target.dataset.demo || 'Prototype : rien n’est envoyé.');
    e.target.reset();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') fermerMenu();
    if (e.altKey && e.code === 'KeyR') {
      e.preventDefault();
      relectureVisible = !relectureVisible;
      if (!relectureVisible && document.body.classList.contains('relecture')) basculerRelecture();
      majRelecture();
    }
  });
  $$('.sousmenu a[data-type], .sousmenu a[data-icone]').forEach(a => {
    const t = D.types[a.dataset.type], couleur = t?.couleur || a.dataset.couleur;
    a.insertAdjacentHTML('afterbegin', `<i class="sousmenu__icone" style="--c:${couleur}" aria-hidden="true">${icone(t?.icone || a.dataset.icone)}</i>`);
  });
  typo($('#pied'));
  typo($('#entete'));
  peindre();
};

Object.assign(PX, { $, $$, esc, calme, icone, org, orgsDe, statut, demo, aCompleter, route, observer, toast, typo, majRelecture, court, demarrer });
})();
