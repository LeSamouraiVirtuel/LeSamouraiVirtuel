// Règles V3 « Village à ressources » : chaque bâtiment a une utilité, et chaque niveau change des chiffres visibles
// (inspiré de Dragons of Atlantis pour l'économie et de Bid Master pour l'utilité de chaque lieu). Voir PLAN-V3.md.
// Aucune dépendance graphique.
//
// Boucle : les bâtiments de production remplissent leur petit stock (environ 1 h) → on touche la bulle pour récolter
// → les ressources servent à améliorer les bâtiments et à fabriquer les jouets des lettres d'enfants
// → les lettres rapportent pièces, XP, étoiles et outils → la Maison du Père Noël débloque la suite.

/* ===================== RESSOURCES, JOUETS, MATÉRIAUX ===================== */
// ic : modèle 3D de l'icône ; res : ressource de base (plafonnée par l'entrepôt)
export const ITEMS = {
  coins:  {name: 'Pièces', ic: 'Money_Coins_Stack_Medium', res: true},
  wood:   {name: 'Bois', ic: 'Wood_Planks_Stack_Medium', res: true},
  cookies:{name: 'Biscuits', ic: 'cookie', res: true},
  fabric: {name: 'Tissu', ic: 'Textiles_Stack_Large_Colored', res: true},
  // jouets fabriqués à l'Atelier (demandés dans les lettres)
  train:  {name: 'Petit train', ic: 'train_locomotive', toy: true},
  box:    {name: 'Boîte de biscuits', ic: 'plate_decorated_A', toy: true},
  sled:   {name: 'Luge', ic: 'sled', toy: true},
  plush:  {name: 'Bonhomme en peluche', ic: 'snowman', toy: true},
  nut:    {name: 'Casse-noisette', ic: 'nutcracker', toy: true},
  cane:   {name: "Sucre d'orge géant", ic: 'candycane_large', toy: true},
  sock:   {name: 'Chaussette garnie', ic: 'sock-red-cane', toy: true},
  bell:   {name: 'Cloche dorée', ic: 'bell_decorated', toy: true},
  paper:  {name: 'Papier cadeau', ic: 'present_A_red'},
  ginger: {name: 'Bonhomme en pain d’épices', ic: 'gingerbread-man', toy: true},
  choco:  {name: 'Chocolat chaud', ic: 'hot_chocolate_decorated', toy: true},
  wagon:  {name: 'Wagon de cadeaux', ic: 'train_tender_presents_A', toy: true},
  wreath: {name: 'Couronne de l’Avent', ic: 'wreath-decorated', toy: true},
  ball:   {name: 'Boule de Noël', ic: 'present_sphere_A_red', toy: true},
  lamp:   {name: 'Lanterne magique', ic: 'lantern_decorated', toy: true},
  minitree: {name: 'Petit sapin', ic: 'christmas_tree_decorated', toy: true},
  snowball: {name: 'Lance-boules de neige', ic: 'snowball_pile', toy: true},
  gbhouse: {name: 'Maison en pain d’épices', ic: 'gingerbread_house_decorated', toy: true},
  bigsled: {name: 'Grand traîneau', ic: 'sled-long', toy: true},
  // outils pour dégager la forêt (lettres, train, mini-jeux, tâches)
  axe:    {name: 'Hache', ic: 'Wood_Log_A', mat: true},
  saw:    {name: 'Scie', ic: 'Wood_Planks_Stack_Small', mat: true},
  // matériaux rares, sans plafond : ils se farment à la Grotte aux cristaux et avec les expéditions des rennes,
  // et les gros niveaux de bâtiment les exigent (comme l'élixir noir de Clash of Clans ou les minerais de DoA)
  ice:    {name: 'Cristal de glace', ic: 'Gems_Chest', mat: true, rare: true},
  gold:   {name: "Lingot d'or polaire", ic: 'Gold_Bars_Stack_Small', mat: true, rare: true},
};
export const RARE = ['ice', 'gold'];
export const RES = ['coins', 'wood', 'cookies', 'fabric'];

// jouets : coût, temps de fabrication (s), XP, valeur, niveau joueur requis
export const TOYS = {
  train: {cost: {wood: 30}, time: 30, xp: 4, value: 40, lvl: 1},
  box:   {cost: {cookies: 30}, time: 45, xp: 5, value: 50, lvl: 1},
  sled:  {cost: {wood: 60}, time: 90, xp: 8, value: 80, lvl: 3},
  plush: {cost: {fabric: 25}, time: 120, xp: 10, value: 100, lvl: 4},
  nut:   {cost: {wood: 50, fabric: 25}, time: 240, xp: 16, value: 170, lvl: 6},
  cane:  {cost: {cookies: 60, wood: 30}, time: 200, xp: 14, value: 150, lvl: 7},
  sock:  {cost: {fabric: 45, cookies: 40}, time: 360, xp: 22, value: 260, lvl: 9},
  bell:  {cost: {wood: 120, fabric: 60, coins: 300}, time: 600, xp: 40, value: 520, lvl: 12},
  ginger:  {cost: {cookies: 90, fabric: 20}, time: 420, xp: 13, value: 320, lvl: 14},
  choco:   {cost: {cookies: 120, coins: 200}, time: 480, xp: 15, value: 380, lvl: 16},
  wagon:   {cost: {wood: 160, fabric: 60}, time: 720, xp: 22, value: 560, lvl: 18},
  wreath:  {cost: {wood: 90, fabric: 90, ice: 2}, time: 900, xp: 26, value: 680, lvl: 21},
  ball:    {cost: {fabric: 120, coins: 400, ice: 3}, time: 1080, xp: 30, value: 800, lvl: 24},
  lamp:    {cost: {wood: 200, coins: 600, ice: 4}, time: 1500, xp: 37, value: 1000, lvl: 27},
  minitree:{cost: {wood: 260, fabric: 120, ice: 5}, time: 1800, xp: 44, value: 1250, lvl: 31},
  snowball:{cost: {wood: 300, cookies: 200, gold: 1}, time: 2400, xp: 55, value: 1600, lvl: 35},
  gbhouse: {cost: {cookies: 500, wood: 250, gold: 2}, time: 3000, xp: 70, value: 2100, lvl: 40},
  bigsled: {cost: {wood: 600, fabric: 300, gold: 3, ice: 8}, time: 3600, xp: 90, value: 2800, lvl: 45},
  // pas un jouet : sert à emballer les jouets d'une lettre (+50 % de pièces et d'XP)
  paper: {cost: {wood: 20, cookies: 15}, time: 60, xp: 2, value: 0, lvl: 3, wrap: true},
};

/* ===================== BÂTIMENTS ===================== */
// kind : hq | prod | house | storage | craft | orders | stable | fun | deco | path
// cost : coût du niveau 1 (×1,6 par niveau) ; time : secondes du niveau 1 (×1,55) ; hq : niveau de Maison requis
export const BUILDINGS = {
  santa:    {name: 'Maison du Père Noël', kind: 'hq', w: 4, h: 4, unique: true, max: 25, cost: {coins: 120, wood: 150}, time: 20,
             desc: 'Le cœur du village. Son niveau fixe le niveau maximum des autres bâtiments et débloque de nouveaux bâtiments.'},
  sawmill:  {name: 'Scierie', kind: 'prod', res: 'wood', rate: 1440, w: 3, h: 3, cost: {coins: 40, wood: 20}, time: 8, hq: 1,
             desc: 'Les lutins débitent les vieux sapins en planches.'},
  letters:  {name: 'Bureau des lettres', kind: 'prod', res: 'coins', rate: 900, w: 3, h: 3, cost: {coins: 30, wood: 40}, time: 8, hq: 1,
             desc: 'Les lettres des enfants arrivent ici, souvent avec une pièce pour le village.'},
  bakery:   {name: 'Four à biscuits', kind: 'prod', res: 'cookies', rate: 840, w: 3, h: 3, cost: {coins: 60, wood: 60}, time: 10, hq: 1,
             desc: 'Des biscuits au gingembre tout chauds : les lutins en ont besoin pour les gros chantiers.'},
  mill:     {name: 'Filature', kind: 'prod', res: 'fabric', rate: 450, w: 3, h: 3, cost: {coins: 250, wood: 200, cookies: 60}, time: 30, hq: 3,
             desc: 'La laine des moutons du Pôle devient du tissu pour les peluches et les chaussettes.'},
  cabin:    {name: 'Chalet des lutins', kind: 'house', w: 2, h: 2, cost: {coins: 50, wood: 60}, time: 6, hq: 1,
             desc: 'Loge des lutins : ce sont les ouvriers des bâtiments de production.'},
  storage:  {name: 'Entrepôt', kind: 'storage', w: 3, h: 3, cost: {coins: 100, wood: 120}, time: 15, hq: 2,
             desc: 'Agrandit le stock maximum de bois, de biscuits et de tissu.'},
  workshop: {name: 'Atelier des jouets', kind: 'craft', w: 3, h: 3, unique: true, cost: {coins: 150, wood: 150, cookies: 40}, time: 20, hq: 2,
             desc: 'Fabrique les jouets demandés dans les lettres des enfants.'},
  orders:   {name: 'Bureau du traîneau', kind: 'orders', w: 3, h: 3, unique: true, cost: {coins: 80, wood: 80}, time: 10, hq: 1,
             desc: 'Les enfants y déposent leurs commandes de jouets. Livre-les pour gagner pièces, XP et étoiles.'},
  stable:   {name: 'Écurie des rennes', kind: 'stable', w: 3, h: 3, unique: true, cost: {coins: 400, wood: 350, cookies: 120}, time: 40, hq: 4,
             desc: 'Les rennes s’entraînent pour la Tournée de Noël (mini-jeu).'},
  icewell:  {name: 'Puits de cristaux', kind: 'prod', res: 'ice', rate: 3, w: 3, h: 3, unique: true, cost: {coins: 2500, wood: 1500, cookies: 600}, time: 120, hq: 7,
             desc: 'Les lutins remontent des cristaux de glace du fond du puits, tout doucement mais sans s’arrêter.'},
  foundry:  {name: 'Fonderie d’or polaire', kind: 'prod', res: 'gold', rate: .5, w: 3, h: 3, unique: true, cost: {coins: 9000, wood: 5000, cookies: 2000, ice: 40}, time: 300, hq: 11,
             desc: 'Le minerai des aurores fondu en lingots d’or polaire. Rare, précieux, indispensable aux grands chantiers.'},
  mine:     {name: 'Grotte aux cristaux', kind: 'mine', w: 3, h: 3, unique: true, cost: {coins: 900, wood: 700, cookies: 250}, time: 60, hq: 5,
             desc: 'Creuse la glace étage par étage : cristaux, lingots et colis perdus t’attendent. Plus on descend, plus c’est riche.'},
  station:  {name: 'Gare du Pôle', kind: 'train', w: 3, h: 3, unique: true, cost: {coins: 4500, wood: 3000, cookies: 1200, fabric: 300}, time: 240, hq: 8,
             desc: 'Le train du Pôle repart avec des wagons à remplir. Chaque wagon chargé rapporte une récompense, le train complet un bonus.'},
  library:  {name: 'Bibliothèque des lutins', kind: 'lab', w: 3, h: 3, unique: true, cost: {coins: 3000, wood: 2000, cookies: 800, ice: 15}, time: 180, hq: 6,
             desc: 'Les lutins savants y cherchent des secrets : chaque recherche donne un bonus pour toujours.'},
  theater:  {name: 'Théâtre de marionnettes', kind: 'fun', w: 3, h: 3, unique: true, cost: {coins: 600, wood: 400, fabric: 100}, time: 60, hq: 5,
             desc: 'Des spectacles pour les lutins : le bonheur augmente toute la production.'},
  tree:     {name: 'Sapin décoré', kind: 'deco', w: 1, h: 1, cost: {coins: 40}, joy: 2, hq: 1, desc: '+2 bonheur'},
  lantern:  {name: 'Lampadaire', kind: 'deco', w: 1, h: 1, cost: {coins: 30, wood: 10}, joy: 1, hq: 1, desc: '+1 bonheur'},
  bench:    {name: 'Banc', kind: 'deco', w: 1, h: 1, cost: {coins: 50, wood: 30}, joy: 2, hq: 2, desc: '+2 bonheur'},
  snowman:  {name: 'Bonhomme de neige', kind: 'deco', w: 1, h: 1, cost: {coins: 80, cookies: 20}, joy: 3, hq: 2, desc: '+3 bonheur'},
  candy:    {name: "Sucre d'orge géant", kind: 'deco', w: 1, h: 1, cost: {coins: 120, cookies: 40}, joy: 4, hq: 3, desc: '+4 bonheur'},
  gifts:    {name: 'Pile de cadeaux', kind: 'deco', w: 1, h: 1, cost: {coins: 150, fabric: 20}, joy: 5, hq: 4, desc: '+5 bonheur'},
  reindeer: {name: 'Renne', kind: 'deco', w: 1, h: 1, cost: {coins: 300, cookies: 80}, joy: 8, hq: 5, desc: '+8 bonheur'},
  lampdd:   {name: "Lanterne de fête", kind: 'deco', w: 1, h: 1, cost: {coins: 180, wood: 40}, joy: 4, hq: 3, desc: '+4 bonheur'},
  snowman2d: {name: "Bonhomme au chapeau", kind: 'deco', w: 1, h: 1, cost: {coins: 220, cookies: 60}, joy: 5, hq: 4, desc: '+5 bonheur'},
  wreathdd: {name: "Couronne de porte", kind: 'deco', w: 1, h: 1, cost: {coins: 200, fabric: 40}, joy: 5, hq: 4, desc: '+5 bonheur'},
  chocod:   {name: "Stand de chocolat chaud", kind: 'deco', w: 1, h: 1, cost: {coins: 350, cookies: 120}, joy: 7, hq: 5, desc: '+7 bonheur'},
  gingerd:  {name: "Couple en pain d’épices", kind: 'deco', w: 1, h: 1, cost: {coins: 420, cookies: 160}, joy: 8, hq: 6, desc: '+8 bonheur'},
  xtreed:   {name: "Grand sapin illuminé", kind: 'deco', w: 1, h: 1, cost: {coins: 600, wood: 200}, joy: 10, hq: 7, desc: '+10 bonheur'},
  present3d: {name: "Cadeaux géants", kind: 'deco', w: 1, h: 1, cost: {coins: 700, fabric: 150}, joy: 11, hq: 8, desc: '+11 bonheur'},
  nutdd:    {name: "Garde casse-noisette", kind: 'deco', w: 1, h: 1, cost: {coins: 900, wood: 250}, joy: 13, hq: 9, desc: '+13 bonheur'},
  bellgd:   {name: "Cloche dorée", kind: 'deco', w: 1, h: 1, cost: {coins: 1200, ice: 4}, joy: 15, hq: 10, desc: '+15 bonheur'},
  trainsetd: {name: "Petit train du village", kind: 'deco', w: 1, h: 1, cost: {coins: 1600, wood: 400, ice: 6}, joy: 18, hq: 12, desc: '+18 bonheur'},
  gbhoused: {name: "Maison en pain d’épices", kind: 'deco', w: 1, h: 1, cost: {coins: 2200, cookies: 600, ice: 8}, joy: 22, hq: 14, desc: '+22 bonheur'},
  mistled:  {name: "Gui porte-bonheur", kind: 'deco', w: 1, h: 1, cost: {coins: 2800, gold: 2}, joy: 26, hq: 16, desc: '+26 bonheur'},
  sleddd:   {name: "Traîneau d’honneur", kind: 'deco', w: 1, h: 1, cost: {coins: 3600, wood: 800, gold: 3}, joy: 32, hq: 18, desc: '+32 bonheur'},
  path:     {name: 'Allée pavée', kind: 'path', w: 1, h: 1, cost: {coins: 5}, hq: 1, desc: 'Relie tes bâtiments.'},
};
export const CATS = [['prod', 'Production'], ['town', 'Village'], ['deco', 'Déco']];
export const catOf = b => b.kind === 'prod' ? 'prod' : b.kind === 'deco' || b.kind === 'path' ? 'deco' : 'town';
export const isUpgradable = b => !['deco', 'path'].includes(b.kind);

