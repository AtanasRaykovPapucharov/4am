// Структура на книгата-игра „Четири сутринта“ (само логика).
// Текстовете са в src/i18n/story/bg.js и src/i18n/story/en.js, по ключ на възела.
//
// text: ключове на абзаци; ['b', 'code'] = само ако има флаг code; ['c', '!code'] = само ако няма.
// choices: в същия ред като масива c в езиковия файл.
// loc: точка на картата (src/data/map.js).

export const STATS = {
  hp: { icon: 'favorite', color: 'negative', max: 10 },
  sup: { icon: 'inventory_2', color: 'accent', max: 10 },
  calm: { icon: 'self_improvement', color: 'info', max: 10 }
}

export const START_STATS = { hp: 10, sup: 5, calm: 6 }
export const PREP_LIMIT = 5
export const PREP = [
  { id: 'bag', icon: 'backpack', page: 31 },
  { id: 'tank', icon: 'local_gas_station', page: 43 },
  { id: 'maps', icon: 'map', page: 21 },
  { id: 'code', icon: 'key', page: 62 },
  { id: 'water', icon: 'water_drop', page: 67 },
  { id: 'med', icon: 'medical_services', page: 133 },
  { id: 'civil', icon: 'checkroom', page: 90 },
  { id: 'cash', icon: 'payments', page: 92 },
  { id: 'village', icon: 'cottage', page: 22 },
  { id: 'people', icon: 'groups', page: 58 }
]

// съвет -> страница в книгата
export const TIPS = {
  umbrella: 19, signs: 102, period: 19, drill: 61, lies: 85, notinvolved: 86, h4am: 44, news: 86,
  stairs: 138, familyplan: 62, fuel: 71, crowd: 103, harddecisions: 65, jam: 87, paranoia: 45,
  irregular: 112, mobil: 86, civil: 90, split: 47, orient: 125, shelling: 134, tourniquet: 170,
  townshelter: 137, rail: 46, routepractice: 61, pace: 93, water: 35, fire8: 95, foil: 34,
  woundcare: 169, weapon: 89, whiteflag: 139, nuke: 79, fallout: 80, mines: 166, shelter: 22,
  hygiene: 115, group: 106, barter: 105, decoy: 109, skills: 127, lifefirst: 103, kidsid: 63,
  home: 71, roof: 104, endo: 64, adrenaline: 129, zones: 167
}

import { EXTRA_NODES, EXTRA_TIPS, patchNodes } from './story.extra.js'

const R = (target, bonus, ok, fail) => ({ target, bonus, ok, fail })

export const START = 'start'