/* ---------- chiffres par niveau (tout ce que l'amélioration change) ---------- */
const R5 = n => n < 100 ? Math.round(n) : Math.round(n / 5) * 5;
export const rate = (type, lv) => { const v = BUILDINGS[type].rate * Math.pow(1.25, lv - 1); return v < 10 ? Math.round(v * 10) / 10 : R5(v); };        // par heure
export const buffer = (type, lv) => RARE.includes(BUILDINGS[type].res) ? Math.max(1, Math.floor(rate(type, lv) * 12)) : R5(rate(type, lv) * (lv < 3 ? .5 : lv < 6 ? 2 : lv < 9 ? 6 : 12));   // stock interne : 30 min → 2 h → 6 h → une nuit
export const workers = (type, lv) => BUILDINGS[type].kind === 'prod' ? 2 * lv : 0;
export const housing = lv => 6 + 4 * (lv - 1);                                             // lutins par chalet
export const storageAdd = lv => R5(500 * Math.pow(1.55, lv - 1));                           // stock en plus par entrepôt (chaque niveau : +55 %)
export const hqStock = lv => R5(1000 * Math.pow(1.45, lv - 1));
export const craftSlots = lv => Math.min(8, 2 + Math.floor(lv / 2));
export const craftSpeed = lv => 1 + .08 * (lv - 1);
export const orderSlots = lv => Math.min(9, 3 + Math.floor(lv / 2));
export const orderBonus = lv => 1 + .1 * (lv - 1);
export const ticketsMax = lv => 3 + Math.floor(lv / 3);
export const gameBonus = lv => 1 + .25 * (lv - 1);
export const theaterJoy = lv => 8 * lv;
export function upCost(type, lv){        // coût pour passer au niveau lv (lv = 1 : construction)
  const b = BUILDINGS[type], c = {}, m = Math.pow(1.6, Math.min(lv, 15) - 1) * Math.pow(1.28, Math.max(0, lv - 15));   // au-delà de 15 : +28 %/niveau
  for (const [k, v] of Object.entries(b.cost)) c[k] = R5(v * m * (k === 'coins' && isUpgradable(b) ? 1 + Math.pow(lv / 6, 2) : 1));   // les pièces deviennent le nerf des gros chantiers
  if (b.kind === 'hq' && lv >= 2) c.cookies = R5(70 * m / 1.6);
  if (isUpgradable(b) && lv >= 3 && !c.cookies) c.cookies = R5((b.cost.wood || 50) * .4 * m);   // les gros chantiers nourrissent les lutins
  const big = b.kind === 'hq' ? 3 : 1;
  // Règle de Clash of Clans : un chantier ne demande jamais plus que ce que le stock peut contenir.
  // Plafond : 60 % du stock de la Maison du niveau précédent avec les entrepôts disponibles à ce niveau.
  if (isUpgradable(b) && lv >= 2){ const L = Math.max(1, lv - 1), fit = R5((hqStock(L) + Math.min(4, 1 + Math.floor(L / 6)) * storageAdd(L)) * .6);
    for (const k of ['wood', 'cookies', 'fabric']) if (c[k] > fit) c[k] = fit; }
  if (isUpgradable(b) && lv >= 6) c.ice = Math.round(big * 4 * Math.pow(1.38, lv - 6));        // niv. 6+ : cristaux de glace
  if (isUpgradable(b) && lv >= 11) c.gold = Math.round(big * 2 * Math.pow(1.38, lv - 11));     // niv. 11+ : lingots d'or polaire
  return c;
}
// Durée des chantiers : secondes → minutes → heures → jours, comme l'Hôtel de ville de Clash of Clans ou la Forteresse de DoA.
// Maison du Père Noël : niv. 2 = 10 s … niv. 15 = 5 jours. Les autres bâtiments suivent le palier de la Maison, plafonnés à 3 jours.
const H = 3600, D = 86400;
export const HQ_TIME = [0, 0, 10, 120, 20 * 60, H, 2 * H, 4 * H, 8 * H, 12 * H, D, 1.5 * D, 2 * D, 3 * D, 4 * D, 5 * D, 5.5 * D, 6 * D, 6 * D, 6.5 * D, 6.5 * D, 7 * D, 7 * D, 7 * D, 7 * D, 7 * D];
export function upTime(type, lv){
  const b = BUILDINGS[type];
  if (b.kind === 'hq') return lv <= 1 ? 0 : HQ_TIME[Math.min(lv, HQ_TIME.length - 1)];
  if (!b.time) return 0;
  const t = lv <= 1 ? b.time : Math.max(b.time, HQ_TIME[Math.min(lv, HQ_TIME.length - 1)] * (b.kind === 'house' || b.kind === 'storage' ? .12 : .25));   // les petits bâtiments vont plus vite
  return Math.round(Math.min(3 * D, t));
}
export const buildXp = lv => Math.round(6 * Math.pow(lv, 1.4));
export const freeFinish = 3 * 60 * 1000;     // moins de 3 min restantes : « Terminer » est gratuit (comme DoA / Clash)
export const BUILDERS = 2;                   // équipes de lutins bâtisseurs au départ (chantiers en même temps)
// Bâtisseurs en plus, comme les cabanes d'ouvriers de Clash of Clans : ils s'achètent en étoiles d'or.
export const BUILDER_PRICE = [250, 500, 1000];
export const builders = s => BUILDERS + (s.extraBuilders || 0);

/** Ce que chaque niveau donne, sous forme de lignes affichables {label, now, next}. */
export function stats(s, o, lv = o.lv){
  const b = BUILDINGS[o.type], L = (label, f, unit = '') => ({label, now: lv ? f(lv) + unit : '—', next: f(lv + 1) + unit});
  switch (b.kind){
    case 'prod': return [L(`${ITEMS[b.res].name} par heure`, l => fmtN(rate(o.type, l))), L('Stock du bâtiment', l => fmtN(buffer(o.type, l))), L('Lutins employés', l => workers(o.type, l))];
    case 'house': return [L('Lutins logés', housing)];
    case 'storage': return [L('Stock en plus (bois, biscuits, tissu)', l => '+' + fmtN(storageAdd(l)))];
    case 'craft': return [L('Places dans la file', craftSlots), L('Vitesse des lutins', l => '×' + craftSpeed(l).toFixed(2))];
    case 'orders': return [L('Lettres en même temps', orderSlots), L('Récompenses', l => '+' + Math.round((orderBonus(l) - 1) * 100) + ' %')];
    case 'stable': return [L('Expéditions en même temps', expSlots), L('Destinations', l => EXP_DEST.filter(d => d.lv <= l).length), L('Tickets de jeu', ticketsMax)];
    case 'fun': return [L('Bonheur', l => '+' + theaterJoy(l))];
    case 'train': return [L('Wagons par voyage', trainWagons), L('Durée du voyage', l => Math.round(trainTrip(l) / 360) / 10 + ' h')];
    case 'lab': return [L('Niveau max des recherches', l => Math.min(RS_MAX, l * 2)), L('Domaines de recherche', l => RESEARCH.filter(r => r.lib <= l).length)];
    case 'mine': return [L('Pioches au maximum', minePicks), L('Une pioche toutes les', l => minePickMin(l) + ' min'), L('Trouvailles', l => '+' + Math.round((mineMult(l) - 1) * 100) + ' %')];
    case 'hq': return [L('Niveau max des bâtiments', l => l + 1), L('Stock de base', l => fmtN(hqStock(l))), L('Bâtiments débloqués', l => unlockCount(l))];
  }
  return [];
}
const fmtN = n => n >= 1e4 ? (n / 1e3).toFixed(1).replace('.', ',') + 'k' : String(n).replace('.', ',');
const unlockCount = l => Object.values(BUILDINGS).filter(b => (b.hq || 1) <= l && b.kind !== 'path').length;
export const unlocksAtHq = L => Object.values(BUILDINGS).filter(b => b.hq === L && L > 1).map(b => b.name);

/* ===================== NIVEAU DU JOUEUR ===================== */
// Courbe tirée des références (Township, Hay Day, Clash of Clans, DoA ; voir research/PROGRESSION.md) :
// rafale au début (niv. 2 en ~1 min, niv. 5 en ~10 min), niv. 10 en fin de jour 1, 20 en une semaine, 30 en ~3 semaines,
// 60 en ~5 mois. Le temps par niveau est multiplié par ~1 000 entre le niveau 2 et le niveau 60.
const XP_START = [10, 25, 45, 75, 120, 180, 260];
export const xpNeed = L => L <= XP_START.length ? XP_START[L - 1] : Math.round(2.2 * Math.pow(L, 2.5) * Math.pow(Math.max(1, L / 18), 1.1) / 50) * 50;   // au-delà de 18 : de plus en plus long
export const unlocksAt = L => Object.entries(TOYS).filter(([k, t]) => t.lvl === L && L > 1).map(([k]) => ITEMS[k].name);
// Coffres de la barre d'XP : à partir du niveau 8, les niveaux deviennent longs ; chaque tiers de barre franchi
// donne un petit coffre (objectif à court terme, comme les coffres de la barre de niveau des jeux de référence).
export const XP_CHEST_FROM = 8;
// La course compte jusqu'au niveau 100. Au-delà, c'est des années de jeu : 120 laisse une marge, pas un million.
export const LVL_MAX = 120;
const marks = s => s.lvl < XP_CHEST_FROM ? 0 : (s.lvl - XP_CHEST_FROM) * 2 + Math.min(2, Math.floor(s.xp / xpNeed(s.lvl) * 3));
export function addXp(s, n){
  const before = marks(s); s.xp += n; let up = 0;
  while (s.xp >= xpNeed(s.lvl)){ s.xp -= xpNeed(s.lvl); s.lvl++; up++; }
  const chests = marks(s) - before;
  if (chests > 0) s.xpChests = (s.xpChests || 0) + chests;
  return up;
}
export const xpChestReward = s => { const res = ['wood', 'cookies', 'fabric'][Math.floor(Math.random() * 3)], m = Math.pow(s.lvl, 1.6); return {coins: R5(15 * m), [res]: R5(4 * m)}; };

/* ===================== CARTE ===================== */
export const MAP = 44;
export const CHUNK = 11;
export const START_CHUNKS = ['1,1', '2,1', '1,2', '2,2'];
export const chunkCost = n => ({coins: R5(800 * Math.pow(1.8, n)), wood: R5(400 * Math.pow(1.8, n)), axe: 1 + n, saw: 1 + Math.floor(n / 2)});

/* ===================== ÉTAT ===================== */
const KEY = 'village-du-pole-v5';
let uid = 1;
const nid = () => 'o' + (uid++) + Math.random().toString(36).slice(2, 5);
const overlap = (s, type, x, y) => { const b = BUILDINGS[type]; return s.objs.some(o => { const ob = BUILDINGS[o.type]; return x < o.x + ob.w && x + b.w > o.x && y < o.y + ob.h && y + b.h > o.y; }); };

export function newTown(){
  const t = Date.now();
  const s = {
    v: 5, fmt: SAVE_FMT, created: t, play: 0, log: {ev: [], agg: {}}, coins: 200, wood: 120, cookies: 0, fabric: 0, stars: 20, xp: 0, lvl: 1,
    inv: {}, objs: [], chunks: [...START_CHUNKS], orders: [], tuto: 0, t,
    cnt: {}, quest: {i: 0, base: {}}, daily: {last: '', streak: 0}, games: null, decorated: 1,
  };
  const add = (type, x, y, extra = {}) => { if (!overlap(s, type, x, y)) s.objs.push({id: nid(), type, x, y, lv: 1, t: t - 20 * 60e3, ...extra}); };
  add('santa', 19, 18);
  add('sawmill', 13, 15);
  add('letters', 25, 15);
  add('orders', 15, 25);
  add('cabin', 20, 24); add('cabin', 23, 24);
  decorate(s); clearLots(s); s.spaced = 2;
  s.orders = [];
  return s;
}
export function decorate(s){
  const add = (type, x, y, extra = {}) => { if (!overlap(s, type, x, y)) s.objs.push({id: nid(), type, x, y, free: 1, ...extra}); };
  for (let x = 12; x <= 31; x++) add('path', x, 22);
  for (let y = 14; y <= 21; y++) add('path', 23, y);
  for (let y = 14; y <= 21; y++) add('path', 17, y);
  for (let y = 23; y <= 29; y++) add('path', 19, y);
  for (let x = 14; x <= 29; x++) add('path', x, 29);
  for (let y = 23; y <= 28; y++) add('path', 24, y);
  for (let x = 24; x <= 28; x++) add('path', x, 18);
  for (const [t, x, y] of [['lantern', 18, 21], ['lantern', 22, 23], ['lantern', 16, 23], ['lantern', 25, 21], ['lantern', 18, 28], ['lantern', 25, 28], ['lantern', 29, 23],
    ['bench', 21, 23], ['bench', 16, 21], ['gifts', 18, 17], ['gifts', 23, 23], ['reindeer', 18, 26], ['reindeer', 20, 28], ['snowman', 28, 20], ['snowman', 13, 23], ['candy', 22, 17], ['candy', 18, 23]]) add(t, x, y);
  let r = 11; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 34; i++){
    const edge = rnd() < .7, x = edge ? (rnd() < .5 ? 11 + Math.floor(rnd() * 2) : 31 + Math.floor(rnd() * 2)) : 11 + Math.floor(rnd() * 22), y = edge && rnd() < .5 ? 11 + Math.floor(rnd() * 22) : (rnd() < .5 ? 11 + Math.floor(rnd() * 3) : 30 + Math.floor(rnd() * 3));
    add('tree', edge && rnd() < .5 ? x : 11 + Math.floor(rnd() * 22), y, {wild: 1});
  }
}
// les terrains réservés restent dégagés (pas de sapin sauvage dessus)
export function clearLots(s){ s.objs = s.objs.filter(o => !(o.wild && LOTS.some(l => { const b = BUILDINGS[l.type]; return o.x >= l.x - 0 && o.x < l.x + b.w && o.y >= l.y && o.y < l.y + b.h; }))); }
/* ===================== FORMAT DE SAUVEGARDE (pensé pour durer) =====================
   Chaque sauvegarde porte un numéro de format « fmt ». À chaque changement de structure, on ajoute UNE conversion
   fmt N → N+1 dans MIGRATIONS (jamais modifier une conversion déjà publiée). Une vieille sauvegarde, locale ou en ligne,
   passe par toutes les conversions dans l'ordre : aucune mise à jour ne casse un village.
   Une sauvegarde plus récente que le jeu (fmt > SAVE_FMT, ex. un vieux téléphone pas encore à jour) n'est jamais écrasée. */
export const SAVE_FMT = 6;
const MIGRATIONS = {
  // 5 → 6 : date de création du village (chrono de course), temps de jeu, journal d'événements
  5: s => { s.created ||= Math.min(Date.now(), ...s.objs.map(o => o.t || Infinity).filter(Number.isFinite)) || Date.now(); s.play ||= 0; s.log ||= {ev: [], agg: {}}; },
};
export function migrate(s){
  if (!s || typeof s !== 'object') return null;
  s.fmt ||= 5;                                   // les sauvegardes d'avant le numéro de format sont toutes au format 5
  if (s.fmt > SAVE_FMT){ s.tooNew = true; return s; }
  while (s.fmt < SAVE_FMT){ MIGRATIONS[s.fmt](s); s.fmt++; }
  return s;
}
export let localTooNew = false;
export function loadTown(){
  try {
    const s = migrate(JSON.parse(localStorage.getItem(KEY)));
    if (s?.tooNew){ localTooNew = true; return null; }
    if (s && s.v === 5 && !s.tooNew){
      for (const k of [...RES, 'stars', 'xp']) s[k] = +s[k] || 0;
      clearLots(s);
      s.cnt ||= {}; s.quest ||= {i: 0, base: {}}; s.daily ||= {last: '', streak: 0}; s.inv ||= {};
      for (const o of s.objs) delete o.bounce;
      thinTrees(s);   // ancien rebond sauvegardé par erreur : il déformait les bâtiments
      spaceOut(s); fixOverlaps(s); clearUnder(s);
      return s;
    }
  } catch(e){}
  return null;
}
export function saveTown(s){ s.t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){} }
export function clearTown(){ try { localStorage.removeItem(KEY); } catch(e){} }

/* ===================== RÈGLES ===================== */
export const maxLv = s => hqLv(s) + 1;          // les autres bâtiments montent jusqu'au niveau de la Maison + 1
export const hqLv = s => s.objs.find(o => o.type === 'santa')?.lv || 1;
export const built = o => !o.build;                     // un bâtiment en construction ne sert pas encore
export const countOf = (s, type) => s.objs.filter(o => o.type === type && !o.wild).length;
export const lutins = s => s.objs.reduce((a, o) => a + (BUILDINGS[o.type].kind === 'house' && built(o) ? housing(o.lv) : 0), 0);
export const employed = s => s.objs.reduce((a, o) => a + (built(o) ? workers(o.type, o.lv || 0) : 0), 0);
export const workRatio = s => { const e = employed(s); return e ? Math.min(1, lutins(s) / e) : 1; };
export const joy = s => s.objs.reduce((a, o) => a + (BUILDINGS[o.type].kind === 'deco' && !o.wild && !o.free ? BUILDINGS[o.type].joy || 0 : BUILDINGS[o.type].kind === 'fun' && built(o) ? theaterJoy(o.lv) : 0), 0);
export const joyBonus = s => joy(s) / 100;              // +1 % de production par point de bonheur
export const prodMult = s => workRatio(s) * (1 + joyBonus(s) + lightsBonus(s) + showBonus(s));
export const cap = (s, r) => r === 'coins' ? Infinity : Math.round((hqStock(hqLv(s)) + s.objs.reduce((a, o) => a + (o.type === 'storage' && built(o) ? storageAdd(o.lv) : 0), 0)) * (1 + rsBonus(s, 'store')));
/** Ce qu'un bâtiment de production a accumulé (plafonné à son stock interne). */
export function stored(s, o, now = Date.now()){
  const b = BUILDINGS[o.type]; if (b.kind !== 'prod' || !built(o) || o.up) return 0;
  return Math.min(o.keeper ? keeperBuffer(o) : buffer(o.type, o.lv), Math.floor(rate(o.type, o.lv) * prodMult(s) * keeperMult(o) * zoneProd(s, b.res) * (now - o.t) / 3.6e6));
}
export function collect(s, o, now = Date.now()){
  const b = BUILDINGS[o.type], n = stored(s, o, now); if (!n) return 0;
  // matériaux rares (cristaux, lingots) : vont dans l'inventaire, sans plafond
  if (RARE.includes(b.res)){ s.inv[b.res] = (s.inv[b.res] || 0) + n; o.t = now; return n; }
  const room = Math.max(0, cap(s, b.res) - (s[b.res] || 0)), got = Math.min(n, room);
  if (!got) return -1;                                   // stock plein
  s[b.res] += got;
  // ce qui n'a pas pu rentrer reste dans le bâtiment
  const left = n - got; o.t = now - Math.round(left / (rate(o.type, o.lv) * prodMult(s) * keeperMult(o) * zoneProd(s, b.res)) * 3.6e6);
  return got;
}
export const maxOf = (s, type) => {
  const b = BUILDINGS[type], H = hqLv(s);
  if (b.unique || b.kind === 'hq') return 1;
  if (b.kind === 'house') return Math.min(12, 2 + Math.floor(H / 2));
  if (b.kind === 'prod') return Math.min(4, 1 + Math.floor(H / 5));
  if (b.kind === 'storage') return Math.min(4, 1 + Math.floor(H / 6));
  if (b.kind === 'path') return Infinity;
  return 99;
};
export const has = (s, req) => Object.entries(req || {}).every(([k, n]) => (RES.includes(k) || k === 'stars' ? s[k] || 0 : s.inv[k] || 0) >= n);
export const take = (s, req) => { for (const [k, n] of Object.entries(req || {})){ if (RES.includes(k) || k === 'stars') s[k] -= n; else s.inv[k] = (s.inv[k] || 0) - n; } };
export function give(s, k, n = 1){ if (RES.includes(k) || k === 'stars') s[k] = (s[k] || 0) + n; else s.inv[k] = (s.inv[k] || 0) + n; }
export const busyBuilders = (s, now = Date.now()) => s.objs.filter(o => (o.build && o.build > now) || (o.up && o.up > now)).length;
export function buildBlock(s, type){
  const b = BUILDINGS[type];
  if ((b.hq || 1) > hqLv(s) && !(s.tokens?.[type] > 0)) return `Maison du Père Noël niv. ${b.hq}`;
  if (countOf(s, type) >= maxOf(s, type)) return b.unique ? 'Déjà construit' : 'Maximum atteint : améliore la Maison du Père Noël';
  if (isUpgradable(b) && busyBuilders(s) >= builders(s)) return 'Tous les bâtisseurs sont occupés';
  if (!(s.tokens?.[type] > 0) && !has(s, upCost(type, 1))) return 'Ressources insuffisantes';
  return null;
}
/* ===================== FIN DE PARTIE : la course vers le sommet ne s'achète pas ===================== */
// Les derniers niveaux de la Maison du Père Noël demandent des « défis » actifs, qui ne s'achètent pas, avec toujours
// PLUSIEURS chemins pour les remplir :
//   - des jouets fabriqués à l'atelier : N jouets de niveau ≥ X, n'importe lesquels (les moins chers partent en premier) ;
//   - des points d'aventure, au choix : chaque espèce de poisson = 3 pts, chaque camp de trolls battu = 2 pts,
//     chaque expédition des rennes revenue = 1 pt, chaque lettre livrée = 0,2 pt. Pêche, combats, rennes ou lettres : à chacun son chemin.
export const HQ_CHALLENGE = {
  14: {toy: [12, 2], pts: 10},  15: {toy: [12, 3], pts: 14},  16: {toy: [14, 3], pts: 18},  17: {toy: [16, 3], pts: 23},
  18: {toy: [18, 3], pts: 28},  19: {toy: [21, 3], pts: 34},  20: {toy: [24, 3], pts: 40},  21: {toy: [27, 3], pts: 47},
  22: {toy: [31, 3], pts: 54},  23: {toy: [35, 3], pts: 62},  24: {toy: [40, 3], pts: 70},  25: {toy: [40, 4], pts: 80},
};
export const PTS = {fish: 3, camp: 2, exp: 1, orders: .2};
export function adventurePts(s){
  const fish = Object.keys(s.fish || {}).length, camp = s.camps?.at || 0, exp = s.cnt?.exp || 0, orders = s.cnt?.orders || 0;
  const parts = {fish: fish * PTS.fish, camp: camp * PTS.camp, exp: exp * PTS.exp, orders: Math.floor(orders * PTS.orders)};
  return {parts, total: parts.fish + parts.camp + parts.exp + parts.orders, n: {fish, camp, exp, orders}};
}
/** jouets de niveau ≥ min possédés, du moins cher au plus cher */
export function challengeToys(s, min){ return Object.keys(TOYS).filter(k => !TOYS[k].wrap && TOYS[k].lvl >= min && (s.inv[k] || 0) > 0).sort((a, b) => TOYS[a].value - TOYS[b].value); }
export function challengeToyCount(s, min){ return challengeToys(s, min).reduce((a, k) => a + (s.inv[k] || 0), 0); }
/** Le défi réel pour CE joueur : le niveau de jouet demandé ne dépasse jamais ce qu'il peut fabriquer (personne n'est coincé). */
export function challengeSpec(s, lv){
  const c = HQ_CHALLENGES_ON && HQ_CHALLENGE[lv]; if (!c) return null;
  const can = Math.max(1, ...Object.values(TOYS).filter(t => !t.wrap && t.lvl <= (s.lvl || 1)).map(t => t.lvl));
  return {lv, min: Math.min(c.toy[0], can), n: c.toy[1], pts: c.pts};
}
/** Ce qui manque pour le défi de la Maison au niveau lv : [{k: 'toy'|'pts', have, need}] (vide = prêt) */
// INTERRUPTEUR des freins de la course (défis de la Maison + plafond d'accélérations par jour).
// ÉTEINT (décision de Sora, 15 nov. 2026) : on améliore et on accélère comme avant. Le code et les tests restent, prêts à être rallumés.
// Deux interrupteurs séparés (décision de Sora) : les défis de la Maison sont ALLUMÉS, le plafond d'accélérations est ÉTEINT.
export let HQ_CHALLENGES_ON = true;
export let SPEED_CAP_ON = false;
export const setRaceBrakes = v => { SPEED_CAP_ON = !!v; HQ_CHALLENGES_ON = true; };   // tests et simulations : plafond allumé
export const RACE_ON = () => HQ_CHALLENGES_ON;
export function hqNeeds(s, lv){
  const sp = challengeSpec(s, lv); if (!sp) return [];
  const out = [], {min, n} = sp, have = challengeToyCount(s, min);
  if (have < n) out.push({k: 'toy', min, have, need: n});
  const p = adventurePts(s).total; if (p < sp.pts) out.push({k: 'pts', have: p, need: sp.pts});
  return out;
}
/** Les jouets consommés quand le chantier démarre : les moins chers d'abord */
export function challengeTake(s, lv){
  const sp = challengeSpec(s, lv); if (!sp) return; let left = sp.n;
  for (const k of challengeToys(s, sp.min)){ const q = Math.min(left, s.inv[k] || 0); s.inv[k] -= q; left -= q; if (!left) break; }
}
/* Plafond d'accélération : au plus 24 h d'attente évitées avec des étoiles par jour (heure locale). */
export const SPEED_DAY_CAP = 24 * 3600;
const dayOf = t => new Date(t).toDateString();
export function speedLeft(s, t = Date.now()){ if (!SPEED_CAP_ON) return Infinity; const d = s.spd; return d && d.d === dayOf(t) ? Math.max(0, SPEED_DAY_CAP - d.sec) : SPEED_DAY_CAP; }
export function speedUse(s, sec, t = Date.now()){ if (!s.spd || s.spd.d !== dayOf(t)) s.spd = {d: dayOf(t), sec: 0}; s.spd.sec += Math.max(0, Math.round(sec)); }

export function upBlock(s, o){
  const b = BUILDINGS[o.type];
  if (o.build || o.up) return 'Déjà en travaux';
  if (b.kind === 'hq'){ if (o.lv >= b.max) return 'Niveau maximum'; if (hqNeeds(s, o.lv + 1).length) return 'Défi de la Maison'; }
  else if (o.lv >= maxLv(s)) return `Améliore d'abord la Maison du Père Noël (niv. ${o.lv})`;
  if (busyBuilders(s) >= builders(s)) return 'Tous les bâtisseurs sont occupés';
  if (!has(s, upCost(o.type, o.lv + 1))) return 'Ressources insuffisantes';
  return null;
}

/* ===================== LETTRES DES ENFANTS (commandes) ===================== */
const KIDS = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Lucas', 'Chloé', 'Adam', 'Manon', 'Gabriel', 'Lina', 'Louis', 'Emma', 'Nathan', 'Zoé', 'Sacha', 'Alice', 'Rayan', 'Mia', 'Tom'];
const CITIES = ['Lyon', 'Lille', 'Brest', 'Nice', 'Paris', 'Nantes', 'Annecy', 'Bordeaux', 'Colmar', 'Marseille', 'Rennes', 'Dijon', 'Québec', 'Bruxelles', 'Genève', 'Toulouse'];
const HELLO = ['Cher Père Noël,', 'Coucou Père Noël !', 'Bonjour Père Noël,', 'Père Noël chéri,'];
const WISHES = ['pour jouer avec ma petite sœur.', 'parce que j’ai été très sage cette année !', 'pour le montrer à mes copains.', 'pour jouer avec Papi.', 'pour mettre sous le sapin.', 'pour ma chambre toute neuve.', 'et un câlin pour les rennes !', 'pour jouer dans la neige.'];
const ARTICLE = {train: 'un', box: 'une', sled: 'une', plush: 'un', nut: 'un', cane: 'un', sock: 'une', bell: 'une', ginger: 'un', choco: 'un', wagon: 'un', wreath: 'une', ball: 'une', lamp: 'une', minitree: 'un', snowball: 'un', gbhouse: 'une', bigsled: 'un'};
export const TOY_KEYS = Object.keys(TOYS).filter(k => !TOYS[k].wrap);
export const toysAvailable = s => TOY_KEYS.filter(k => TOYS[k].lvl <= s.lvl);
// « un train en bois et 2 boîtes de biscuits » : la lettre cite tout ce qui est demandé, avec les quantités
const plural = n => { let stop = false; return n.split(' ').map(w => { if (stop || /^(en|de|d’|d'|à|au|aux|du|des|pour)$/.test(w) || /^d[’']/.test(w)){ stop = true; return w; } return /[sx]$/.test(w) ? w : w + (/(eau|eu)$/.test(w) ? 'x' : 's'); }).join(' '); };
function wishList(items){
  const parts = Object.entries(items).map(([k, q]) => { const n = ITEMS[k].name.toLowerCase(); return q > 1 ? `${q} ${plural(n)}` : `${ARTICLE[k] || 'un'} ${n}`; });
  return parts.length > 1 ? parts.slice(0, -1).join(', ') + ' et ' + parts[parts.length - 1] : parts[0];
}
export function makeOrder(s, bureauLv = 1){
  const av = toysAvailable(s), n = av.length > 1 && Math.random() < .4 ? 2 : 1, items = {};
  for (const k of [...av].sort(() => Math.random() - .5).slice(0, n)) items[k] = 1 + Math.floor(Math.random() * Math.min(3, 1 + s.lvl / 3));
  const value = Object.entries(items || {}).reduce((a, [k, q]) => a + TOYS[k].value * q, 0), xp = Object.entries(items || {}).reduce((a, [k, q]) => a + TOYS[k].xp * q, 0);
  const m = orderBonus(bureauLv);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const used = new Set((s.orders || []).map(o => o?.kid)), kid = pick(KIDS.filter(k => !used.has(k)).length ? KIDS.filter(k => !used.has(k)) : KIDS);
  const first = Object.keys(items)[0], why = pick(WISHES);
  const o = {kid, age: 4 + Math.floor(Math.random() * 7), city: pick(CITIES), msg: `${pick(HELLO)} je voudrais ${wishList(items)} ${why}`, items, coins: Math.round(value * 1.3 * m * (1 + zoneB(s, 'letters'))), xp: Math.round(xp * 1.6 * m * (1 + s.lvl * .12))};
  const r = Math.random();
  if (r < .2) o.mat = Math.random() < .6 ? 'axe' : 'saw'; else if (r < .23) o.stars = 1;   // étoiles d'or : rares
  return o;
}

/* ===================== TÂCHES (chapitres : un bâtiment à la fois) ===================== */
// k : 'collect:<res>' (quantité récoltée), 'level:<type>' (niveau atteint), 'have:<type>' (nombre construits),
//     'make' / 'orders' / 'games' / 'expand' (compteurs), 'lvl' (niveau joueur), 'joy' (bonheur)
export const QUESTS = [
  {t: 'Récolte le bois de la scierie', k: 'collect:wood', n: 1, r: {coins: 30, xp: 5}},
  {t: 'Améliore la scierie au niveau 2', k: 'level:sawmill', n: 2, r: {coins: 40, xp: 8}},
  {t: 'Construis le Four à biscuits', k: 'have:bakery', n: 1, r: {coins: 50, wood: 40, xp: 8}},
  {t: 'Récolte 50 biscuits', k: 'collect:cookies', n: 50, r: {coins: 60, xp: 8}},
  {t: 'Améliore la Maison du Père Noël au niveau 2', k: 'level:santa', n: 2, r: {coins: 100, stars: 2, xp: 12}},
  {t: "Construis l'Atelier des jouets", k: 'have:workshop', n: 1, r: {coins: 80, xp: 10}},
  {t: 'Fabrique 2 petits trains', k: 'make:train', n: 2, r: {wood: 80, xp: 10}},
  {t: 'Livre 2 lettres au Bureau du traîneau', k: 'orders', n: 2, r: {coins: 120, stars: 1, xp: 12}},
  {t: "Construis l'Entrepôt", k: 'have:storage', n: 1, r: {coins: 100, xp: 12}},
  {t: 'Construis un 3ᵉ chalet de lutins', k: 'have:cabin', n: 3, r: {wood: 120, xp: 12}},
  {t: 'Améliore le Bureau des lettres au niveau 2', k: 'level:letters', n: 2, r: {coins: 150, xp: 15}},
  {t: 'Améliore la Maison du Père Noël au niveau 3', k: 'level:santa', n: 3, r: {coins: 200, stars: 3, xp: 20}},
  {t: 'Construis la Filature', k: 'have:mill', n: 1, r: {coins: 150, xp: 15}},
  {t: 'Fabrique 2 bonhommes en peluche', k: 'make:plush', n: 2, r: {fabric: 40, xp: 15}},
  {t: 'Livre 8 lettres', k: 'orders', n: 8, r: {coins: 300, stars: 2, xp: 25}},
  {t: 'Atteins 20 de bonheur avec des décorations', k: 'joy', n: 20, r: {coins: 200, xp: 15}},
  {t: 'Améliore la Maison du Père Noël au niveau 4', k: 'level:santa', n: 4, r: {coins: 400, stars: 3, xp: 30}},
  {t: "Construis l'Écurie des rennes", k: 'have:stable', n: 1, r: {coins: 300, xp: 25}},
  {t: 'Joue une Tournée de Noël', k: 'games', n: 1, r: {stars: 2, xp: 20}},
  {t: 'Dégage un nouveau terrain', k: 'expand', n: 1, r: {coins: 500, stars: 5, xp: 40}},
  {t: 'Améliore la Maison du Père Noël au niveau 5', k: 'level:santa', n: 5, r: {coins: 600, stars: 4, xp: 40}},
  {t: 'Construis le Théâtre de marionnettes', k: 'have:theater', n: 1, r: {coins: 500, xp: 35}},
  {t: 'Construis la Grotte aux cristaux', k: 'have:mine', n: 1, r: {coins: 600, xp: 40}},
  {t: 'Creuse 10 cases dans la grotte', k: 'dig', n: 10, r: {ice: 8, xp: 30}},
  {t: 'Envoie les rennes en expédition', k: 'exp', n: 1, r: {cookies: 300, xp: 30}},
  {t: 'Ouvre 3 colis mystère', k: 'parcel', n: 3, r: {coins: 800, stars: 2, xp: 40}},
  {t: 'Allume les illuminations du village', k: 'lights', n: 1, r: {coins: 1000, xp: 40}},
  {t: "Descends à l'étage 5 de la grotte", k: 'floor', n: 4, r: {ice: 20, xp: 50}},
  {t: "Améliore la Maison du Père Noël au niveau 6", k: 'level:santa', n: 6, r: {coins: 1500, stars: 4, xp: 80}},
  {t: "Lance 3 commandes spéciales dans les ateliers", k: 'job', n: 3, r: {coins: 600, xp: 50}},
  {t: "Emballe 5 jouets avec du papier cadeau", k: 'wrap', n: 5, r: {fabric: 200, xp: 50}},
  {t: "Fais affaire avec 2 visiteurs", k: 'visitor', n: 2, r: {coins: 800, stars: 2, xp: 60}},
  {t: "Améliore l'Écurie des rennes au niveau 4", k: 'level:stable', n: 4, r: {cookies: 600, xp: 70}},
  {t: "Nourris les rennes 2 fois", k: 'deer', n: 2, r: {coins: 700, xp: 50}},
  {t: "Envoie 5 expéditions", k: 'exp', n: 5, r: {ice: 15, xp: 70}},
  {t: "Ouvre 8 colis mystère", k: 'parcel', n: 8, r: {coins: 1200, stars: 3, xp: 80}},
  {t: "Améliore la Grotte aux cristaux au niveau 4", k: 'level:mine', n: 4, r: {coins: 1500, xp: 80}},
  {t: "Creuse 60 cases dans la grotte", k: 'dig', n: 60, r: {ice: 25, xp: 90}},
  {t: "Descends de 10 étages", k: 'floor', n: 10, r: {gold: 3, stars: 3, xp: 100}},
  {t: "Monte 2 spectacles au Théâtre", k: 'show', n: 2, r: {coins: 1500, xp: 90}},
  {t: "Atteins 80 de bonheur", k: 'joy', n: 80, r: {coins: 2000, stars: 3, xp: 100}},
  {t: "Allume les illuminations au niveau 5", k: 'lights', n: 5, r: {ice: 20, xp: 100}},
  {t: "Les lutins donnent 3 coups de main", k: 'help', n: 3, r: {cookies: 1200, xp: 80}},
  {t: "Améliore l'Entrepôt au niveau 5", k: 'level:storage', n: 5, r: {coins: 2500, xp: 110}},
  {t: "Livre 3 grandes commandes du Nord", k: 'bulk', n: 3, r: {gold: 3, xp: 120}},
  {t: "Améliore la Maison du Père Noël au niveau 8", k: 'level:santa', n: 8, r: {coins: 4000, stars: 5, xp: 150}},
  {t: "Livre 30 lettres", k: 'orders', n: 30, r: {coins: 3000, stars: 3, xp: 150}},
  {t: "Atteins le niveau 16", k: 'lvl', n: 16, r: {coins: 3000, xp: 120}},
  {t: "Fabrique 5 bonshommes en pain d'épices", k: 'make:ginger', n: 5, r: {cookies: 1500, xp: 140}},
  {t: "Améliore l'Atelier des jouets au niveau 8", k: 'level:workshop', n: 8, r: {coins: 5000, stars: 4, xp: 160}},
  {t: "Fabrique 3 wagons de cadeaux", k: 'make:wagon', n: 3, r: {fabric: 800, gold: 2, xp: 160}},
  {t: "Améliore la Maison du Père Noël au niveau 10", k: 'level:santa', n: 10, r: {coins: 8000, stars: 8, xp: 250}},
  {t: "Livre 60 lettres", k: 'orders', n: 60, r: {coins: 6000, stars: 4, xp: 220}},
  {t: "Allume les illuminations au niveau 15", k: 'lights', n: 15, r: {gold: 6, xp: 220}},
  {t: "Atteins le niveau 25", k: 'lvl', n: 25, r: {stars: 15, gold: 5, xp: 300}},
  // chapitre 15 : la Salle des ventes et le musée
  {t: 'Participe à 2 ventes à la Salle des ventes (Marché)', k: 'auction', n: 2, r: {coins: 2000, xp: 120}},
  {t: 'Remporte une enchère', k: 'auctionwin', n: 1, r: {stars: 4, xp: 150}},
  {t: 'Trouve un objet rare pour le Musée', k: 'relic', n: 1, r: {coins: 3000, xp: 150}},
  // chapitre 16 : la Bibliothèque et la Gare
  {t: 'Construis la Bibliothèque des lutins', k: 'have:library', n: 1, r: {coins: 3000, ice: 10, xp: 160}},
  {t: 'Lance 2 recherches à la Bibliothèque', k: 'research', n: 2, r: {stars: 4, xp: 160}},
  {t: 'Construis la Gare du Pôle', k: 'have:station', n: 1, r: {coins: 4000, xp: 180}},
  {t: 'Charge 4 wagons du train', k: 'train', n: 4, r: {stars: 5, parcel: 1, xp: 200}},
  // chapitre 17 : Flocon et le lac
  {t: 'Fais un câlin à Flocon (Écurie)', k: 'petpat', n: 1, r: {cookies: 600, xp: 120}},
  {t: 'Fais grandir Flocon jusqu’au niveau 5', k: 'petlv', n: 5, r: {stars: 5, xp: 200}},
  {t: 'Pêche 5 poissons au Lac Gelé', k: 'fish', n: 5, r: {coins: 3000, ice: 15, xp: 200}},
  // chapitre 18 : la menace des trolls
  {t: 'Gagne 3 combats contre les trolls (Jeux)', k: 'camp', n: 3, r: {coins: 4000, xp: 220}},
  {t: 'Bats le chef du Bois des Trolls', k: 'campat', n: 10, r: {stars: 10, gold: 3, xp: 300}},
];
const GEN = [['orders', 'Livre %n lettres', 5], ['dig', 'Creuse %n cases à la grotte', 15], ['make', 'Fabrique %n jouets', 6], ['exp', 'Envoie %n expéditions', 2], ['collect:wood', 'Récolte %n bois', 1500], ['parcel', 'Ouvre %n colis', 3], ['collect:cookies', 'Récolte %n biscuits', 1000], ['fish', 'Pêche %n poissons au Lac Gelé', 5], ['camp', 'Gagne %n combats contre les trolls', 2]];
export function questAt(s, i){
  if (i < QUESTS.length) return QUESTS[i];
  const j = i - QUESTS.length, g = GEN[j % GEN.length], n = Math.round(g[2] * (1 + Math.floor(j / GEN.length) * .5));
  return {t: g[1].replace('%n', n), k: g[0], n, r: {coins: 100 + s.lvl * 40, xp: 15 + s.lvl * 5, stars: j % 3 === 2 ? 2 : 0}};
}
// crochet appelé à chaque action comptée (missions, événement…)
let trackHook = null;
export const setTrackHook = f => { trackHook = f; };
/* ===================== JOURNAL D'ÉVÉNEMENTS (silencieux) =====================
   Jamais affiché dans le jeu. Il part en ligne avec la sauvegarde (champ « log ») et n'est lisible que par le tableau de bord
   de l'éditeur (règles Firestore). Les événements importants (achats, niveaux, chapitres, course) sont tous gardés ;
   les autres sont résumés dans « agg » et seuls les 1 500 derniers détails sont conservés. */