export const NODES = {
  // ── ПРОЛОГ
  start: { ch: 'p', scene: 'storm', loc: 'home', text: ['a', 'b', 'c', 'd'], tip: 'umbrella', choices: [{ to: 'signs' }] },
  signs: { ch: 'p', scene: 'city', loc: 'home', text: ['a', 'b', 'c'], tip: 'signs', choices: [{ to: 'prep' }] },
  prep: { ch: 'p', scene: 'table', loc: 'home', type: 'prep', text: ['a', 'b'], tip: 'period', next: 'drill' },
  drill: {
    ch: 'p', scene: 'table', loc: 'home', text: ['a', 'b', 'c'], tip: 'drill',
    choices: [{ to: 'eve', effects: { calm: 1 }, add: ['drill'] }, { to: 'eve' }]
  },
  eve: {
    ch: 'p', scene: 'night', loc: 'home', text: ['a', ['b', 'code'], ['c', '!code'], 'd'], tip: 'lies',
    choices: [{ roll: R(11, ['village', 'cash'], 'end_vacation', 'alarm') }, { to: 'alarm' }]
  },
  end_vacation: { ch: 'end', scene: 'dawn', loc: 'village', effects: { calm: 3 }, text: ['a', 'b', 'c'], tip: 'notinvolved', ending: 'vacation' },

  // ── ГЛАВА 1: ГРАДЪТ
  alarm: {
    ch: 'c1', scene: 'fire', loc: 'home', effects: { calm: -1 }, text: ['a', 'b', 'c', ['d', 'bag'], ['e', '!bag']], tip: 'h4am',
    choices: [
      { req: 'bag', to: 'stairs', effects: { calm: 1 } },
      { reqNot: 'bag', roll: R(8, ['code', 'med', 'drill'], 'stairs', 'late') },
      { to: 'tv' },
      { to: 'home' }
    ]
  },
  tv: { ch: 'c1', scene: 'tv', loc: 'home', effects: { calm: -1 }, text: ['a', 'b'], tip: 'news', choices: [{ to: 'late' }] },
  late: { ch: 'c1', scene: 'traffic', loc: 'home', effects: { calm: -1 }, text: ['a', 'b'], choices: [{ to: 'stairs' }] },
  stairs: {
    ch: 'c1', scene: 'city', loc: 'home', text: ['a', 'b', 'c'], tip: 'stairs',
    choices: [{ to: 'car', effects: { sup: -1 }, add: ['kind'] }, { to: 'car', effects: { calm: -1 } }]
  },
  car: {
    ch: 'c1', scene: 'car', loc: 'home', text: ['a', ['b', 'tank'], ['c', '!tank'], ['d', 'code'], ['e', '!code']], tip: 'familyplan',
    choices: [
      { reqNot: 'code', to: 'grandma' },
      { req: 'tank', to: 'outskirts' },
      { to: 'jam' },
      { reqNot: 'tank', to: 'fuel' }
    ]
  },
  fuel: {
    ch: 'c1', scene: 'traffic', loc: 'gas', text: ['a', 'b', 'c'], tip: 'fuel',
    choices: [{ roll: R(8, ['people', 'cash', 'drill'], 'fuel_ok', 'fuel_bad') }, { to: 'jam', effects: { calm: -1 } }]
  },
  fuel_ok: { ch: 'c1', scene: 'car', loc: 'gas', add: ['tank'], text: ['a', 'b'], choices: [{ to: 'outskirts' }] },
  fuel_bad: { ch: 'c1', scene: 'traffic', loc: 'gas', effects: { hp: -1, calm: -1, sup: -1 }, text: ['a', 'b'], tip: 'crowd', choices: [{ to: 'jam' }] },
  grandma: { ch: 'c1', scene: 'city', loc: 'lyulin', effects: { calm: -1, sup: -1 }, text: ['a', 'b', 'c'], tip: 'harddecisions', choices: [{ to: 'jam' }] },
  jam: {
    ch: 'c1', scene: 'traffic', loc: 'ring', effects: { calm: -1 }, text: ['a', 'b'], tip: 'jam',
    choices: [{ to: 'onfoot_start' }, { to: 'checkpoint', effects: { calm: -1, sup: -1 } }]
  },

  // ── ГЛАВА 2: ПЪТЯТ
  outskirts: {
    ch: 'c2', scene: 'road', loc: 'periphery', effects: { calm: 1 }, text: ['a', 'b'],
    choices: [{ roll: R(9, ['people'], 'hitch_ok', 'hitch_bad') }, { to: 'militia', effects: { calm: -1 } }]
  },
  hitch_ok: { ch: 'c2', scene: 'road', loc: 'hitch', effects: { calm: 1 }, text: ['a', 'b'], tip: 'paranoia', choices: [{ to: 'militia' }] },
  hitch_bad: { ch: 'c2', scene: 'road', loc: 'hitch', effects: { sup: -3, calm: -2, hp: -1 }, text: ['a', 'b', ['c', 'cash']], tip: 'paranoia', choices: [{ to: 'militia' }] },
  militia: {
    ch: 'c2', scene: 'checkpoint', loc: 'militia', text: ['a', 'b', 'c'], tip: 'irregular',
    choices: [
      { to: 'militia_ok', effects: { sup: -1 } },
      { to: 'militia_bad' },
      { roll: R(9, ['tank'], 'militia_flee', 'militia_bad') }
    ]
  },
  militia_ok: { ch: 'c2', scene: 'road', loc: 'militia', text: ['a', 'b'], choices: [{ to: 'checkpoint_approach' }] },
  militia_flee: { ch: 'c2', scene: 'road', loc: 'militia', effects: { calm: -1 }, text: ['a', 'b'], choices: [{ to: 'checkpoint_approach' }] },
  militia_bad: { ch: 'c2', scene: 'checkpoint', loc: 'militia', effects: { hp: -3, sup: -2, calm: -2 }, text: ['a', 'b'], choices: [{ to: 'checkpoint_approach' }] },
  checkpoint_approach: {
    ch: 'c2', scene: 'checkpoint', loc: 'checkpoint', text: ['a', 'b', 'c'], tip: 'mobil',
    choices: [{ roll: R(7, ['maps', 'maps', 'bag'], 'split', 'split_lost') }, { to: 'checkpoint' }]
  },
  checkpoint: {
    ch: 'c2', scene: 'checkpoint', loc: 'checkpoint', text: ['a', ['b', 'civil'], ['c', '!civil'], 'd'], tip: 'civil',
    choices: [{ roll: R(9, ['civil', 'civil', 'cash', 'code'], 'pass', 'mobilized') }, { to: 'mobilized', effects: { calm: -2 } }]
  },
  pass: { ch: 'c2', scene: 'road', loc: 'checkpoint', effects: { calm: 2 }, text: ['a', 'b', 'c'], choices: [{ to: 'siren' }] },
  split: { ch: 'c2', scene: 'forest', loc: 'forest_edge', effects: { calm: -1 }, add: ['split'], text: ['a', ['b', 'code'], 'c'], tip: 'split', choices: [{ to: 'march' }] },
  split_lost: { ch: 'c2', scene: 'forest', loc: 'forest_edge', effects: { calm: -2, hp: -1 }, add: ['split'], text: ['a', 'b', 'c'], tip: 'orient', choices: [{ to: 'march' }] },

  // ── ГЛАВА 3: МАЛКИЯТ ГРАД
  siren: { ch: 'c3', scene: 'siren', loc: 'town', text: ['a', 'b'], choices: [{ to: 'siren_ok' }, { to: 'siren_bad' }, { to: 'siren_bad' }] },
  siren_ok: { ch: 'c3', scene: 'siren', loc: 'town', effects: { hp: -1, calm: -1 }, text: ['a', 'b', 'c'], tip: 'shelling', choices: [{ to: 'wound' }] },
  siren_bad: { ch: 'c3', scene: 'siren', loc: 'town', effects: { hp: -4, calm: -2 }, text: ['a', 'b'], tip: 'shelling', choices: [{ to: 'wound' }] },
  wound: {
    ch: 'c3', scene: 'medic', loc: 'town', text: ['a', 'b'],
    choices: [
      { req: 'med', to: 'wound_ok' },
      { reqNot: 'med', roll: R(8, ['people', 'drill'], 'wound_ok', 'wound_bad') },
      { to: 'wound_bad' }
    ]
  },
  wound_ok: { ch: 'c3', scene: 'medic', loc: 'town', effects: { calm: 1, hp: -1 }, text: ['a', 'b', 'c'], tip: 'tourniquet', choices: [{ to: 'shelter_town' }] },
  wound_bad: { ch: 'c3', scene: 'medic', loc: 'town', effects: { hp: -3, calm: -2, sup: -1 }, text: ['a', 'b', 'c'], tip: 'tourniquet', choices: [{ to: 'shelter_town' }] },
  shelter_town: {
    ch: 'c3', scene: 'city', loc: 'town', text: ['a', 'b', 'c'], tip: 'townshelter',
    choices: [{ to: 'bridge', effects: { calm: 1, hp: 1 } }, { to: 'bridge', effects: { hp: -1, calm: -1 } }]
  },
  bridge: { ch: 'c3', scene: 'road', loc: 'bridge', text: ['a', 'b', ['c', '!bag']], tip: 'rail', choices: [{ to: 'march' }] },
  onfoot_start: { ch: 'c2', scene: 'forest', loc: 'city_edge', text: ['a', 'b', ['c', 'maps'], ['d', '!maps']], tip: 'routepractice', choices: [{ to: 'march' }] },

  // ── ГЛАВА 4: ГОРАТА
  march: {
    ch: 'c4', scene: 'forest', loc: 'forest', type: 'map', text: ['a', ['b', 'maps'], ['c', '!maps'], ['d', '!split'], ['e', 'split'], 'f'], tip: 'pace',
    choices: [{ to: 'river', effects: { calm: 1 } }, { roll: R(10, ['maps'], 'camp', 'night_fall') }]
  },
  night_fall: { ch: 'c4', scene: 'night', loc: 'forest', effects: { hp: -2, calm: -1 }, text: ['a', ['b', '!split'], ['c', 'split']], choices: [{ to: 'camp' }] },
  river: {
    ch: 'c4', scene: 'river', loc: 'river', text: ['a', 'b'], tip: 'water',
    choices: [
      { roll: R(7, ['bag', 'maps'], 'river_ok', 'river_wet') },
      { to: 'river_bad' },
      { to: 'river_long' }
    ]
  },
  river_ok: { ch: 'c4', scene: 'river', loc: 'river', effects: { calm: 1, hp: 1 }, text: ['a', 'b'], choices: [{ to: 'camp' }] },
  river_wet: { ch: 'c4', scene: 'river', loc: 'river', effects: { hp: -1, sup: -1 }, text: ['a', 'b'], choices: [{ to: 'camp' }] },
  river_bad: { ch: 'c4', scene: 'river', loc: 'river', effects: { hp: -2, sup: -2, calm: -2 }, text: ['a', 'b'], choices: [{ to: 'camp' }] },
  river_long: { ch: 'c4', scene: 'river', loc: 'river', effects: { sup: -1, calm: -1 }, text: ['a', 'b'], choices: [{ to: 'camp' }] },
  camp: {
    ch: 'c4', scene: 'camp', loc: 'camp', text: ['a', ['b', 'bag'], ['c', '!bag'], ['d', '!split'], ['e', 'split']],
    choices: [{ to: 'camp_ok' }, { to: 'camp_bad' }, { to: 'camp_cold' }]
  },
  camp_ok: { ch: 'c4', scene: 'camp', loc: 'camp', effects: { hp: 1, calm: 1, sup: -1 }, text: ['a', ['b', '!split'], ['c', 'split'], ['d', '!bag']], tip: 'fire8', choices: [{ to: 'stranger' }] },
  camp_bad: { ch: 'c4', scene: 'camp', loc: 'camp', effects: { sup: -2, calm: -2 }, text: ['a', 'b'], tip: 'fire8', choices: [{ to: 'stranger' }] },
  camp_cold: { ch: 'c4', scene: 'night', loc: 'camp', effects: { hp: -1, calm: -1 }, text: [['a', '!split'], ['b', 'split'], ['c', 'bag'], ['d', '!bag']], tip: 'foil', choices: [{ to: 'stranger' }] },
  stranger: {
    ch: 'c4', scene: 'forest', loc: 'stranger', text: ['a', 'b', 'c'],
    choices: [{ roll: R(7, ['med', 'med', 'drill'], 'stranger_ok', 'stranger_meh') }, { to: 'stranger_rifle' }, { to: 'patrol', effects: { calm: -1 } }]
  },
  stranger_ok: { ch: 'c4', scene: 'medic', loc: 'stranger', effects: { calm: 1 }, add: ['helped', 'minewarn'], text: ['a', 'b', 'c'], tip: 'woundcare', choices: [{ to: 'patrol' }] },
  stranger_meh: { ch: 'c4', scene: 'medic', loc: 'stranger', effects: { calm: -1 }, add: ['helped'], text: ['a', 'b'], tip: 'woundcare', choices: [{ to: 'patrol' }] },
  stranger_rifle: { ch: 'c4', scene: 'forest', loc: 'stranger', add: ['rifle'], text: ['a', 'b'], tip: 'weapon', choices: [{ to: 'patrol' }] },
  patrol: {
    ch: 'c4', scene: 'checkpoint', loc: 'patrol', text: ['a', ['b', 'rifle'], ['c', '!rifle'], 'd'], tip: 'whiteflag',
    choices: [
      { reqNot: 'rifle', to: 'patrol_ok' },
      { req: 'rifle', roll: R(10, ['civil', 'civil'], 'patrol_ok', 'patrol_bad') },
      { roll: R(8, ['maps', 'drill'], 'flash', 'patrol_bad') }
    ]
  },
  patrol_ok: { ch: 'c4', scene: 'checkpoint', loc: 'patrol', text: ['a', ['b', 'rifle'], ['c', 'helped']], choices: [{ to: 'flash' }] },
  patrol_bad: { ch: 'c4', scene: 'checkpoint', loc: 'patrol', effects: { hp: -3, calm: -2 }, text: ['a', 'b'], choices: [{ to: 'flash' }] },
  flash: { ch: 'c4', scene: 'flash', loc: 'ridge', text: ['a', ['b', '!split'], ['c', 'split']], choices: [{ to: 'flash_ok' }, { to: 'flash_bad' }, { to: 'flash_bad' }] },
  flash_ok: { ch: 'c4', scene: 'flash', loc: 'ridge', effects: { calm: -1 }, text: ['a', 'b', 'c'], tip: 'nuke', choices: [{ to: 'fallout_ok' }, { to: 'fallout_bad' }] },
  flash_bad: { ch: 'c4', scene: 'flash', loc: 'ridge', effects: { hp: -3, calm: -3 }, text: ['a', ['b', '!split'], 'c'], tip: 'nuke', choices: [{ to: 'fallout_ok' }] },
  fallout_ok: { ch: 'c4', scene: 'forest', loc: 'east', effects: { calm: 1, hp: 1 }, text: ['a', 'b', ['c', '!split'], ['d', 'bag']], tip: 'fallout', choices: [{ to: 'minefield' }] },
  fallout_bad: { ch: 'c4', scene: 'forest', loc: 'south', effects: { hp: -3, calm: -1 }, text: ['a', 'b', 'c'], tip: 'fallout', choices: [{ to: 'minefield' }] },
  minefield: {
    ch: 'c4', scene: 'forest', loc: 'minefield', text: ['a', ['b', 'minewarn'], 'c'], tip: 'mines',
    choices: [{ req: 'minewarn', to: 'village', effects: { calm: 1 } }, { to: 'mine_ok' }, { to: 'mine_bad' }]
  },
  mine_ok: { ch: 'c4', scene: 'forest', loc: 'minefield', effects: { sup: -1 }, text: ['a', 'b'], choices: [{ to: 'village' }] },
  mine_bad: { ch: 'c4', scene: 'dark', loc: 'minefield', effects: { hp: -4, calm: -3 }, text: ['a', 'b'], choices: [{ to: 'village' }] },

  // ── ГЛАВА 5: СЕЛОТО
  village: { ch: 'c5', scene: 'village', loc: 'village', effects: { hp: 2 }, text: ['a', ['b', 'village'], ['c', '!village'], ['d', 'split']], tip: 'shelter', choices: [{ to: 'sick', effects: { calm: 1 } }] },
  sick: { ch: 'c5', scene: 'medic', loc: 'village', text: ['a', 'b', ['c', 'water']], choices: [{ to: 'sick_ok' }, { to: 'sick_bad' }] },
  sick_ok: { ch: 'c5', scene: 'village', loc: 'village', effects: { calm: 1, hp: 1 }, text: ['a', 'b'], tip: 'hygiene', choices: [{ to: 'neighbors' }] },
  sick_bad: { ch: 'c5', scene: 'medic', loc: 'village', effects: { hp: -3, calm: -2 }, text: ['a', 'b'], tip: 'hygiene', choices: [{ to: 'neighbors' }] },
  neighbors: {
    ch: 'c5', scene: 'village', loc: 'village', text: ['a', ['b', 'people'], 'c'],
    choices: [{ to: 'neighbors_bad' }, { roll: R(7, ['people', 'people', 'village', 'kind'], 'neighbors_ok', 'neighbors_meh') }]
  },
  neighbors_ok: { ch: 'c5', scene: 'village', loc: 'village', effects: { calm: 2 }, add: ['group'], text: ['a', 'b'], tip: 'group', choices: [{ to: 'barter' }] },
  neighbors_meh: { ch: 'c5', scene: 'village', loc: 'village', effects: { calm: -1 }, text: ['a', 'b'], tip: 'group', choices: [{ to: 'barter' }] },
  neighbors_bad: { ch: 'c5', scene: 'village', loc: 'village', effects: { calm: -2 }, text: ['a', 'b'], tip: 'group', choices: [{ to: 'barter' }] },
  barter: {
    ch: 'c5', scene: 'village', loc: 'village', text: ['a', 'b', 'c'], tip: 'barter',
    choices: [{ to: 'barter_ok', effects: { sup: 2 } }, { req: 'cash', to: 'barter_ok', effects: { sup: 3 } }, { to: 'barter_bad', effects: { sup: 1 }, add: ['exposed'] }]
  },
  barter_ok: { ch: 'c5', scene: 'village', loc: 'village', text: ['a', 'b'], choices: [{ to: 'looters' }] },
  barter_bad: { ch: 'c5', scene: 'village', loc: 'village', text: ['a', 'b'], choices: [{ to: 'looters' }] },
  looters: {
    ch: 'c5', scene: 'night', loc: 'village', text: ['a', ['b', 'group'], ['c', 'exposed'], 'd'],
    choices: [
      { roll: R(11, ['group', 'group', 'group'], 'looters_fight_ok', 'end_bad') },
      { req: 'cash', to: 'looters_decoy' },
      { to: 'looters_give' }
    ]
  },
  looters_decoy: { ch: 'c5', scene: 'night', loc: 'village', effects: { sup: -1, calm: 1 }, text: ['a', 'b'], tip: 'decoy', choices: [{ to: 'winter' }] },
  looters_give: { ch: 'c5', scene: 'night', loc: 'village', effects: { sup: -3, calm: -1 }, text: ['a', 'b'], tip: 'decoy', choices: [{ to: 'winter' }] },
  looters_fight_ok: { ch: 'c5', scene: 'night', loc: 'village', effects: { calm: 1, hp: -1 }, text: ['a', 'b'], tip: 'group', choices: [{ to: 'winter' }] },
  winter: { ch: 'c5', scene: 'snow', loc: 'village', text: ['a', 'b', ['c', 'group'], ['d', '!group']], tip: 'skills', choices: [{ to: 'final' }] },
  final: { ch: 'epi', scene: 'dawn', loc: 'village', type: 'final', text: ['a', ['b', 'code'], ['c', '!code']] },
  end_bad: { ch: 'end', scene: 'dark', loc: 'village', text: ['a', 'b', 'c'], tip: 'lifefirst', ending: 'bad' },
  end_dead: { ch: 'end', scene: 'dark', text: ['a', 'b'], ending: 'dead' },

  // ── КЛОН „У ДОМА“
  home: { ch: 'h', scene: 'city', loc: 'home', text: ['a', 'b'], choices: [{ to: 'home2', effects: { sup: 1, calm: 1 } }, { to: 'home_crowd' }] },
  home_crowd: { ch: 'h', scene: 'city', loc: 'shop', effects: { hp: -2, calm: -2 }, text: ['a', 'b'], tip: 'crowd', choices: [{ to: 'home2' }] },
  home2: {
    ch: 'h', scene: 'city', loc: 'home', text: ['a', ['b', 'water'], ['c', '!water'], 'd'], tip: 'home',
    choices: [{ to: 'home_mob', add: ['group'], effects: { calm: 2, sup: -1 } }, { to: 'home_mob', effects: { calm: -2 } }]
  },
  home_mob: {
    ch: 'h', scene: 'fire', loc: 'home', text: ['a', ['b', 'group'], ['c', '!group']],
    choices: [{ to: 'home_roof' }, { roll: R(11, ['group', 'group', 'group'], 'home_roof', 'end_bad') }]
  },
  home_roof: { ch: 'h', scene: 'night', loc: 'home', effects: { sup: -2 }, text: ['a', 'b'], tip: 'roof', choices: [{ to: 'home3' }] },
  home3: {
    ch: 'h', scene: 'city', loc: 'home', text: [['a', 'group'], ['b', '!group'], 'c'], tip: 'hygiene',
    choices: [{ to: 'home_corridor', effects: { calm: 1 } }, { to: 'home_corridor', effects: { hp: -2, calm: -2 } }]
  },
  home_corridor: { ch: 'h', scene: 'checkpoint', loc: 'station', text: ['a', 'b', ['c', 'code'], ['d', '!code']], tip: 'kidsid', choices: [{ to: 'onfoot_start', add: ['split'] }] },

  // ── МОБИЛИЗАЦИЯ
  mobilized: { ch: 'm', scene: 'checkpoint', loc: 'checkpoint', effects: { calm: -2 }, text: ['a', 'b', ['c', 'code'], ['d', '!code'], 'e'], tip: 'endo', choices: [{ to: 'mob_drill' }] },
  mob_drill: { ch: 'm', scene: 'forest', loc: 'front', text: ['a', 'b', 'c'], tip: 'adrenaline', choices: [{ to: 'mob_redzone' }] },
  mob_redzone: {
    ch: 'm', scene: 'siren', loc: 'front', text: ['a', 'b'],
    choices: [{ to: 'mob_bad' }, { roll: R(7, ['med', 'drill'], 'mob_ok', 'mob_bad') }]
  },
  mob_ok: { ch: 'm', scene: 'medic', loc: 'front', effects: { calm: 1 }, text: ['a', 'b', 'c'], tip: 'zones', choices: [{ to: 'end_mob' }] },
  mob_bad: { ch: 'm', scene: 'medic', loc: 'front', effects: { hp: -4, calm: -2 }, text: ['a', 'b'], tip: 'zones', choices: [{ to: 'end_mob' }] },
  end_mob: { ch: 'epi', scene: 'dawn', loc: 'village', type: 'final', text: ['a', ['b', 'code'], ['c', '!code']] }
}

// ── разширение v5
Object.assign(NODES, EXTRA_NODES)
Object.assign(TIPS, EXTRA_TIPS)
patchNodes(NODES)
export { ITEMS, PACK_LIMIT, BAG_KG, SEASONS, EVENT_POOLS, QUIZ } from './story.extra.js'

export const TIP_TOTAL = Object.keys(TIPS).length