const KEEP = new Set(['iap', 'lvl', 'hq', 'chap', 'race']);
export function logEv(s, type, data = {}){
  s.log ||= {ev: [], agg: {}}; const L = s.log, a = L.agg;
  L.ev.push([Date.now(), type, data]); a['n_' + type] = (a['n_' + type] || 0) + 1;
  if (L.ev.length > 2500){ const keep = L.ev.filter(e => KEEP.has(e[1])), rest = L.ev.filter(e => !KEEP.has(e[1])).slice(-1500); L.ev = [...keep, ...rest].sort((x, y) => x[0] - y[0]); }
}
export const logAdd = (s, k, n) => { s.log ||= {ev: [], agg: {}}; s.log.agg[k] = (s.log.agg[k] || 0) + n; };
export function track(s, key, n = 1){
  trackHook?.(s, key, n);
  s.cnt[key] = (s.cnt[key] || 0) + n;
  const base = key.split(':')[0]; if (base !== key) s.cnt[base] = (s.cnt[base] || 0) + n;
}
function questValue(s, q, i){
  const [kind, what] = q.k.split(':');
  if (kind === 'lvl') return s.lvl;
  if (kind === 'joy') return joy(s);
  if (kind === 'lights') return lightsLv(s);
  if (kind === 'level') return Math.max(0, ...s.objs.filter(o => o.type === what && built(o)).map(o => o.lv || 0));
  if (kind === 'have') return s.objs.filter(o => o.type === what && built(o) && !o.free).length + (what === 'cabin' ? s.objs.filter(o => o.type === 'cabin' && o.free).length : 0);
  if (kind === 'expand') return s.chunks.length - START_CHUNKS.length;
  if (kind === 'petlv') return s.pet ? s.pet.lv : 0;
  if (kind === 'campat') return s.camps ? s.camps.at : 0;
  const total = s.cnt[q.k] || 0;
  return i >= 28 ? total - (s.quest.base[q.k] || 0) : total;   // à partir du chapitre 8 : seules les actions faites depuis le début de la tâche comptent
}
export function questProgress(s){
  const q = questAt(s, s.quest.i), v = questValue(s, q, s.quest.i);
  return {q, v: Math.min(q.n, v), done: v >= q.n};
}
export function questClaim(s){
  const {q, done} = questProgress(s); if (!done) return null;
  s.quest.i++; const nq = questAt(s, s.quest.i); s.quest.base = {[nq.k]: s.cnt[nq.k] || 0};
  return q.r;
}

/* ===================== CADEAU DU JOUR ===================== */
export const DAILY = [{coins: 100, wood: 80}, {cookies: 80, axe: 1}, {stars: 3}, {coins: 300, fabric: 50}, {wood: 300, saw: 1}, {stars: 5, axe: 1}, {stars: 10, coins: 800, saw: 1}];
const day = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
export const yesterday = () => { const y = new Date(); y.setDate(y.getDate() - 1); return day(y.getTime()); };
export const dailyReady = s => s.daily.last !== day();
export function dailyClaim(s){
  if (!dailyReady(s)) return null;
  s.daily.streak = s.daily.last === yesterday() ? s.daily.streak + 1 : 1;
  s.daily.last = day();
  return DAILY[(s.daily.streak - 1) % 7];
}

/* ===================== GARDIENS (comme les managers de Bid Master, sans tirage au sort) ===================== */
// Chaque bâtiment de production peut engager son gardien : il récolte tout seul dans le stock du village.
// On l'améliore ensuite en étoiles (★1 → ★5) : +10 % de production par étoile.
export const KEEPER_MAX = 5;
export const keeperMult = o => 1 + .1 * Math.max(0, (o.keeper || 0) - 1);
export const keeperCost = (o, next = (o.keeper || 0) + 1) => next === 1 ? {coins: R5(250 * Math.pow(1.4, o.lv - 1)), cookies: 60} : {stars: 2 * (next - 1), cookies: R5(80 * next)};
export const keeperHq = 2;
// Un gardien continue de produire pendant l'absence du joueur : 12 h au ★1, +3 h par étoile (★5 = 24 h)
export const keeperHours = o => 12 + 3 * Math.max(0, (o.keeper || 1) - 1);
export const keeperBuffer = o => Math.max(buffer(o.type, o.lv), R5(rate(o.type, o.lv) * keeperMult(o) * keeperHours(o)));     // la Maison du Père Noël niveau 2 débloque les gardiens
export function keeperBlock(s, o){
  if (BUILDINGS[o.type].kind !== 'prod') return 'Seuls les bâtiments de production ont un gardien';
  if (hqLv(s) < keeperHq) return `Maison du Père Noël niv. ${keeperHq}`;
  if ((o.keeper || 0) >= KEEPER_MAX) return 'Gardien au maximum';
  if (!has(s, keeperCost(o))) return 'Ressources insuffisantes';
  return null;
}

/* ===================== TERRAINS RÉSERVÉS (bâtiments à venir, visibles sur la carte) ===================== */
// Le joueur voit dès le début où iront les grands bâtiments, avec le niveau de Maison requis : envie de progresser.
export const LOTS = [
  {type: 'workshop', x: 26, y: 23},
  {type: 'storage', x: 11, y: 25},
  {type: 'bakery', x: 13, y: 19},
  {type: 'mill', x: 29, y: 12},
  {type: 'stable', x: 20, y: 12},
  {type: 'theater', x: 26, y: 27},
  {type: 'mine', x: 11, y: 11},
];
// terrain réservé : s'il est pris, on le déplace sur le terrain libre le plus proche (avec l'espace autour des bâtiments)
let lotCache = {key: '', list: []};
export function lotsShown(s){
  const key = s.objs.filter(isBld).map(o => o.type + o.x + ',' + o.y).join('|') + s.chunks.join();
  if (key === lotCache.key) return lotCache.list;
  const out = [], tmp = {objs: [...s.objs], chunks: s.chunks};
  for (const l of LOTS){ if (s.objs.some(o => o.type === l.type)) continue; const b = BUILDINGS[l.type];
    let at = null;
    for (let r = 0; r < 12 && !at; r++) for (let dx = -r; dx <= r && !at; dx++) for (let dy = -r; dy <= r && !at; dy++){
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const x = l.x + dx, y = l.y + dy; let ok = true;
      for (let i = 0; i < b.w && ok; i++) for (let j = 0; j < b.h && ok; j++){ const tx = x + i, ty = y + j; if (tx < 0 || ty < 0 || tx >= MAP || ty >= MAP || !s.chunks.includes(`${Math.floor(tx / CHUNK)},${Math.floor(ty / CHUNK)}`)) ok = false; }
      if (ok && spotFree(tmp, l.type, x, y)) at = {type: l.type, x, y}; }
    if (at){ out.push(at); tmp.objs.push({type: at.type, x: at.x, y: at.y}); } }
  lotCache = {key, list: out}; return out;
}
/* ===================== ESPACE ENTRE LES BÂTIMENTS ===================== */
// Une case libre au moins autour de chaque bâtiment (les décorations et les allées peuvent se coller).
export const isBld = o => !o.wild && !['deco', 'path'].includes(BUILDINGS[o.type].kind);
export const GAP = 1;
// deux grands bâtiments gardent 2 cases entre eux (les toits dépassent vers l'arrière), un chalet 1 case
// v95+ : 1 case partout. Les 2 cases entre grands bâtiments servaient à cacher un mauvais ordre de dessin (toits qui passaient devant) ;
// l'ordre est maintenant exact (depthOrder dans main.js), et ces cases invisibles faisaient passer le placement au rouge sur un terrain vide.
export const gapOf = (a, b) => 1;
export function spotFree(s, type, x, y, ignore){
  const b = BUILDINGS[type]; if (['deco', 'path'].includes(b.kind)) return true;
  for (const o of s.objs){ if (o === ignore || !isBld(o)) continue; const ob = BUILDINGS[o.type], g = gapOf(b, ob);
    if (x < o.x + ob.w + g && x + b.w + g > o.x && y < o.y + ob.h + g && y + b.h + g > o.y) return false; }
  return true;
}
/** Ancien village trop serré : on écarte les bâtiments depuis la Maison et on garde une case libre autour de chacun. */
/** Allées, décorations ou sapins coincés sous un bâtiment : les allées restent, les décors et sapins sont poussés à côté (jamais retirés). */
/** Deux bâtiments qui se chevauchent (ou collés sans l'espace minimum) : le second part à la place libre la plus proche. */
export function fixOverlaps(s){
  const blds = s.objs.filter(isBld), placed = []; let moved = 0;
  const okTile = (x, y) => x >= 0 && y >= 0 && x < MAP && y < MAP && s.chunks.includes(`${Math.floor(x / CHUNK)},${Math.floor(y / CHUNK)}`);
  const fitsAt = (o, x, y) => { const b = BUILDINGS[o.type];
    for (let i = 0; i < b.w; i++) for (let j = 0; j < b.h; j++) if (!okTile(x + i, y + j)) return false;
    return placed.every(p => { const pb = BUILDINGS[p.type], g = gapOf(b, pb); return !(x < p.x + pb.w + g && x + b.w + g > p.x && y < p.y + pb.h + g && y + b.h + g > p.y); }); };
  blds.sort((a, b) => (b.type === 'santa') - (a.type === 'santa'));
  for (const o of blds){
    if (!fitsAt(o, o.x, o.y)){ let best = null;
      for (let r = 1; r < 40 && !best; r++) for (let dx = -r; dx <= r && !best; dx++) for (let dy = -r; dy <= r && !best; dy++){
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; if (fitsAt(o, o.x + dx, o.y + dy)) best = [o.x + dx, o.y + dy]; }
      if (best){ o.x = best[0]; o.y = best[1]; moved++; } }
    placed.push(o);
  }
  return moved;
}
function overlaps(ax, ay, aw, ah, bx, by, bw, bh){ return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by; }
function parkLoose(s, o, blds){
  const ob = BUILDINGS[o.type], okTile = (x, y) => x >= 0 && y >= 0 && x < MAP && y < MAP && s.chunks.includes(`${Math.floor(x / CHUNK)},${Math.floor(y / CHUNK)}`);
  const taken = (x, y) => {
    for (const p of blds){ const pb = BUILDINGS[p.type]; if (overlaps(x, y, ob.w, ob.h, p.x, p.y, pb.w, pb.h)) return true; }
    for (const q of s.objs){ if (q === o) continue; const qb = BUILDINGS[q.type]; if (overlaps(x, y, ob.w, ob.h, q.x, q.y, qb.w, qb.h)) return true; }
    return false;
  };
  for (let r = 1; r <= 14; r++) for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++){
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
    const nx = o.x + dx, ny = o.y + dy; let ok = true;
    for (let i = 0; i < ob.w; i++) for (let j = 0; j < ob.h; j++) if (!okTile(nx + i, ny + j)) ok = false;
    if (ok && !taken(nx, ny)){ o.x = nx; o.y = ny; return true; }
  }
  return false;   // on laisse l'objet en place plutôt que de le perdre
}
export function clearUnder(s){
  // v100 : plus aucune suppression. Les allées restent sous le bâtiment ; décors et sapins sont poussés à côté.
  const blds = s.objs.filter(isBld);
  const under = o => !isBld(o) && BUILDINGS[o.type].kind !== 'path' && blds.some(p => { const pb = BUILDINGS[p.type], ob = BUILDINGS[o.type]; return overlaps(o.x, o.y, ob.w, ob.h, p.x, p.y, pb.w, pb.h); });
  for (const o of s.objs.filter(under)) parkLoose(s, o, blds);
}
export function spaceOut(s){
  if (s.spaced >= 2) return false; s.spaced = 2;
  const blds = s.objs.filter(isBld); if (!blds.length) return false;
  const hq = blds.find(o => o.type === 'santa'), cx = hq ? hq.x + 2 : 22, cy = hq ? hq.y + 2 : 22;
  const okTile = (x, y) => x >= 0 && y >= 0 && x < MAP && y < MAP && s.chunks.includes(`${Math.floor(x / CHUNK)},${Math.floor(y / CHUNK)}`);
  const placed = [], fitsAt = (o, x, y) => { const b = BUILDINGS[o.type];
    for (let i = 0; i < b.w; i++) for (let j = 0; j < b.h; j++) if (!okTile(x + i, y + j)) return false;
    for (const p of placed){ const pb = BUILDINGS[p.type], g = gapOf(b, pb); if (x < p.x + pb.w + g && x + b.w + g > p.x && y < p.y + pb.h + g && y + b.h + g > p.y) return false; }
    return true; };
  const d = o => Math.hypot(o.x - cx, o.y - cy);
  blds.sort((a, b) => (b.type === 'santa') - (a.type === 'santa') || d(a) - d(b));
  for (const o of blds){
    const b = BUILDINGS[o.type], tx = Math.round(cx + (o.x + b.w / 2 - cx) * 1.4 - b.w / 2), ty = Math.round(cy + (o.y + b.h / 2 - cy) * 1.4 - b.h / 2);
    let best = fitsAt(o, o.x, o.y) && o.type === 'santa' ? [o.x, o.y] : null;
    for (let r = 0; r < 30 && !best; r++) for (let dx = -r; dx <= r && !best; dx++) for (let dy = -r; dy <= r && !best; dy++){
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; if (fitsAt(o, tx + dx, ty + dy)) best = [tx + dx, ty + dy]; }
    if (best){ o.x = best[0]; o.y = best[1]; }
    placed.push(o);
  }
  // v100 : on ne fait plus disparaître ce qui est sous un bâtiment
  const under = o => !isBld(o) && BUILDINGS[o.type].kind !== 'path' && placed.some(p => { const pb = BUILDINGS[p.type], ob = BUILDINGS[o.type]; return overlaps(o.x, o.y, ob.w, ob.h, p.x, p.y, pb.w, pb.h); });
  for (const o of s.objs.filter(under)) parkLoose(s, o, placed);
  return true;
}

/* ===================== CHAPITRES (les tâches racontent l'histoire du village) ===================== */
export const CHAPTERS = [
  {from: 0, title: 'Le nouveau Père Noël', story: "Le vieux Père Noël te confie son village. Les lutins comptent sur toi pour remettre la scierie et le four en marche."},
  {from: 4, title: "L'atelier se réveille", story: "Les premières lettres arrivent ! Il faut un atelier pour fabriquer les jouets des enfants."},
  {from: 8, title: 'Un village qui grandit', story: "Plus de lutins, plus de stock : le village s'organise pour la grande nuit."},
  {from: 12, title: 'Les fils de laine', story: "Les enfants veulent des peluches. La Filature va changer la vie du village."},
  {from: 16, title: 'Les rennes du Nord', story: "Il est temps de préparer la Tournée : l'Écurie des rennes ouvre ses portes."},
  {from: 20, title: 'La fête au village', story: "Un théâtre de marionnettes, et tout le Pôle Nord vient voir ton village !"},
  {from: 22, title: 'Les trésors du Grand Nord', story: "Sous la neige dorment des cristaux et des lingots d'or polaire. Creuse la grotte, envoie les rennes au loin : les grands chantiers en auront besoin."},
  {from: 28, title: 'Le secret de Mère Noël', who: 'Mère Noël', story: "« Un bon Père Noël soigne chaque cadeau, mon chéri. » Mère Noël t'apprend l'art du papier cadeau, et des visiteurs frappent à la porte."},
  {from: 32, title: 'Les rennes du Grand Nord', who: 'Dame Rennes', story: "Rodolphe a le nez qui brille d'impatience ! Les rennes veulent voyager loin, et ils ont besoin d'être bien nourris."},
  {from: 36, title: 'Au fond de la grotte', who: 'Pic le mineur', story: "Pic le mineur a entendu un écho bizarre tout au fond de la grotte. Plus on descend, plus les cristaux brillent…"},
  {from: 39, title: 'Le grand spectacle', who: 'Monsieur Fil', story: "Monsieur Fil prépare la plus belle saison de marionnettes du Pôle. Tout le village doit briller pour l'occasion !"},
  {from: 43, title: 'La grande commande', who: 'Gros Ours', story: "Le Grand Nord tout entier passe commande. Gros Ours a besoin d'un entrepôt immense et de lutins bien organisés."},
  {from: 47, title: 'Les jouets de luxe', who: 'Maître Rouage', story: "Maître Rouage a dessiné des jouets jamais vus : pain d'épices, wagons de cadeaux… Les enfants vont adorer !"},
  {from: 51, title: 'La nuit de Noël approche', who: 'Le vieux Père Noël', story: "Le vieux Père Noël revient voir son village. « Tu es prêt pour la grande nuit, mon ami ? » Montre-lui ce dont tu es capable !"},
  {from: 55, title: 'La Salle des ventes', who: 'Baron Glaçon', story: "« Hé hé, petit Père Noël… » Le Baron Glaçon, rival des enchères, te défie à la Salle des ventes du Marché. Des trésors perdus t'y attendent, et le Musée veut les exposer !"},
  {from: 58, title: 'Le savoir des lutins', who: 'Mademoiselle Plume', story: "Mademoiselle Plume a rangé mille grimoires. Une Bibliothèque, des recherches… et un train pour livrer tout le Grand Nord !"},
  {from: 62, title: 'Flocon et le lac', who: 'Dame Rennes', story: "Un petit renne tout blanc est né à l'Écurie : il s'appelle Flocon. Prends-en soin… et profites-en pour pêcher au Lac Gelé."},
  {from: 65, title: 'La menace des trolls', who: 'Le vieux Père Noël', story: "Les trolls des neiges volent les cadeaux ! Le vieux Père Noël compte sur toi : chasse-les de leurs camps à coups de boules de neige."},
];
export const chapterOf = i => { let c = 0; for (let k = 0; k < CHAPTERS.length; k++) if (i >= CHAPTERS[k].from) c = k; return i >= QUESTS.length ? CHAPTERS.length : c; };

/* ===================== ALBUM DES JOUETS (collection, comme le musée de Bid Master) ===================== */
// Chaque jouet livré aux enfants remplit l'album. Paliers ★1/★2/★3 : une récompense, et chaque étoile de l'album
// augmente durablement ce que paient les lettres (+1 % par étoile).
export const ALBUM_STEPS = [3, 12, 40];
export const albumStars = (s, k) => ALBUM_STEPS.filter(n => (s.cnt['deliver:' + k] || 0) >= n).length;
export const albumTotal = s => TOY_KEYS.reduce((a, k) => a + albumStars(s, k), 0);
export const albumBonus = s => 1 + albumTotal(s) * .01;
export const albumReward = (k, star) => ({coins: Math.round(TOYS[k].value * [2, 5, 12][star - 1]), stars: star, xp: TOYS[k].xp * star * 2});
export function albumClaimable(s){
  s.album ||= {};
  const out = [];
  for (const k of TOY_KEYS){ const got = albumStars(s, k), claimed = s.album[k] || 0; for (let st = claimed + 1; st <= got; st++) out.push([k, st]); }
  return out;
}

/* ===================== CALENDRIER DE L'AVENT (1er au 24 décembre) ===================== */
export const ADVENT = Array.from({length: 24}, (_, i) => {
  const d = i + 1;
  if (d === 24) return {stars: 25, coins: 5000, axe: 2, saw: 2};
  if (d % 6 === 0) return {stars: 5 + d / 3, coins: 400 * d / 6};
  if (d % 3 === 0) return {stars: 3, cookies: 150 + 20 * d};
  if (d % 2 === 0) return {coins: 150 + 40 * d, wood: 100 + 20 * d};
  return {coins: 120 + 30 * d, axe: d > 10 ? 1 : 0, saw: d <= 10 ? 0 : 0, fabric: d > 5 ? 40 + 5 * d : 0};
});
export function adventState(s, t = new Date()){
  s.advent ||= {};
  const dec = t.getMonth() === 11, day = dec ? t.getDate() : 0;
  const start = new Date(t.getFullYear(), 11, 1), days = Math.ceil((start - t) / 864e5);
  return {open: dec && day <= 24, today: dec ? Math.min(day, 24) : 0, untilStart: dec ? 0 : days};
}
export const adventCan = (s, d, t) => { const a = adventState(s, t); return a.open && d <= a.today && !s.advent[d]; };

/* ===================== ZONES DU PÔLE NORD (agrandissements nommés) ===================== */
export const ZONE_NAMES = {'0,0': 'Montagne des Étoiles', '1,0': 'Forêt des Murmures', '2,0': 'Col du Blizzard', '3,0': 'Aurores Boréales',
  '0,1': 'Lac Gelé', '3,1': 'Vallée des Rennes', '0,2': 'Collines Sucrées', '3,2': 'Bois aux Lutins',
  '0,3': 'Port des Glaces', '1,3': 'Champs de Neige', '2,3': 'Grotte des Cristaux', '3,3': 'Phare du Nord'};
export const zoneName = (cx, cy) => ZONE_NAMES[`${cx},${cy}`] || 'Terre inconnue';
/* Chaque zone a son ambiance (teinte du sol, décor offert à l'ouverture), un niveau requis, un cadeau d'arrivée
   et un bonus permanent (comme les régions de Township). Bonus : res (production d'une ressource), all (toute la
   production), exp (durée des expéditions), picks (pioches de la grotte), letters (récompenses des lettres), sell (marché). */
export const ZONES = {
  '1,0': {lvl: 1, tint: '#2f7a4a', feat: 'pines', b: {k: 'res', res: 'wood', p: .1}, gift: {wood: 300, axe: 1}, txt: 'Les vieux sapins chuchotent des secrets de bûcheron.', decor: [['tree', 2, 2], ['tree', 7, 3], ['tree', 4, 7], ['tree', 8, 8], ['lantern', 5, 5]]},
  '0,1': {lvl: 1, tint: '#4aa8e8', feat: 'lake', b: {k: 'res', res: 'ice', p: .2}, gift: {ice: 15, coins: 300}, txt: 'Un grand lac gelé où les lutins patinent.', decor: [['snowman', 2, 8], ['bench', 8, 2], ['lantern', 8, 8]]},
  '2,0': {lvl: 5, tint: '#b8c8e8', feat: 'drifts', b: {k: 'res', res: 'fabric', p: .1}, gift: {fabric: 200, saw: 1}, txt: 'Le vent du col apporte la laine des chèvres des neiges.', decor: [['snowman2d', 3, 3], ['tree', 8, 7], ['tree', 2, 8]]},
  '3,1': {lvl: 5, tint: '#c99a5a', feat: 'hay', b: {k: 'exp', p: .1}, gift: {cookies: 300, coins: 400}, txt: 'Les rennes y broutent le lichen avant les longs voyages.', decor: [['reindeer', 3, 3], ['reindeer', 6, 7], ['reindeer', 8, 3]]},
  '0,2': {lvl: 8, tint: '#ff7fae', feat: 'candy', b: {k: 'res', res: 'cookies', p: .1}, gift: {cookies: 500, stars: 2}, txt: 'Des collines de sucre glace qui sentent la cannelle.', decor: [['candy', 2, 2], ['candy', 8, 3], ['gingerd', 5, 7], ['candy', 3, 8]]},
  '3,2': {lvl: 10, tint: '#7cc25a', feat: 'pines', b: {k: 'res', res: 'coins', p: .1}, gift: {coins: 1200, axe: 1}, txt: 'Le bois où les lutins cachent leurs économies.', decor: [['tree', 2, 3], ['lampdd', 5, 5], ['tree', 8, 2], ['tree', 7, 8]]},
  '1,3': {lvl: 12, tint: '#e8f0ff', feat: 'drifts', b: {k: 'letters', p: .1}, gift: {coins: 1500, stars: 2}, txt: 'Les lettres des enfants atterrissent ici, portées par le vent.', decor: [['gifts', 3, 3], ['present3d', 7, 6], ['lantern', 3, 8]]},
  '2,3': {lvl: 15, tint: '#8a7cff', feat: 'gems', b: {k: 'picks', n: 2}, gift: {ice: 40, gold: 3}, txt: 'Les parois brillent : la Grotte aux cristaux est toute proche.', decor: [['bellgd', 5, 5], ['tree', 2, 8], ['tree', 8, 2]]},
  '3,0': {lvl: 18, tint: '#3fe0a0', feat: 'aurora', b: {k: 'all', p: .03}, gift: {stars: 5, coins: 2500}, txt: 'Sous les aurores, tout le village travaille plus vite.', decor: [['xtreed', 5, 5], ['lampdd', 2, 2], ['lampdd', 8, 8]]},
  '0,3': {lvl: 22, tint: '#2f8fd0', feat: 'lake', b: {k: 'sell', p: .2}, gift: {coins: 4000, gold: 4}, txt: 'Les bateaux des marchands accostent au port gelé.', decor: [['chocod', 3, 3], ['bench', 7, 2], ['lantern', 2, 7]]},
  '3,3': {lvl: 26, tint: '#ffcf4a', feat: 'drifts', b: {k: 'all', p: .05}, gift: {stars: 8, ice: 60}, txt: 'La lumière du phare guide les rennes et réchauffe les ateliers.', decor: [['nutdd', 4, 4], ['lampdd', 7, 7], ['trainsetd', 2, 7]]},
  '0,0': {lvl: 30, tint: '#c9b8ff', feat: 'gems', b: {k: 'res', res: 'gold', p: .25}, gift: {stars: 12, gold: 10}, txt: 'Au sommet, les étoiles tombent en poussière d’or.', decor: [['mistled', 5, 5], ['xtreed', 2, 2], ['xtreed', 8, 8]]},
};
export const zoneOf = (cx, cy) => ZONES[`${cx},${cy}`];
export const zoneLock = (s, cx, cy) => { const z = zoneOf(cx, cy); return z && s.lvl < z.lvl ? z.lvl : 0; };
/** Somme des bonus d'un type sur les zones ouvertes. */
export function zoneB(s, k, res){
  let v = 0;
  for (const key of s.chunks || []){ const z = ZONES[key]; if (!z || z.b.k !== k || (res && z.b.res !== res)) continue; v += z.b.p ?? z.b.n; }
  return v;
}
export const zoneProd = (s, res) => 1 + zoneB(s, 'res', res) + zoneB(s, 'all') + rsBonus(s, RS_RES[res]) + petProd(s) + museumProd(s);
export function zoneBonusText(b){
  const pc = Math.round((b.p || 0) * 100);
  switch (b.k){
    case 'res': return `+${pc} % de ${{wood: 'bois', cookies: 'biscuits', fabric: 'tissu', coins: 'pièces', ice: 'cristaux de glace', gold: 'lingots d’or polaire'}[b.res]} produits`;
    case 'all': return `+${pc} % sur toute la production`;
    case 'exp': return `Expéditions des rennes ${pc} % plus rapides`;
    case 'picks': return `+${b.n} pioches à la Grotte aux cristaux`;
    case 'letters': return `+${pc} % de pièces pour chaque lettre`;
    case 'sell': return `+${pc} % au Marché quand tu vends`;
  }
  return '';
}
/** Ouvre une zone et pose son décor offert (gratuit, sans bonheur). Le cadeau d'arrivée est remis par l'interface. */
export function openZone(s, cx, cy){
  const z = zoneOf(cx, cy); s.chunks.push(`${cx},${cy}`); if (!z) return null;
  for (const [t, dx, dy] of z.decor){ const x = cx * CHUNK + dx, y = cy * CHUNK + dy; if (!overlap(s, t, x, y)) s.objs.push({id: nid(), type: t, x, y, free: 1}); }
  return z;
}

// XP d'une récolte : fixe selon le niveau du bâtiment (sinon l'XP suivrait la production, qui grandit de façon exponentielle)
export const collectXp = o => 1 + Math.floor((o.lv || 1) / 2);


/* ===================== ÉTOILES D'OR (monnaie rare) ===================== */
// Accélérer coûte comme les gemmes de Clash of Clans : 1 min = 1, 1 h = 20, 1 jour = 260, 1 semaine = 1 000.
// Les étoiles se gagnent au compte-gouttes (niveaux, tâches, album, coffres légendaires, calendrier) ou s'achètent.
const SPEED_PTS = [[60, 1], [3600, 20], [86400, 260], [604800, 1000]];
export function speedStars(ms){
  const sec = ms / 1000; if (ms <= freeFinish) return 0;
  let v = SPEED_PTS[SPEED_PTS.length - 1][1] * sec / SPEED_PTS[SPEED_PTS.length - 1][0];
  for (let i = 1; i < SPEED_PTS.length; i++){ const [a, x] = SPEED_PTS[i - 1], [b, y] = SPEED_PTS[i]; if (sec <= b){ v = x + (y - x) * (sec - a) / (b - a); break; } }
  return Math.max(1, Math.ceil(v));
}
// Boutique : les paquets d'étoiles (le paiement sera branché avec la version App Store)
export const SHOP = [
  {k: 'p1', stars: 80, price: '1,99 €'},
  {k: 'p2', stars: 500, price: '9,99 €', tag: 'Populaire'},
  {k: 'p3', stars: 1200, price: '19,99 €'},
  {k: 'p4', stars: 2500, price: '39,99 €'},
  {k: 'p5', stars: 6500, price: '99,99 €', tag: 'Meilleure offre'},
];
// Ce que les achats simulés ajoutent vraiment (mêmes chiffres que meta.js). Sert seulement au plafond :
// recharger le jeu ne retire pas ce qu'un test a acheté. Le nombre compté est plafonné pour qu'un journal modifié
// ne puisse pas ouvrir un plafond infini.
const IAP_GIVE = {
  starter: {stars: 500, coins: 5000, wood: 3000, cookies: 2000, ice: 30},
  p1: {stars: 80}, p2: {stars: 500}, p3: {stars: 1200}, p4: {stars: 2500}, p5: {stars: 6500},
  pk_ginger: {stars: 300, cookies: 5000}, pk_ice: {stars: 800, ice: 60}, pk_royal: {stars: 1500, gold: 10},
};
const IAP_MAX = {starter: 1, p1: 80, p2: 40, p3: 30, p4: 20, p5: 20, pk_ginger: 8, pk_ice: 8, pk_royal: 8};
// Ce que les étoiles achètent en dehors des chantiers
export const PICK_REFILL = 6;              // remplir les pioches de la grotte
export const missingStars = (s, req) => {  // acheter les ressources qui manquent (comme Clash of Clans)
  let n = 0;
  for (const [k, q] of Object.entries(req || {})){
    const lack = Math.max(0, q - (RES.includes(k) ? s[k] || 0 : s.inv[k] || 0)); if (!lack) continue;
    n += k === 'gold' ? lack * 6 : k === 'ice' ? lack * 1.5 : k === 'stars' ? Infinity : k === 'axe' || k === 'saw' ? lack * 15 : TOYS[k] ? lack * Math.max(2, Math.ceil(TOYS[k].value / 120)) : Math.pow(lack, .7) / 4;
  }
  return Math.ceil(n);
};

/* ===================== COLIS MYSTÈRE (raretés de Bid Master : commun, rare, épique, légendaire) ===================== */
export const RARITY = [
  {name: 'Commun', c: '#8fa3b8'},
  {name: 'Rare', c: '#3b8cff'},
  {name: 'Épique', c: '#a347ff'},
  {name: 'Légendaire', c: '#ff8a1c'},
];
export const rollRarity = odds => { let x = Math.random() * 100; for (let i = 0; i < odds.length; i++){ x -= odds[i]; if (x < 0) return i; } return 0; };
/** Contenu d'un colis : tiré au hasard à l'ouverture, toujours au moins une bonne surprise. */
export function parcelReward(s, r){
  const L = s.lvl, m = 1 + L * .25, res = ['wood', 'cookies', 'fabric'][Math.floor(Math.random() * 3)], rnd = (a, b) => a + Math.random() * (b - a);
  const out = {coins: R5(rnd(50, 90) * m * [1, 2.5, 6, 15][r])};
  out[res] = R5(rnd(30, 60) * m * [1, 2, 4, 9][r]);
  if (r >= 1) out.ice = Math.round(rnd(3, 6) * (1 + L * .12) * [0, .25, .6, 1.6][r]);
  if (r >= 1 && L >= 8) out.gold = Math.round(rnd(1, 2) * (1 + L * .08) * [0, 0, .4, 1.2][r]);
  if (r === 3) out.stars = 1 + Math.floor(Math.random() * 2);
  else if (r === 2 && Math.random() < .08) out.stars = 1;
  if (r >= 1 && Math.random() < .35) out[Math.random() < .6 ? 'axe' : 'saw'] = 1;
  return out;
}

/* ===================== GROTTE AUX CRISTAUX (fouille par étages) ===================== */
// Inspiré de la mine à paliers de Bid Master et de la mine de Township : des pioches qui se rechargent,
// une grille de neige à creuser, des trouvailles au hasard, un escalier pour descendre. Chaque étage est plus riche.
export const MINE_W = 5, MINE_N = 25;
export const minePicks = lv => 6 + Math.floor(lv / 2);
export const minePickMin = lv => Math.max(15, 45 - 2 * lv);
export const mineMult = lv => 1 + .08 * (lv - 1);
export function mineFloor(floor){
  const cells = [];
  for (let i = 0; i < MINE_N; i++){
    const x = Math.random();
    let k = 'rock';
    if (x < .40) k = 'ice'; else if (x < .55) k = 'coins'; else if (x < .61) k = 'res';
    else if (x < .72 && floor >= 3) k = 'gold'; else if (x < .70) k = 'parcel'; else if (x < .73) k = 'pick';
    cells.push({k, open: 0});
  }
  cells[Math.floor(Math.random() * MINE_N)] = {k: 'stairs', open: 0};
  return cells;
}
export function mineState(s, now = Date.now()){
  const o = s.objs.find(o => o.type === 'mine' && built(o)); if (!o) return null;
  s.mine ||= {floor: 1, cells: mineFloor(1), picks: minePicks(o.lv), t: now, best: 1};
  const M = s.mine, max = minePicks(o.lv) + zoneB(s, 'picks'), every = minePickMin(o.lv) * 60e3;
  if (M.picks >= max) M.t = now;
  else { const n = Math.floor((now - M.t) / every); if (n > 0){ M.picks = Math.min(max, M.picks + n); M.t = M.picks >= max ? now : M.t + n * every; } }
  return {o, M, max, next: M.picks >= max ? 0 : M.t + every};
}
/** Creuse une case : renvoie ce qu'on y trouve ({k, r} r = récompense), ou une raison de refus. */
export function mineDig(s, i, now = Date.now()){
  const st = mineState(s, now); if (!st) return {err: 'Construis la Grotte aux cristaux'};
  const {o, M} = st, c = M.cells[i]; if (!c || c.open) return {err: 'Déjà creusé'};
  if (M.picks <= 0) return {err: 'Plus de pioches'};
  M.picks--; c.open = 1;
  const f = M.floor, m = mineMult(o.lv), L = s.lvl, r = {};
  if (c.k === 'ice') r.ice = Math.max(1, Math.round((.6 + .35 * Math.sqrt(f)) * m * (.7 + Math.random() * .6)));
  if (c.k === 'coins') r.coins = R5((40 + L * 18) * (1 + Math.sqrt(f) * .3) * m * (.7 + Math.random() * .6));
  if (c.k === 'res') r[['wood', 'cookies', 'fabric'][Math.floor(Math.random() * 3)]] = R5((30 + L * 12) * (1 + Math.sqrt(f) * .3) * m);
  if (c.k === 'gold') r.gold = Math.max(1, Math.round((.4 + Math.sqrt(f) * .1) * m * (.6 + Math.random() * .8)));
  if (c.k === 'pick') { M.picks += 2; r.picks = 2; }
  if (c.k === 'parcel') { const pr = rollRarity([60, 30, 9, 1]); (s.parcels ||= []).push(pr); r.parcel = pr; }
  if (c.k === 'stairs') M.stairs = 1;
  return {k: c.k, r};
}
export function mineDown(s){
  const M = s.mine; if (!M?.stairs) return false;
  M.floor++; M.best = Math.max(M.best || 1, M.floor); M.cells = mineFloor(M.floor); M.stairs = 0; return true;
}

/* ===================== EXPÉDITIONS DES RENNES (Écurie) ===================== */
// Comme les lieux d'enchères de Bid Master : chaque destination a son coût, sa durée et ses chances de rareté.
// Les rennes reviennent avec des colis mystère qu'on ouvre ensuite.
const H_ = 3600e3;
export const EXP_DEST = [
  {k: 'forest', name: 'Forêt des Murmures', time: 1 * H_, n: 1, odds: [75, 22, 3, 0], lv: 1, food: 40},
  {k: 'pass', name: 'Col du Blizzard', time: 4 * H_, n: 1, odds: [50, 38, 11, 1], lv: 3, food: 140},
  {k: 'aurora', name: 'Aurores Boréales', time: 8 * H_, n: 2, odds: [35, 42, 20, 3], lv: 6, food: 300},
  {k: 'light', name: 'Phare du Nord', time: 12 * H_, n: 2, odds: [20, 42, 31, 7], lv: 10, food: 520},
];
export const expSlots = lv => Math.min(3, 1 + Math.floor(lv / 6));
export const expCost = (s, d) => ({cookies: R5(d.food * (1 + s.lvl * .35))});
export function expBlock(s, k, now = Date.now()){
  const st = s.objs.find(o => o.type === 'stable' && built(o)); if (!st) return "Construis l'Écurie des rennes";
  const d = EXP_DEST.find(d => d.k === k); if (d.lv > st.lv) return `Écurie niv. ${d.lv}`;
  if ((s.exps || []).length >= expSlots(st.lv)) return 'Tous les rennes sont partis';
  if (!has(s, expCost(s, d))) return 'Pas assez de biscuits pour les rennes';
  return null;
}
export function expStart(s, k, now = Date.now()){
  const why = expBlock(s, k, now); if (why) return why;
  const d = EXP_DEST.find(d => d.k === k); take(s, expCost(s, d));
  (s.exps ||= []).push({k, end: now + d.time * deerSpeed(s, now) * (1 - zoneB(s, 'exp')) * (1 - rsBonus(s, 'swift')), start: now}); return null;
}
/** Rentre les expéditions terminées : renvoie les colis rapportés (raretés). */
export function expCollect(s, now = Date.now()){
  const back = [];
  s.exps = (s.exps || []).filter(e => { if (e.end > now) return true; const d = EXP_DEST.find(d => d.k === e.k); for (let i = 0; i < d.n; i++) back.push(rollRarity(d.odds)); return false; });
  if (back.length) (s.parcels ||= []).push(...back);
  return back;
}


/* ===================== ILLUMINATIONS DU VILLAGE (puits de ressources sans fin) ===================== */
// Comme les remparts de Clash of Clans : pas de bâtisseur, pas d'attente, mais un prix qui grimpe à chaque niveau.
// Chaque niveau allume plus de guirlandes et donne +1 % de production à tout le village, pour toujours.
export const lightsLv = s => s.lights || 0;
export const lightsBonus = s => lightsLv(s) * .01;
export const lightsHq = 4;
export function lightsCost(n){
  const g = Math.pow(1.32, n);
  const c = {coins: R5(1500 * g), wood: R5(1200 * g), cookies: R5(700 * g), fabric: R5(400 * g)};
  if (n >= 4) c.ice = Math.round(6 * Math.pow(1.24, n - 4));
  if (n >= 12) c.gold = Math.round(3 * Math.pow(1.22, n - 12));
  return c;
}
export function lightsBlock(s){
  if (hqLv(s) < lightsHq) return `Maison du Père Noël niv. ${lightsHq}`;
  if (!has(s, lightsCost(lightsLv(s)))) return 'Ressources insuffisantes';
  return null;
}
export function lightsUp(s){ const why = lightsBlock(s); if (why) return why; take(s, lightsCost(lightsLv(s))); s.lights = lightsLv(s) + 1; return null; }

/* ===================== COMMANDES SPÉCIALES DES ATELIERS (choix à la Hay Day / Township) ===================== */
// Chaque bâtiment de production propose 3 travaux : court, moyen, long. On choisit selon le temps qu'on a.
// Plus c'est long, plus c'est rentable, et chaque travail a une chance de trouvaille rare.
const MIN = 60e3;
export const JOBS = {
  sawmill: [
    {k: 'kindling', name: 'Petit bois pour les poêles', time: 5 * MIN, cost: {cookies: 10}, give: {wood: .14}, bonus: [.10, 'axe']},
    {k: 'planks', name: 'Planches de sapin poli', time: 60 * MIN, cost: {cookies: 40}, give: {wood: 1.0, coins: .3}, bonus: [.20, 'saw']},
    {k: 'sleigh', name: 'Patins de traîneau', time: 8 * 60 * MIN, cost: {cookies: 160}, give: {wood: 4, coins: .8}, bonus: [.35, 'ice']},
  ],
  letters: [
    {k: 'sort', name: 'Trier le courrier du matin', time: 5 * MIN, cost: {cookies: 10}, give: {coins: .14}, bonus: [.10, 'stars']},
    {k: 'stamps', name: 'Tamponner les enveloppes', time: 60 * MIN, cost: {cookies: 40}, give: {coins: 1.0}, bonus: [.15, 'axe']},
    {k: 'answer', name: 'Répondre aux enfants', time: 8 * 60 * MIN, cost: {cookies: 160}, give: {coins: 4}, bonus: [.30, 'gold']},
  ],
  bakery: [
    {k: 'stars', name: 'Biscuits étoilés', time: 5 * MIN, cost: {wood: 15}, give: {cookies: .14}, bonus: [.10, 'stars']},
    {k: 'loaf', name: 'Pain d’épices géant', time: 60 * MIN, cost: {wood: 60}, give: {cookies: 1.0, coins: .3}, bonus: [.20, 'ice']},
    {k: 'house', name: 'Maison en pain d’épices', time: 8 * 60 * MIN, cost: {wood: 240}, give: {cookies: 4, coins: .8}, bonus: [.35, 'gold']},
  ],
  mill: [
    {k: 'yarn', name: 'Pelotes de laine', time: 5 * MIN, cost: {cookies: 10}, give: {fabric: .14}, bonus: [.10, 'saw']},
    {k: 'scarf', name: 'Écharpes rayées', time: 60 * MIN, cost: {cookies: 40}, give: {fabric: 1.0, coins: .3}, bonus: [.20, 'ice']},
    {k: 'quilt', name: 'Courtepointe du Père Noël', time: 8 * 60 * MIN, cost: {cookies: 160}, give: {fabric: 4, coins: .8}, bonus: [.35, 'gold']},
  ],
};
// Les quantités sont des « heures de production » du bâtiment : elles suivent son niveau.
export function jobPlan(s, o, j){
  const per = rate(o.type, o.lv), give = {}, cost = {};
  for (const [k, h] of Object.entries(j.give || {})) give[k] = R5(h * (k === BUILDINGS[o.type].res ? per : per * .5));
  for (const [k, n] of Object.entries(j.cost || {})) cost[k] = R5(n * (1 + (o.lv - 1) * .4));
  return {give, cost, time: j.time};
}
export function jobStart(s, o, k, now = Date.now()){
  const j = (JOBS[o.type] || []).find(j => j.k === k); if (!j) return 'Inconnu';
  if (o.job) return 'Déjà au travail';
  if (o.build || o.up) return 'Bâtiment en travaux';
  const p = jobPlan(s, o, j); if (!has(s, p.cost)) return 'Ressources insuffisantes';
  take(s, p.cost); o.job = {k, end: now + p.time, start: now}; return null;
}
/** Récupère un travail terminé : ressources + trouvaille éventuelle (tirée à la fin, annoncée). */
export function jobCollect(s, o, now = Date.now()){
  if (!o.job || o.job.end > now) return null;
  const j = JOBS[o.type].find(j => j.k === o.job.k), p = jobPlan(s, o, j), r = {...p.give};
  if (Math.random() < j.bonus[0]){ const b = j.bonus[1]; r[b] = (r[b] || 0) + (b === 'ice' ? 3 + Math.floor(o.lv / 2) : b === 'gold' ? 1 + Math.floor(o.lv / 8) : 1); }
  delete o.job; return r;
}

/* ===================== VISITEURS DU VILLAGE (Township) ===================== */
// Un personnage arrive toutes les 12 à 25 min, demande quelque chose et propose une récompense. On accepte ou on refuse.
export const VISITORS = [
  {who: 'Mère Noël', say: 'Il me faudrait de quoi préparer le goûter des lutins…'},
  {who: 'Le bonhomme de neige', say: 'Brrr ! Tu aurais quelque chose pour mon igloo ?'},
  {who: 'Rodolphe', say: 'Mon nez brille, mais mon ventre crie famine !'},
  {who: 'Un ourson polaire', say: 'Je collectionne les jolies choses du village.'},
  {who: 'Le facteur des neiges', say: 'Un enfant a écrit en urgence, peux-tu m’aider ?'},
  {who: 'La fée des glaces', say: 'Un échange ? Je paie toujours en magie.'},
];
export function visitorTick(s, now = Date.now()){
  if (s.visitor && s.visitor.until > now) return s.visitor;
  if (s.visitor && s.visitor.until <= now) s.visitor = null;
  s.visitNext ||= now + 3 * 60e3;
  if (now < s.visitNext || s.lvl < 3) return null;
  const pick = a => a[Math.floor(Math.random() * a.length)], v = pick(VISITORS), L = s.lvl;
  const toys = toysAvailable(s).filter(k => (s.inv[k] || 0) > 0);
  let want;
  if (toys.length && Math.random() < .5){ const k = pick(toys); want = {[k]: 1 + Math.floor(Math.random() * Math.min(3, s.inv[k]))}; }
  else { const k = pick(['wood', 'cookies', 'fabric'].filter(k => k !== 'fabric' || s.objs.some(o => o.type === 'mill'))); want = {[k]: R5((80 + L * 40) * (.8 + Math.random() * .6))}; }
  const value = Object.entries(want || {}).reduce((a, [k, n]) => a + (TOYS[k] ? TOYS[k].value * n : n * .9), 0);
  const give = {coins: R5(value * 1.6), xp: Math.round(6 + value / 25)};
  const r = Math.random(); if (r < .12) give.stars = 1; else if (r < .35 && L >= 5) give.ice = 2 + Math.floor(L / 4); else if (r < .5) give[Math.random() < .5 ? 'axe' : 'saw'] = 1;
  s.visitor = {...v, want, give, until: now + 20 * 60e3};
  s.visitNext = now + (12 + Math.random() * 13) * 60e3;
  return s.visitor;
}
export function visitorAnswer(s, yes){
  const v = s.visitor; if (!v) return null;
  if (yes){ if (!has(s, v.want)) return 'missing'; take(s, v.want); }
  s.visitor = null; return yes ? v.give : {};
}

/* ===================== PAPIER CADEAU ===================== */
// Une lettre emballée paie 50 % de plus (pièces et XP) et a 15 % de chances de donner une étoile d'or.
export const wrapNeed = od => Object.values(od.items || {}).reduce((a, n) => a + n, 0);
export const WRAP_BONUS = 1.5, WRAP_STAR = .15;

/* ===================== SPECTACLES DU THÉÂTRE (boosts temporaires, comme les potions de Clash of Clans) ===================== */
const HR = 3600e3;
export const SHOWS = [
  {k: 'puppets', name: 'Marionnettes du lutin farceur', pct: .15, time: 1 * HR, cost: {cookies: 200, fabric: 60}},
  {k: 'ballet', name: 'Ballet des flocons', pct: .25, time: 4 * HR, cost: {cookies: 600, fabric: 200, coins: 800}},
  {k: 'nutcracker', name: 'Le Grand Casse-Noisette', pct: .40, time: 8 * HR, cost: {cookies: 1500, fabric: 500, ice: 10}},
];
export const showCost = (sh, lv) => Object.fromEntries(Object.entries(sh.cost).map(([k, n]) => [k, k === 'ice' ? n + lv : R5(n * (1 + (lv - 1) * .35))]));
export const showPct = (sh, lv) => sh.pct + .02 * (lv - 1);
export const showBonus = (s, now = Date.now()) => s.show && s.show.end > now ? s.show.pct : 0;
export function showStart(s, k, now = Date.now()){
  const th = s.objs.find(o => o.type === 'theater' && built(o)); if (!th) return 'Construis le Théâtre';
  if (s.show && s.show.end > now) return 'Un spectacle est déjà à l’affiche';
  const sh = SHOWS.find(x => x.k === k), c = showCost(sh, th.lv); if (!has(s, c)) return 'Ressources insuffisantes';
  take(s, c); s.show = {k, pct: showPct(sh, th.lv), end: now + sh.time, start: now}; return null;
}

/* ===================== LA HOTTE DU PÈRE NOËL (tirage d'une carte sur 3, toutes les 4 h) ===================== */
export const SACK_EVERY = 4 * 3600e3;
export const sackReady = (s, now = Date.now()) => now >= (s.sackAt || 0);
export function sackCards(s){
  const L = s.lvl, m = 1 + L * .3, pick = a => a[Math.floor(Math.random() * a.length)];
  const pool = [
    {coins: R5(300 * m)}, {wood: R5(350 * m)}, {cookies: R5(250 * m)}, {coins: R5(600 * m)},
    {ice: 3 + Math.floor(L / 3)}, {axe: 1, saw: 1}, {stars: 2}, {parcel: 1},
  ];
  if (L >= 8) pool.push({gold: 1 + Math.floor(L / 10)});
  const cards = []; while (cards.length < 3) cards.push(pick(pool));
  if (Math.random() < .08) cards[Math.floor(Math.random() * 3)] = {stars: 10};   // le gros lot, rare
  return cards;
}
export const sackTake = (s, now = Date.now()) => { s.sackAt = now + SACK_EVERY; };

/* ===================== COUP DE MAIN DES LUTINS (chalets) ===================== */
// Chaque chalet peut envoyer ses lutins aider les chantiers : -15 % sur tous les chantiers en cours, toutes les 2 h.
export const HELP_EVERY = 2 * 3600e3, HELP_CUT = .15;
export const helpCost = o => ({cookies: R5(40 * Math.pow(1.35, (o.lv || 1) - 1))});
export const helpReady = (o, now = Date.now()) => now >= (o.helpAt || 0);
export function helpGive(s, o, now = Date.now()){
  if (!helpReady(o, now)) return 'Les lutins se reposent';
  const sites = s.objs.filter(x => (x.build && x.build > now) || (x.up && x.up > now));
  if (!sites.length) return 'Aucun chantier en cours';
  if (!has(s, helpCost(o))) return 'Ressources insuffisantes';
  take(s, helpCost(o));
  for (const x of sites){ const k = x.build ? 'build' : 'up'; x[k] = now + Math.round((x[k] - now) * (1 - HELP_CUT - .02 * ((o.lv || 1) - 1))); }
  o.helpAt = now + HELP_EVERY; return null;
}

/* ===================== GRANDE COMMANDE DU NORD (Entrepôt) ===================== */
// Toutes les 6 h, Gros Ours propose 3 grosses commandes ; on en remplit une. Utile pour écouler le surplus.
export const BULK_EVERY = 6 * 3600e3;
export function bulkOffers(s, o){
  const L = s.lvl, lv = o.lv || 1, f = 1 + (lv - 1) * .25, base = n => R5(n * (1 + L * .3));
  const res = ['wood', 'cookies', 'fabric'].filter(k => k !== 'fabric' || s.objs.some(x => x.type === 'mill'));
  return res.map(k => { const n = base(k === 'fabric' ? 250 : 500); return {k, want: {[k]: n}, give: {coins: R5(n * (k === 'fabric' ? 2.2 : 1.1) * f), xp: Math.round(8 + L * 2), ice: 2 + Math.floor(L / 3)}}; });
}
export const bulkReady = (o, now = Date.now()) => now >= (o.bulkAt || 0);
export function bulkDo(s, o, k, now = Date.now()){
  if (!bulkReady(o, now)) return 'Gros Ours prépare la prochaine commande';
  const of = bulkOffers(s, o).find(x => x.k === k); if (!has(s, of.want)) return 'Ressources insuffisantes';
  take(s, of.want); o.bulkAt = now + BULK_EVERY; return of.give;
}

/* ===================== SOINS DES RENNES (Écurie) ===================== */
// Nourrir les rennes : pendant 8 h, les expéditions sont 25 % plus rapides (+2 % par cœur d'affection, 10 cœurs max).
export const DEER_EVERY = 8 * 3600e3;
export const deerHearts = s => Math.min(10, s.deer?.hearts || 0);
export const deerFedNow = (s, now = Date.now()) => (s.deer?.until || 0) > now;
export const deerSpeed = (s, now = Date.now()) => deerFedNow(s, now) ? 1 - .25 - .02 * deerHearts(s) : 1;
export const deerCost = s => ({cookies: R5(80 * (1 + s.lvl * .25))});
export function deerFeed(s, now = Date.now()){
  if (deerFedNow(s, now)) return 'Les rennes n’ont plus faim';
  if (!has(s, deerCost(s))) return 'Ressources insuffisantes';
  take(s, deerCost(s)); s.deer ||= {hearts: 0}; s.deer.until = now + DEER_EVERY; s.deer.hearts = Math.min(10, (s.deer.hearts || 0) + 1);
  return null;
}

/* ===================== RAPPELS (notifications) ===================== */
/** Ce qui deviendra prêt plus tard : chantiers, rennes, ateliers pleins, pioches, jouets. Trié par heure. */
export function upcoming(s, now = Date.now()){
  const L = [], add = (at, txt) => { if (at > now) L.push({at, txt}); };
  for (const o of s.objs){
    const b = BUILDINGS[o.type]; if (o.wild || o.free && b.kind === 'deco') continue;
    if (o.build) add(o.build, `${b.name} : construction terminée !`);
    else if (o.up) add(o.up, `${b.name} : amélioration terminée !`);
    else if (b.kind === 'prod'){ const cap = o.keeper ? keeperBuffer(o) : buffer(o.type, o.lv), r = rate(o.type, o.lv) * prodMult(s) * keeperMult(o) * zoneProd(s, b.res); if (r > 0) add(o.t + cap / r * 3.6e6, `${b.name} : stock plein, viens récolter !`); }
    for (const j of o.q || []) add(j.end, `Des jouets sont prêts à l'Atelier`);
  }
  for (const e of s.exps || []) add(e.end, 'Les rennes rentrent avec des colis mystère !');
  if (s.pet && s.pet.pat && s.pet.pat + PET_PAT > now) add(s.pet.pat + PET_PAT, 'Flocon veut un câlin !');
  if (s.train && s.train.back > now) add(s.train.back, 'Le train est de retour à la Gare !');
  const st = s.objs.find(o => o.type === 'mine' && built(o));
  if (st && s.mine){ const max = minePicks(st.lv) + zoneB(s, 'picks'), every = minePickMin(st.lv) * 60e3; if (s.mine.picks < max) add(s.mine.t + (max - s.mine.picks) * every, 'Les pioches de la Grotte sont pleines'); }
  return L.sort((a, b) => a.at - b.at);
}

/* ===================== BIBLIOTHÈQUE DES LUTINS (recherche, comme le Science Center de DoA ou le Laboratoire de Clash) ===================== */
// Une recherche à la fois. Chaque niveau donne un bonus permanent. Le niveau de la Bibliothèque plafonne le niveau des recherches
// et débloque de nouvelles branches. Les niveaux coûtent de plus en plus (pièces, puis cristaux, puis lingots) et prennent de plus en plus de temps.
export const RESEARCH = [
  {k: 'saw',   name: 'Scies affûtées',        icon: 'wood',    p: .05, lib: 1, txt: p => `+${p}\u00a0% de bois produit`},
  {k: 'oven',  name: 'Recettes de grand-mère', icon: 'cookies', p: .05, lib: 1, txt: p => `+${p}\u00a0% de biscuits produits`},
  {k: 'post',  name: 'Tri du courrier',        icon: 'coins',   p: .05, lib: 1, txt: p => `+${p}\u00a0% de pièces produites`},
  {k: 'loom',  name: 'Métiers à tisser',       icon: 'fabric',  p: .05, lib: 2, txt: p => `+${p}\u00a0% de tissu produit`},
  {k: 'store', name: 'Rangement malin',        icon: 'storage', p: .04, lib: 2, txt: p => `+${p}\u00a0% de place dans le stock`},
  {k: 'craft', name: 'Doigts de fée',          icon: 'workshop', p: .04, lib: 3, txt: p => `Jouets fabriqués ${p}\u00a0% plus vite`},
  {k: 'swift', name: 'Rennes véloces',         icon: 'stable',  p: .04, lib: 3, txt: p => `Expéditions ${p}\u00a0% plus rapides`},
  {k: 'frost', name: 'Givre éternel',          icon: 'ice',     p: .06, lib: 4, txt: p => `+${p}\u00a0% de cristaux produits`},
  {k: 'plan',  name: 'Plans d’architecte',     icon: 'build',   p: .03, lib: 5, txt: p => `Chantiers ${p}\u00a0% plus courts`},
  {k: 'forge', name: 'Forge des aurores',      icon: 'gold',    p: .06, lib: 7, txt: p => `+${p}\u00a0% de lingots produits`},
];
export const RS_RES = {wood: 'saw', cookies: 'oven', coins: 'post', fabric: 'loom', ice: 'frost', gold: 'forge'};
export const RS_MAX = 20;
export const rsLv = (s, k) => (s.rs && s.rs[k]) || 0;
export const rsBonus = (s, k) => { if (!k) return 0; const r = RESEARCH.find(x => x.k === k); return r ? Math.min(.75, rsLv(s, k) * r.p) : 0; };
export const libLv = s => { const o = s.objs.find(o => o.type === 'library' && built(o)); return o ? o.lv : 0; };
export const rsCap = s => Math.min(RS_MAX, libLv(s) * 2);
export function rsCost(s, k, lv){                      // lv = niveau visé
  const i = RESEARCH.findIndex(x => x.k === k), base = 400 * (1 + i * .25) * Math.pow(1.55, lv - 1), c = {coins: R5(base)};
  if (lv >= 3) c.ice = Math.round(4 * Math.pow(1.4, lv - 3) * (1 + i * .1));
  if (lv >= 7) c.gold = Math.round(1 + Math.pow(1.35, lv - 7));
  return c;
}
export const rsTime = (k, lv) => Math.round(Math.min(5 * 86400, 600 * Math.pow(1.85, lv - 1)));     // 10 min, 18 min, 34 min… jusqu'à 5 jours
export function rsBlock(s, k, now = Date.now()){
  const r = RESEARCH.find(x => x.k === k), L = libLv(s); if (!L) return 'Construis la Bibliothèque des lutins';
  if (r.lib > L) return `Bibliothèque niv. ${r.lib}`;
  if (s.rsRun && s.rsRun.end > now) return 'Une recherche est déjà en cours';
  const n = rsLv(s, k) + 1; if (n > RS_MAX) return 'Niveau maximum';
  if (n > rsCap(s)) return `Bibliothèque niv. ${Math.ceil(n / 2)} requise`;
  if (!has(s, rsCost(s, k, n))) return 'Il manque des ressources';
  return null;
}
export function rsStart(s, k, now = Date.now()){
  const why = rsBlock(s, k, now); if (why) return why;
  const n = rsLv(s, k) + 1; take(s, rsCost(s, k, n)); s.rsRun = {k, lv: n, start: now, end: now + rsTime(k, n) * 1000}; return null;
}
/** Termine la recherche si son temps est écoulé (renvoie la recherche finie). */
export function rsTick(s, now = Date.now()){
  const R = s.rsRun; if (!R || R.end > now) return null;
  s.rs ||= {}; s.rs[R.k] = R.lv; s.rsRun = null; return R;
}

/* ===================== GARE DU PÔLE (le train de Township, le bateau de Hay Day) ===================== */
// Le train arrive avec des wagons vides. Chaque wagon demande une marchandise et donne sa récompense quand on le charge.
// On fait partir le train quand on veut ; s'il part plein, bonus. Il revient quelques heures plus tard avec de nouveaux wagons.
export const trainWagons = lv => Math.min(6, 3 + Math.floor(lv / 3));
export const trainTrip = lv => Math.max(5400, 4 * 3600 - (lv - 1) * 600);     // secondes : 4 h au niv. 1, au moins 1 h 30
const pickOne = a => a[Math.floor(Math.random() * a.length)];
export function trainWagon(s){
  const L = s.lvl, toys = toysAvailable(s), r = Math.random(), want = {};
  if (r < .45) want[pickOne(['wood', 'cookies', 'fabric'])] = R5(120 * (1 + L * .45) * (.7 + Math.random() * .6));
  else if (r < .8 && toys.length) want[pickOne(toys)] = 2 + Math.floor(Math.random() * Math.min(5, 1 + L / 6));
  else if (L >= 7) want.ice = 3 + Math.floor(L / 4 + Math.random() * 4);
  else want.wood = R5(150 * (1 + L * .45));
  const val = Object.entries(want || {}).reduce((a, [k, n]) => a + (TOYS[k] ? TOYS[k].value * n * 1.2 : k === 'ice' ? n * 60 : n * 1.2), 0);
  const rw = {coins: R5(val * 1.25), xp: Math.round(8 + L * 1.5)}, b = Math.random();
  if (b < .2) rw.ice = 2 + Math.floor(L / 5); else if (b < .3 && L >= 11) rw.gold = 1; else if (b < .42) rw[Math.random() < .5 ? 'axe' : 'saw'] = 1; else if (b < .55) rw.parcel = 1;
  return {want, rw, done: false};
}
export function trainState(s, now = Date.now()){
  const o = s.objs.find(o => o.type === 'station' && built(o)); if (!o) return null;
  s.train ||= {wag: [], back: 0};
  const tr = s.train;
  if (!tr.wag.length && tr.back <= now){ tr.wag = Array.from({length: trainWagons(o.lv)}, () => trainWagon(s)); tr.back = 0; }
  return {o, tr, away: tr.back > now};
}
export const trainBonus = s => ({stars: s.lvl >= 15 ? 2 : 1, parcel: 1, coins: R5(300 * (1 + s.lvl * .3))});
export function trainLoad(s, i){
  const st = trainState(s); if (!st || st.away) return 'Le train est parti';
  const w = st.tr.wag[i]; if (!w || w.done) return 'Wagon déjà chargé';
  if (!has(s, w.want)) return 'Il manque des marchandises';
  take(s, w.want); w.done = true; return null;
}
/** Fait partir le train. Renvoie le bonus si tous les wagons étaient chargés. */
export function trainSend(s, now = Date.now()){
  const st = trainState(s, now); if (!st || st.away) return null;
  const full = st.tr.wag.every(w => w.done); st.tr.wag = []; st.tr.back = now + trainTrip(st.o.lv) * 1000; st.tr.start = now;
  return full ? trainBonus(s) : {};
}

/* ===================== CAMPAGNE CONTRE LES TROLLS (campagne solo de Clash, camps de DoA) ===================== */
// Des camps à attaquer les uns après les autres, de plus en plus coriaces ; un chef tous les 10 camps.
// Chaque attaque coûte des biscuits (le goûter des lutins). Jusqu'à 3 étoiles par camp selon les cœurs restants.
export const CAMP_LVL = 5;
export const CHAPTERS_CAMP = ['Bois des Trolls', 'Col du Grognon', 'Marais gelés', 'Grottes bleues', 'Pics du Krampus', 'Plaine des Glaces', 'Forteresse du Blizzard', 'Royaume des Ombres'];
export function camp(i){
  const ch = Math.floor(i / 10), boss = i % 10 === 9;
  return {i, ch, boss, name: `${CHAPTERS_CAMP[ch % CHAPTERS_CAMP.length]}${ch >= CHAPTERS_CAMP.length ? ' ' + (Math.floor(ch / CHAPTERS_CAMP.length) + 1) : ''} · ${boss ? 'le chef' : 'camp ' + (i % 10 + 1)}`,
    n: Math.min(18, 6 + Math.floor(i * .45)), hp: 1 + Math.floor(i / 10), atk: Math.max(1.5, 3.4 - i * .035), every: Math.max(.45, 1 - i * .015), time: 45 + (boss ? 15 : 0), bossHp: 8 + Math.floor(i * .8)};
}
export const campCost = i => ({cookies: R5(60 * (1 + i * .45))});
export function campLoot(s, i, stars, first){
  const c = camp(i), m = first ? 1 : .3, r = {coins: R5(250 * (1 + i * .55) * (c.boss ? 2.5 : 1) * m), xp: Math.round((12 + i * 3) * m)};
  if (i >= 4) r.ice = Math.max(1, Math.round((2 + i * .3) * (c.boss ? 3 : 1) * m));
  if (c.boss && first){ r.stars = 3; r.parcel = 1; if (c.ch >= 1) r.gold = 1 + c.ch; }
  else if (first && stars === 3) r.stars = 1;
  return r;
}
export const campState = s => (s.camps ||= {at: 0, st: {}});

/* ===================== FLOCON, LE RENNE MAGIQUE (le dragon à élever de DoA) ===================== */
// Un compagnon qui grandit sans fin : on le nourrit (biscuits, cristaux, et son jouet préféré du jour, qui compte triple),
// on le caresse toutes les 4 h. Chaque niveau donne +1 % de production (jusqu'à +30 %) ; aux niveaux 5 et 12 il donne
// un cœur de plus dans la Campagne des Trolls.
export const PET_STAGES = [[1, 'Faon'], [5, 'Jeune renne'], [10, 'Renne des neiges'], [15, 'Renne étoilé'], [20, 'Renne des aurores'], [30, 'Renne légendaire']];
export const petNeed = lv => Math.round((100 + 40 * Math.pow(lv - 1, 1.5)) / 5) * 5;   // courbe douce : 100 au niv. 1, ~3 400 au niv. 20, ~11 800 au niv. 45
export const petStage = lv => PET_STAGES.filter(([l]) => lv >= l).length - 1;
export const petProd = s => s.pet ? Math.min(.3, (s.pet.lv - 1) * .01) : 0;
export const petHearts = s => s.pet ? (s.pet.lv >= 5 ? 1 : 0) + (s.pet.lv >= 12 ? 1 : 0) : 0;
export const PET_PAT = 4 * 3600e3;
export function petState(s, t = Date.now()){
  if (!s.objs.some(o => o.type === 'stable' && built(o))) return null;
  s.pet ||= {lv: 1, xp: 0, pat: 0};
  const day = new Date(t).toDateString();
  if (s.pet.favDay !== day){ const av = toysAvailable(s); s.pet.favDay = day; s.pet.fav = av[Math.floor(Math.random() * av.length)] || 'train'; }
  return s.pet;
}
export function petFoods(s){
  const p = petState(s), L = p.lv;
  return [
    {k: 'cookies', cost: {cookies: R5(150 * (1 + L * .3))}, xp: Math.round(petNeed(L) * .12)},
    {k: 'ice', cost: {ice: 4 + L}, xp: Math.round(petNeed(L) * .3)},
    {k: 'fav', cost: {[p.fav]: 1}, xp: Math.round(petNeed(L) * .5)},
  ];
}
/** Donne de l'expérience ; renvoie le nombre de niveaux gagnés. */
export function petGain(s, xp){
  const p = s.pet; p.xp += xp; let up = 0;
  while (p.xp >= petNeed(p.lv)){ p.xp -= petNeed(p.lv); p.lv++; up++; }
  return up;
}
export function petFeed(s, k){
  const f = petFoods(s).find(f => f.k === k); if (!f) return {why: 'Inconnu'};
  if (!has(s, f.cost)) return {why: 'Ressources insuffisantes', cost: f.cost};
  take(s, f.cost); return {xp: f.xp, up: petGain(s, f.xp)};
}
export const petCanPat = (s, t = Date.now()) => !!s.pet && t - (s.pet.pat || 0) >= PET_PAT;
export function petPat(s, t = Date.now()){
  if (!petCanPat(s, t)) return null;
  s.pet.pat = t; const L = s.pet.lv, r = Math.random(), gift = r < .5 ? {coins: R5(100 * (1 + L * .4))} : r < .8 ? {ice: 2 + Math.floor(L / 3)} : r < .95 ? {[Math.random() < .5 ? 'axe' : 'saw']: 1} : {stars: 1};
  const xp = Math.round(petNeed(L) * .08); return {gift, xp, up: petGain(s, xp)};
}

/* ===================== PÊCHE SUR GLACE (la pêche de Hay Day) ===================== */
// Au Lac Gelé et au Port des Glaces : on lance la ligne (un appât en biscuits), on attend que ça morde et on ferre à temps.
// Les poissons rares mordent moins longtemps. Chaque espèce nouvelle entre dans le carnet de pêche et rapporte des étoiles.
export const FISH = [
  {k: 'cod', name: 'Morue des glaces', r: 0, c: '#8fa3b8', v: 30},  {k: 'herring', name: 'Hareng argenté', r: 0, c: '#b8c8d8', v: 25},
  {k: 'perch', name: 'Perche du Nord', r: 0, c: '#9ab86a', v: 35},  {k: 'salmon', name: 'Saumon rose', r: 1, c: '#f08a8a', v: 70},
  {k: 'trout', name: 'Truite arc-en-ciel', r: 1, c: '#6fc0a0', v: 80}, {k: 'char', name: 'Omble chevalier', r: 1, c: '#e8783a', v: 90},
  {k: 'flake', name: 'Poisson-flocon', r: 2, c: '#cfe8ff', v: 180}, {k: 'halibut', name: 'Flétan géant', r: 2, c: '#a08a6a', v: 220},
  {k: 'lantern', name: 'Poisson-lanterne', r: 2, c: '#4a5ae0', v: 240}, {k: 'aurora', name: 'Poisson des aurores', r: 3, c: '#3fe0a0', v: 600},
  {k: 'gold', name: 'Carpe dorée', r: 3, c: '#ffc83a', v: 700}, {k: 'narwhal', name: 'Petit narval', r: 3, c: '#e8f0ff', v: 900},
];
export const FISH_ODDS = [62, 27, 9, 2];
export const FISH_WIN = [1.2, .9, .65, .45];          // secondes pour ferrer selon la rareté
export const canFish = s => (s.chunks || []).some(k => ZONES[k]?.feat === 'lake');
// Appât : environ 1,5 à 2 minutes de production de biscuits d'un joueur moyen à son niveau (simulation tools/simulate.mjs),
// pour que compléter le carnet (~300 lancers) reste faisable sans rien acheter.
export const baitCost = s => ({cookies: R5(15 + 5 * (s.lvl || 1))});
/* Chances honnêtes et affichées. Les achats ajoutent PEU et sont plafonnés (jamais plus du double de la chance de base),
   ils durent un nombre de lancers ou un temps limité. La vraie sécurité, ce sont les garanties : au bout d'une série sans
   rare (ou sans épique, ou sans légendaire), le poisson suivant est assuré de cette rareté ou mieux. */
export const FISH_CAP = [null, 32, 14, 4];                 // plafonds affichés : rare 32 %, épique 14 %, légendaire 4 %
export const FISH_PITY = [0, 6, 25, 80];                    // garanties : rare+ après 6 prises sans rare, épique+ après 25, légendaire après 80
export const ROD_MAX = 5, ROD_COST = [0, 150, 300, 600, 1000, 1600];   // canne niveau 1 → 5 (étoiles, permanent)
export const ROD_BONUS = [0, .5, .15];                       // par niveau de canne : +0,5 pt d'épique, +0,15 pt de légendaire (et zone verte plus large)
export const FISH_SHOP = {
  bait: {name: 'Appâts dorés', stars: 45, casts: 10, b: [2, 2, 1], desc: '10 lancers : +2 pts rare, +2 pts épique, +1 pt légendaire'},
  charm: {name: 'Porte-bonheur', stars: 60, min: 30, b: [2, 1.5, .5], desc: '30 min : +2 pts rare, +1,5 pt épique, +0,5 pt légendaire'},
  net: {name: 'Filet', stars: 20, n: 1, desc: 'La prochaine prise ne peut pas s’échapper ni casser la ligne'},
};
export function fishState(s){
  const x = s.fishx ||= {};
  for (const k of ['rod', 'bait', 'charm', 'net', 'casts']) x[k] = Math.max(0, +x[k] || 0);
  x.since = Array.from({length: 4}, (_, i) => Math.max(0, +(x.since?.[i]) || 0));
  return x;
}
/** Chances actuelles [commun, rare, épique, légendaire] en %, bonus compris, plafonnés. */
export function fishOdds(s, t = Date.now()){
  const x = fishState(s), o = [...FISH_ODDS], add = [0, 0, 0];
  add[1] += ROD_BONUS[1] * x.rod; add[2] += ROD_BONUS[2] * x.rod;
  if (x.bait > 0) FISH_SHOP.bait.b.forEach((v, i) => add[i] += v);
  if (x.charm > t) FISH_SHOP.charm.b.forEach((v, i) => add[i] += v);
  for (let r = 1; r <= 3; r++) o[r] = Math.min(FISH_CAP[r], o[r] + add[r - 1]);
  o[0] = Math.max(0, 100 - o[1] - o[2] - o[3]);
  return o.map(v => Math.round(v * 100) / 100);
}
/** Garantie en cours : rareté minimum du prochain poisson (0 = aucune) et lancers restants avant chaque garantie. */
export function fishPity(s){ const x = fishState(s); let min = 0; for (let r = 1; r <= 3; r++) if (x.since[r] >= FISH_PITY[r] - 1) min = r; return {min, left: [0, 1, 2, 3].map(r => r ? Math.max(0, FISH_PITY[r] - 1 - x.since[r]) : 0)}; }
export function fishRoll(s){
  const x = fishState(s), {min} = fishPity(s), odds = fishOdds(s);
  let r = rollRarity(odds); if (r < min) r = min;
  if (x.bait > 0) x.bait--;
  x.casts++;
  const pool = FISH.filter(f => f.r === r), f = pool[Math.floor(Math.random() * pool.length)];
  return {...f, size: Math.round((20 + r * 25 + Math.random() * (30 + r * 30)))};       // centimètres
}
/** Ramène le poisson : récompense, nouvelle espèce, record de taille. */
export function fishCatch(s, f){
  s.fish ||= {}; const prev = s.fish[f.k], first = !prev, rec = !prev || f.size > prev.best;
  { const x = fishState(s); for (let k = 1; k <= 3; k++) x.since[k] = f.r >= k ? 0 : x.since[k] + 1; }   // les garanties comptent les prises réelles
  s.fish[f.k] = {n: (prev?.n || 0) + 1, best: Math.max(prev?.best || 0, f.size)};
  const m = 1 + s.lvl * .25, rw = {coins: R5(f.v * m * (f.size / 50)), xp: 3 + f.r * 4};
  if (f.r >= 2) rw.ice = 1 + f.r; if (f.r === 3) rw.gold = 1;
  if (first) rw.stars = f.r + 1;
  return {rw, first, rec};
}

/* ===================== MUSÉE DES TROUVAILLES (le musée de Bid Master) ===================== */
// Des objets rares se cachent dans les lots des enchères, les colis mystère, les chefs trolls et les poissons légendaires.
// Le musée les expose ; chaque collection complète donne une récompense et +2 % de production pour toujours. Les doubles se revendent.
export const RELIC_SETS = [
  {k: 'old', name: 'Jouets d’autrefois', items: [['yoyo', 'Yo-yo en bois', '🪀', 0], ['bear', 'Ours du grenier', '🧸', 0], ['matr', 'Poupée gigogne', '🪆', 1], ['caro', 'Petit manège', '🎠', 2], ['loco', 'Locomotive à clé', '🚂', 3]]},
  {k: 'north', name: 'Souvenirs du Grand Nord', items: [['comp', 'Boussole d’explorateur', '🧭', 0], ['map', 'Carte des glaces', '🗺️', 0], ['tele', 'Longue-vue', '🔭', 1], ['boat', 'Bateau en bouteille', '⛵', 2], ['peak', 'Montagne de verre', '🏔️', 3]]},
  {k: 'aurora', name: 'Trésors des aurores', items: [['moon', 'Croissant d’argent', '🌙', 0], ['crys', 'Cristal chantant', '💎', 1], ['orb', 'Orbe des neiges', '🔮', 1], ['star', 'Étoile filante', '🌠', 2], ['sky', 'Fiole d’aurore', '🌌', 3]]},
  {k: 'santa', name: 'Reliques du Père Noël', items: [['bell', 'Clochette du traîneau', '🔔', 0], ['candle', 'Bougie éternelle', '🕯️', 1], ['scroll', 'Première liste', '📜', 1], ['sled', 'Luge du petit Nicolas', '🛷', 2], ['hat', 'Bonnet du premier Noël', '🎅', 3]]},
];
export const RELICS = RELIC_SETS.flatMap(st => st.items.map(([k, name, ico, r]) => ({k, name, ico, r, set: st.k})));
/** Tire une trouvaille (les rares sortent plus souvent des grandes occasions). */
export function relicDrop(s, rar = 0){
  const r = rollRarity(rar >= 3 ? [20, 35, 30, 15] : rar === 2 ? [40, 35, 18, 7] : rar === 1 ? [60, 28, 10, 2] : [75, 20, 4, 1]);
  const pool = RELICS.filter(x => x.r === r), it = pool[Math.floor(Math.random() * pool.length)];
  s.relics ||= {}; s.relics[it.k] = (s.relics[it.k] || 0) + 1; return it;
}
export const relicSetDone = (s, st) => st.items.every(([k]) => (s.relics || {})[k] > 0);
export const museumProd = s => RELIC_SETS.filter(st => relicSetDone(s, st)).length * .02;
export const relicSetReward = st => ({stars: 8, coins: 5000, xp: 150});
export const relicSell = it => ({coins: [200, 600, 1800, 5000][it.r]});

/* ===================== PLAFONDS (économie réelle + achats de test) ===================== */
// Large : un joueur qui économise, ou qui achète les packs de test, reste en dessous.
// Étroit face à une sauvegarde modifiée à la main (milliards de pièces). Appliqué au chargement ET à l'import.
function boughtGrants(s){
  const g = {stars: 0, coins: 0, wood: 0, cookies: 0, fabric: 0, ice: 0, gold: 0}, n = {};
  for (const e of s.log?.ev || []) if (e[1] === 'iap' && e[2]?.k && IAP_GIVE[e[2].k]) n[e[2].k] = (n[e[2].k] || 0) + 1;
  for (const [k, c] of Object.entries(s.iap || {})) if (IAP_GIVE[k]) n[k] = Math.max(n[k] || 0, Math.round(+c) || 0);
  for (const [k, c] of Object.entries(n)){ const m = Math.min(IAP_MAX[k] || 1, Math.max(0, c)), give = IAP_GIVE[k];
    for (const [r, q] of Object.entries(give)) g[r] += q * m; }
  return g;
}
export function economyCap(s){
  const L = Math.min(LVL_MAX, Math.max(1, Math.round(+s.lvl) || 1));
  const hq = Math.min(BUILDINGS.santa.max, Math.max(1, hqLv(s) || 1));
  const stores = Math.min(4, 1 + Math.floor(hq / 6));
  const stock = hqStock(hq) + stores * storageAdd(Math.min(26, hq + 1));
  const b = boughtGrants(s);
  return {
    coins: Math.round(200000 + 40000 * L * L + stock * 4 + b.coins * 3),
    wood: Math.round(stock * 6 + 20000 + b.wood * 3),
    cookies: Math.round(stock * 6 + 20000 + b.cookies * 3),
    fabric: Math.round(stock * 6 + 20000 + b.fabric * 3),
    stars: Math.round(3000 + 250 * L + b.stars * 1.1),
    ice: Math.round(800 + 80 * L + b.ice * 3),
    gold: Math.round(300 + 25 * L + b.gold * 3),
    axe: 400, saw: 400, toy: 500 + 10 * L,
  };
}
/** Ramène un village à des valeurs jouables. `note(kind, data)` sert aux alertes du tableau de bord. Ne rejette pas la sauvegarde. */
export function sanitizeTown(s, note = () => {}){
  if (!s || typeof s !== 'object') return s;
  // testEditeur n'est pas retiré ici : le village de test de l'éditeur le garde au chargement.
  // L'import, lui, l'enlève (importCode), sinon un code collé couperait les alertes.
  s.inv ||= {}; s.objs ||= [];
  for (const k of [...RES, 'stars', 'xp']) if (!Number.isFinite(+s[k]) || s[k] < 0){ note('valeur', {k, v: String(s[k]).slice(0, 20)}); s[k] = 0; }
  const lvl = Math.round(+s.lvl);
  if (!Number.isFinite(lvl) || lvl < 1 || lvl > LVL_MAX){ note('niveau', {n: s.lvl}); s.lvl = Math.min(LVL_MAX, Math.max(1, lvl || 1)); }
  else s.lvl = lvl;
  const bar = xpNeed(s.lvl);
  if (s.xp >= bar){ note('xp', {n: s.xp}); s.xp = Math.max(0, bar - 1); }
  const hq = s.objs.find(o => o && o.type === 'santa');
  if (hq){ const lv = Math.round(+hq.lv) || 1; if (lv < 1 || lv > BUILDINGS.santa.max){ note('maison_niveau', {maison: hq.lv, niveau: s.lvl}); hq.lv = Math.min(BUILDINGS.santa.max, Math.max(1, lv)); } else hq.lv = lv; }
  const capLv = hqLv(s) + 1;
  let flaggedB = false;
  for (const o of s.objs){ if (!o || typeof o !== 'object') continue; const b = BUILDINGS[o.type];
    if (!b || b.kind === 'hq' || b.kind === 'deco' || b.kind === 'path' || o.lv == null) continue;
    const lv = Math.round(+o.lv) || 1;
    if (lv > capLv + 1){ if (!flaggedB){ note('batiment_niveau', {type: o.type, lv, max: capLv}); flaggedB = true; } o.lv = capLv + 1; }
    else if (lv >= 1) o.lv = lv; else o.lv = 1; }
  const cap = economyCap(s);
  for (const k of RES) if (s[k] > cap[k]){ note(k === 'coins' ? 'pieces' : 'ressource', {k, n: s[k], max: cap[k]}); s[k] = cap[k]; }
  if (s.stars > cap.stars){ note('etoiles', {n: s.stars, plausible: cap.stars});
    if (s.stars > cap.stars * 10){ note('etoiles_ramenees', {avant: s.stars, apres: cap.stars}); s.stars = cap.stars; } }
  for (const [k, n] of Object.entries(s.inv)){
    if (!Number.isFinite(+n) || n < 0){ note('valeur', {k, v: String(n).slice(0, 20)}); s.inv[k] = 0; continue; }
    const m = k === 'ice' ? cap.ice : k === 'gold' ? cap.gold : k === 'axe' ? cap.axe : k === 'saw' ? cap.saw : TOYS[k] ? cap.toy : 9999;
    if (n > m){ note('stock', {k, n, max: m}); s.inv[k] = m; } }
  if (Array.isArray(s.chunks) && s.chunks.length > 16) s.chunks = s.chunks.slice(0, 16);
  if (Array.isArray(s.parcels) && s.parcels.length > 80) s.parcels = s.parcels.slice(0, 80);
  return s;
}

/* ===================== SAUVEGARDE TRANSFÉRABLE (comme le compte Supercell ID, sans serveur) ===================== */
// Le village tient dans un code (compressé quand le navigateur le permet) ou un fichier : on le recopie sur un autre appareil.
// Anti-bricolage, pas une signature : la clé de la somme est dans ce fichier, donc chez le joueur. Ça refuse un fichier
// abîmé ou un code modifié sans recalculer la somme. Quelqu'un qui lit le jeu peut la refaire. Les vrais plafonds sont ailleurs.
// Les vieux codes, sans somme, restent acceptés (marqués ancienCode) et passent par les mêmes plafonds.
const SIG_SALT = 'VillageDuPole.export.v1';
const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s); };
const unb64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
const stable = v => {
  if (v === null || typeof v !== 'object') return JSON.stringify(v) ?? 'null';
  if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
  const keys = Object.keys(v).filter(k => v[k] !== undefined && k !== 'sig' && k !== 'importNote').sort();
  return '{' + keys.map(k => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
};
async function saveSig(s){
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(SIG_SALT + '\n' + stable(s)));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
export async function exportCode(s){
  const copy = JSON.parse(JSON.stringify(s)); delete copy.sig; delete copy.importNote; delete copy.testEditeur;
  copy.sig = await saveSig(copy);
  const json = JSON.stringify(copy), bytes = new TextEncoder().encode(json);
  if (typeof CompressionStream !== 'undefined'){
    const out = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
    return 'VDP2:' + b64(out);
  }
  return 'VDP1:' + b64(bytes);
}
function saveShapeError(s){
  if (!s || typeof s !== 'object' || Array.isArray(s)) return 'Sauvegarde illisible.';
  if (s.v !== 5) return 'Cette sauvegarde ne vient pas du Village du Pôle.';
  if (!Array.isArray(s.objs) || !s.objs.length || s.objs.length > 4000) return 'Sauvegarde illisible (village manquant ou trop gros).';
  if (s.objs.some(o => !o || typeof o !== 'object' || Array.isArray(o) || typeof o.type !== 'string' || !o.type || o.type.length > 40)) return 'Sauvegarde illisible (bâtiment invalide).';
  if (!s.objs.some(o => o.type === 'santa')) return 'Sauvegarde illisible (il manque la Maison du Père Noël).';
  if (s.fmt != null && (typeof s.fmt !== 'number' || !Number.isFinite(s.fmt) || s.fmt < 5 || s.fmt > 40)) return 'Sauvegarde illisible.';
  if (s.fmt > SAVE_FMT) return 'Ce village vient d’une version plus récente du jeu.';
  for (const k of ['orders', 'chunks', 'parcels']) if (k in s && s[k] != null && !Array.isArray(s[k])) return 'Sauvegarde illisible.';
  if (s.name != null && typeof s.name !== 'string') return 'Sauvegarde illisible.';
  if (s.inv != null && (typeof s.inv !== 'object' || Array.isArray(s.inv))) return 'Sauvegarde illisible.';
  return '';
}
export async function importCode(code){
  code = String(code || '').trim().replace(/\s+/g, '');
  if (!code) throw new Error('Aucun code à charger.');
  if (code.length > 2000000) throw new Error('Ce fichier est trop gros pour être une sauvegarde du Village du Pôle.');
  let json;
  try {
    if (code.startsWith('VDP2:')) json = await new Response(new Blob([unb64(code.slice(5))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    else if (code.startsWith('VDP1:')) json = new TextDecoder().decode(unb64(code.slice(5)));
    else if (code.startsWith('{')) json = code;
    else throw new Error('Ce code ne vient pas du Village du Pôle.');
  } catch (e){ if (/Village du Pôle|version plus récente|illisible|Aucun code|trop gros/.test(e.message || '')) throw e; throw new Error('Ce code est illisible (fichier abîmé ou incomplet).'); }
  let s; try { s = JSON.parse(json); } catch (e){ throw new Error('Ce code est illisible (fichier abîmé ou incomplet).'); }
  const err = saveShapeError(s); if (err) throw new Error(err);
  const officiel = typeof s.sig === 'string';
  if (officiel){ const got = s.sig, want = await saveSig(s);
    if (got !== want) throw new Error('Ce code a été modifié. Utilise un code copié depuis le jeu, sans rien changer.'); }
  else if (s.sig != null) throw new Error('Ce code a été modifié. Utilise un code copié depuis le jeu, sans rien changer.');
  delete s.sig;
  delete s.testEditeur;
  let adjusted = false; sanitizeTown(s, () => { adjusted = true; });
  if (!officiel) s.ancienCode = 1;
  const notes = [];
  if (!officiel) notes.push('Ancien code, sans somme : chargé quand même.');
  if (adjusted) notes.push('Certaines valeurs dépassaient le plafond du jeu : elles ont été ramenées à un niveau réaliste.');
  if (notes.length) s.importNote = notes.join(' ');
  return s;
}
export function replaceTown(s){ s = migrate(s); if (!s || s.tooNew) return false; saveTown(s); return true; }

/** Moins de sapins sauvages dans le village : on garde ceux du bord (cadre joli) et on libère le reste. */
export function thinTrees(s){
  if (s.thinned) return; s.thinned = 1;
  const open = new Set(s.chunks), inside = (x, y) => open.has(`${Math.floor(x / CHUNK)},${Math.floor(y / CHUNK)}`);
  const nearEdge = o => { for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) if (!inside(o.x + dx, o.y + dy)) return true; return false; };
  let kept = 0; s.objs = s.objs.filter(o => { if (!o.wild) return true; if (nearEdge(o) && kept < 40 && (o.x * 7 + o.y * 3) % 3){ kept++; return true; } return false; });
}
