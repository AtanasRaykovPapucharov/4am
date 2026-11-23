// Разширение v5: предмети, сезони, случайни събития, Нера, баба Ода, мобилизация,
// часовник, грешки за разбора и корекции на основните сцени.
// Текстовете са в src/i18n/story/*.extra.js.

const R = (target, bonus, ok, fail) => ({ target, bonus, ok, fail })

// ── Раницата (кг). Лимит за Арен: 15 кг (стр. 88).
export const PACK_LIMIT = 15
export const BAG_KG = 1.5
export const ITEMS = [
  { id: 'i_water', kg: 3, icon: 'water_drop', page: 33, core: true },
  { id: 'i_food', kg: 1.5, icon: 'lunch_dining', page: 40, core: true },
  { id: 'i_filter', kg: 0.3, icon: 'filter_alt', page: 33, core: true },
  { id: 'i_docs', kg: 0.2, icon: 'badge', page: 89, core: true },
  { id: 'i_tq', kg: 0.2, icon: 'healing', page: 133, core: true },
  { id: 'i_meds', kg: 0.6, icon: 'medication', page: 34, core: true },
  { id: 'i_foil', kg: 0.3, icon: 'wb_sunny', page: 34, core: true },
  { id: 'i_knife', kg: 0.2, icon: 'content_cut', page: 37, core: true },
  { id: 'i_lamp', kg: 0.2, icon: 'flashlight_on', page: 36, core: true },
  { id: 'i_rope', kg: 0.8, icon: 'cable', page: 39 },
  { id: 'i_white', kg: 0.1, icon: 'flag', page: 139 },
  { id: 'i_radio', kg: 0.4, icon: 'radio', page: 39 },
  { id: 'i_clothes', kg: 1.2, icon: 'checkroom', page: 41 },
  { id: 'i_fishing', kg: 0.2, icon: 'phishing', page: 38 },
  { id: 'i_spirit', kg: 0.4, icon: 'liquor', page: 40 },
  { id: 'i_sleep', kg: 1.8, icon: 'bed', page: 34 },
  { id: 'i_stove', kg: 1.2, icon: 'outdoor_grill', page: 36 },
  { id: 'i_cans', kg: 2.5, icon: 'inventory', page: 44 },
  { id: 'i_tent', kg: 2.6, icon: 'holiday_village', page: 34 },
  { id: 'i_axe', kg: 1.1, icon: 'carpenter', page: 36 },
  { id: 'i_laptop', kg: 2.2, icon: 'laptop', page: 105 }
]

export const SEASONS = ['s_spring', 's_summer', 's_autumn', 's_winter']

export const EXTRA_TIPS = {
  weight: 88, drone: 140, phone: 91, refugees: 101, storm: 95, fishing: 38, smoke: 153,
  rumors: 102, share: 70, meat: 114, single: 66, sameroute: 109, sniper: 155, doorway: 159,
  traps: 158, pair: 157, combatant: 181, conventions: 179
}

// Случайни събития: слот -> възможни сцени
export const EVENT_POOLS = {
  road: ['ev_drone', 'ev_phone', 'ev_refugees'],
  forest: ['ev_storm', 'ev_fishing', 'ev_smoke'],
  village: ['ev_radio', 'ev_family', 'ev_meat']
}

const N = '@after' // връщане към сцената след събитието

export const EXTRA_NODES = {
  // раницата
  pack: { ch: 'p', scene: 'table', loc: 'home', type: 'pack', text: ['a', 'b'], tip: 'weight', next: 'drill' },

  // ── СЪБИТИЯ: ПЪТ
  ev_drone: {
    ch: 'ev', scene: 'road', text: ['a', 'b'], tip: 'drone',
    choices: [{ to: 'ev_drone_ok' }, { to: 'ev_drone_bad', mistake: 'drone' }]
  },
  ev_drone_ok: { ch: 'ev', scene: 'forest', effects: { calm: -1 }, text: ['a'], choices: [{ to: N }] },
  ev_drone_bad: { ch: 'ev', scene: 'fire', effects: { hp: -2, calm: -2 }, text: ['a'], choices: [{ to: N }] },
  ev_phone: {
    ch: 'ev', scene: 'checkpoint', text: ['a', ['b', 'civil'], ['c', '!civil']], tip: 'phone',
    choices: [{ roll: R(7, ['civil', 'civil', 'civil'], 'ev_phone_ok', 'ev_phone_bad') }, { to: 'ev_phone_bad', mistake: 'phone' }]
  },
  ev_phone_ok: { ch: 'ev', scene: 'road', text: ['a'], choices: [{ to: N }] },
  ev_phone_bad: { ch: 'ev', scene: 'checkpoint', effects: { calm: -2, sup: -1 }, text: ['a'], choices: [{ to: N }] },
  ev_refugees: {
    ch: 'ev', scene: 'road', text: ['a', 'b'], tip: 'refugees',
    choices: [{ to: 'ev_refugees_ok', effects: { sup: -1 }, add: ['kind'] }, { to: 'ev_refugees_bad', mistake: 'paranoia' }, { to: N, effects: { calm: -1 } }]
  },
  ev_refugees_ok: { ch: 'ev', scene: 'road', effects: { calm: 1 }, text: ['a'], choices: [{ to: N }] },
  ev_refugees_bad: { ch: 'ev', scene: 'road', effects: { sup: -2, calm: -1 }, text: ['a'], choices: [{ to: N }] },

  // ── СЪБИТИЯ: ГОРА
  ev_storm: {
    ch: 'ev', scene: 'river', text: ['a', 'b'], tip: 'storm',
    choices: [{ to: 'ev_storm_ok' }, { to: 'ev_storm_bad', mistake: 'storm' }]
  },
  ev_storm_ok: { ch: 'ev', scene: 'forest', text: ['a', ['b', 'i_axe,i_knife']], effects: { calm: 1 }, choices: [{ to: N }] },
  ev_storm_bad: { ch: 'ev', scene: 'night', effects: { hp: -2, sup: -1 }, text: ['a'], choices: [{ to: N }] },
  ev_fishing: {
    ch: 'ev', scene: 'river', text: ['a', 'b'], tip: 'fishing',
    choices: [{ req: 'i_fishing', to: 'ev_fishing_ok', effects: { sup: 2, hp: 1 } }, { roll: R(9, ['i_knife', 'drill'], 'ev_fishing_ok', 'ev_fishing_bad') }, { to: N }]
  },
  ev_fishing_ok: { ch: 'ev', scene: 'camp', effects: { sup: 1, calm: 1 }, text: ['a'], choices: [{ to: N }] },
  ev_fishing_bad: { ch: 'ev', scene: 'river', effects: { calm: -1 }, text: ['a'], choices: [{ to: N }] },
  ev_smoke: {
    ch: 'ev', scene: 'night', text: ['a', 'b'], tip: 'smoke',
    choices: [{ to: 'ev_smoke_ok', effects: { calm: -1 } }, { to: 'ev_smoke_bad', mistake: 'smoke' }]
  },
  ev_smoke_ok: { ch: 'ev', scene: 'night', text: ['a'], choices: [{ to: N }] },
  ev_smoke_bad: { ch: 'ev', scene: 'night', effects: { sup: -2, calm: -2 }, text: ['a'], choices: [{ to: N }] },

  // ── СЪБИТИЯ: СЕЛО
  ev_radio: {
    ch: 'ev', scene: 'village', text: ['a', 'b'], tip: 'rumors',
    choices: [{ to: 'ev_radio_ok', effects: { calm: 1 } }, { to: 'ev_radio_bad', mistake: 'rumors' }]
  },
  ev_radio_ok: { ch: 'ev', scene: 'village', text: ['a'], choices: [{ to: N }] },
  ev_radio_bad: { ch: 'ev', scene: 'traffic', effects: { sup: -2, calm: -2 }, text: ['a'], choices: [{ to: N }] },
  ev_family: {
    ch: 'ev', scene: 'village', text: ['a', 'b'], tip: 'share',
    choices: [{ to: 'ev_family_ok', effects: { sup: -2 }, add: ['group', 'kind'] }, { to: 'ev_family_bad', mistake: 'share' }]
  },
  ev_family_ok: { ch: 'ev', scene: 'village', effects: { calm: 2 }, text: ['a'], choices: [{ to: N }] },
  ev_family_bad: { ch: 'ev', scene: 'night', effects: { calm: -2 }, text: ['a'], choices: [{ to: N }] },
  ev_meat: {
    ch: 'ev', scene: 'snow', text: ['a', 'b'], tip: 'meat',
    choices: [{ to: 'ev_meat_ok', effects: { sup: 3 } }, { to: 'ev_meat_bad', mistake: 'meat' }]
  },
  ev_meat_ok: { ch: 'ev', scene: 'village', text: ['a'], choices: [{ to: N }] },
  ev_meat_bad: { ch: 'ev', scene: 'medic', effects: { hp: -2, sup: -1 }, text: ['a'], choices: [{ to: N }] },

  // ── НЕРА (смяна на гледната точка)
  mila1: {
    ch: 'mila', scene: 'road', loc: 'checkpoint', text: ['a', 'b', 'c'], tip: 'single',
    choices: [{ to: 'mila2' }, { roll: R(7, ['maps', 'maps', 'drill'], 'mila2', 'mila1_lost') }]
  },
  mila1_lost: { ch: 'mila', scene: 'forest', loc: 'town', effects: { calm: -1, sup: -1 }, text: ['a'], choices: [{ to: 'mila2' }] },
  mila2: {
    ch: 'mila', scene: 'traffic', loc: 'town', text: ['a', 'b'],
    choices: [{ to: 'mila3' }, { to: 'mila2_bad', mistake: 'paranoia' }]
  },
  mila2_bad: { ch: 'mila', scene: 'road', loc: 'town', effects: { calm: -2, sup: -1 }, text: ['a', 'b'], choices: [{ to: 'mila3' }] },
  mila3: {
    ch: 'mila', scene: 'village', loc: 'village', text: ['a', ['b', 'village'], ['c', '!village'], 'd'],
    choices: [{ to: 'mila4', add: ['group'], effects: { calm: 1 } }, { to: 'mila3_alone', mistake: 'single' }]
  },
  mila3_alone: { ch: 'mila', scene: 'night', loc: 'village', effects: { calm: -2 }, text: ['a', 'b'], choices: [{ to: 'mila4' }] },
  mila4: { ch: 'mila', scene: 'night', loc: 'village', text: ['a', ['b', 'code'], 'c'], choices: [{ to: 'march' }] },

  // ── БАБА ОДА
  baba1: {
    ch: 'baba', scene: 'city', loc: 'lyulin', text: ['a', 'b'], tip: 'sameroute',
    choices: [{ to: 'baba_ok' }, { to: 'baba_bad', mistake: 'sameroute' }]
  },
  baba_ok: { ch: 'baba', scene: 'city', loc: 'lyulin', text: ['a'], choices: [{ to: 'baba2' }] },
  baba_bad: { ch: 'baba', scene: 'fire', loc: 'lyulin', text: ['a'], choices: [{ to: 'baba2' }] },
  baba2: { ch: 'baba', scene: 'medic', loc: 'lyulin', text: ['a', 'b'], tip: 'endo', choices: [{ to: 'final' }] },

  // ── МОБИЛИЗАЦИЯ (разширение)
  mob_smoke: {
    ch: 'm', scene: 'night', loc: 'front', text: ['a', 'b'], tip: 'smoke',
    choices: [{ to: 'mob_sniper', effects: { calm: -1 } }, { to: 'mob_smoke_bad', mistake: 'smoke' }]
  },
  mob_smoke_bad: { ch: 'm', scene: 'siren', loc: 'front', effects: { hp: -2, calm: -2 }, text: ['a'], choices: [{ to: 'mob_sniper' }] },
  mob_sniper: {
    ch: 'm', scene: 'city', loc: 'front', text: ['a', 'b'], tip: 'sniper',
    choices: [{ to: 'mob_building' }, { to: 'mob_sniper_bad', mistake: 'sniper' }]
  },
  mob_sniper_bad: { ch: 'm', scene: 'medic', loc: 'front', effects: { hp: -3, calm: -2 }, text: ['a'], choices: [{ to: 'mob_building' }] },
  mob_building: {
    ch: 'm', scene: 'city', loc: 'front', text: ['a', 'b'], tip: 'doorway',
    choices: [
      { roll: R(7, ['drill', 'med'], 'mob_building_ok', 'mob_building_bad') },
      { to: 'mob_building_bad', mistake: 'doorway' },
      { to: 'mob_trap', mistake: 'traps' }
    ]
  },
  mob_building_ok: { ch: 'm', scene: 'city', loc: 'front', effects: { calm: 1 }, text: ['a'], tip: 'pair', choices: [{ to: 'mob_redzone' }] },
  mob_building_bad: { ch: 'm', scene: 'fire', loc: 'front', effects: { hp: -2, calm: -1 }, text: ['a'], tip: 'pair', choices: [{ to: 'mob_redzone' }] },
  mob_trap: { ch: 'm', scene: 'dark', loc: 'front', effects: { hp: -3, calm: -2 }, text: ['a'], tip: 'traps', choices: [{ to: 'mob_redzone' }] },
  mob_prisoner: {
    ch: 'm', scene: 'forest', loc: 'front', text: ['a', 'b'], tip: 'conventions',
    choices: [{ to: 'end_mob', effects: { calm: 1 } }, { to: 'end_mob', effects: { calm: -3 }, mistake: 'conventions' }]
  },

  // ── БАРТЕР: лаптопът
  barter_laptop: { ch: 'c5', scene: 'village', loc: 'village', effects: { calm: -1 }, text: ['a', 'b'], choices: [{ to: 'looters', ev: 'village' }] }
}

// Час на всяка сцена: [ден, 'чч:мм']. Отрицателен ден = преди войната.
export const TIMES = {
  start: [-14, '20:30'], signs: [-12, '11:00'], prep: [-10, '21:00'], pack: [-8, '21:30'], drill: [-6, '21:30'], eve: [-1, '22:15'],
  end_vacation: [1, '04:03'], alarm: [1, '04:03'], stairs: [1, '04:13'], tv: [1, '04:15'], late: [1, '04:50'], car: [1, '04:20'],
  fuel: [1, '04:45'], fuel_ok: [1, '05:30'], fuel_bad: [1, '05:20'], grandma: [1, '06:10'], jam: [1, '07:40'],
  outskirts: [1, '05:10'], hitch_ok: [1, '05:35'], hitch_bad: [1, '05:35'], militia: [1, '06:00'],
  checkpoint_approach: [1, '06:30'], checkpoint: [1, '07:00'], pass: [1, '07:20'], split: [1, '07:00'], split_lost: [1, '11:00'],
  mila1: [1, '07:30'], mila2: [1, '10:15'], mila3: [1, '18:40'], mila4: [1, '23:30'],
  siren: [1, '08:30'], wound: [1, '08:35'], wound_ok: [1, '08:40'], wound_bad: [1, '08:40'], shelter_town: [1, '21:00'], bridge: [2, '07:30'],
  onfoot_start: [1, '09:00'], march: [2, '08:00'], night_fall: [2, '21:00'], river: [2, '14:00'], camp: [2, '16:40'],
  stranger: [3, '06:10'], patrol: [3, '06:50'], flash: [3, '07:05'], fallout_ok: [3, '09:30'], fallout_bad: [3, '12:00'],
  minefield: [3, '16:00'], village: [3, '18:30'], sick: [6, '10:00'], neighbors: [6, '19:00'], barter: [8, '10:00'],
  looters: [9, '02:10'], winter: [60, '08:00'], baba1: [30, '06:30'], baba2: [41, '11:00'], final: [150, '06:00'],
  home: [1, '04:30'], home_crowd: [1, '07:00'], home2: [3, '12:00'], home_mob: [10, '01:30'], home_roof: [10, '05:00'],
  home3: [12, '10:00'], home_corridor: [14, '08:00'],
  mobilized: [1, '07:05'], mob_drill: [22, '06:00'], mob_smoke: [24, '02:00'], mob_sniper: [25, '14:00'], mob_building: [26, '05:40'],
  mob_redzone: [27, '11:20'], mob_prisoner: [40, '16:00'], end_mob: [180, '12:00']
}

// Неудачни избори -> съвет от книгата (за разбора след края). { сцена: { индекс на избора: съвет } }
export const MISTAKES = {
  alarm: { 2: 'news' }, car: { 2: 'jam' }, jam: { 1: 'jam' }, outskirts: { 0: 'paranoia' },
  militia: { 1: 'irregular' }, checkpoint: { 1: 'mobil' }, siren: { 1: 'shelling', 2: 'shelling' },
  wound: { 2: 'tourniquet' }, shelter_town: { 1: 'pace' }, march: { 1: 'pace' }, river: { 1: 'water' },
  camp: { 1: 'fire8' }, stranger: { 1: 'weapon' }, patrol: { 2: 'whiteflag' }, flash: { 1: 'nuke', 2: 'nuke' },
  flash_ok: { 1: 'fallout' }, minefield: { 2: 'mines' }, sick: { 1: 'hygiene' }, neighbors: { 0: 'group' },
  barter: { 2: 'barter', 3: 'barter' }, looters: { 0: 'lifefirst' }, home: { 1: 'home' }, home2: { 1: 'group' },
  home_mob: { 1: 'roof' }, home3: { 1: 'lifefirst' }, mob_redzone: { 0: 'zones' }
}

// Корекции на основните сцени
export function patchNodes (NODES) {
  const n = NODES
  // сезонни абзаци в началото
  // трудна игра: три неща вместо пет
  n.prep.text = ['a', ['b', '!hard'], ['bh', 'hard']]
  n.start.text.splice(2, 0, ['sp', 's_spring'], ['ss', 's_summer'], ['sa', 's_autumn'], ['sw', 's_winter'])
  // събиране на багаж от нулата: малко неща, ако успееш
  n.alarm.choices[1].roll.okAdd = ['i_docs', 'i_water']
  // случайни събития
  n.pass.choices[0].ev = 'road'
  n.militia_ok.choices[0].ev = 'road'
  n.militia_flee.choices[0].ev = 'road'
  ;['camp_ok', 'camp_bad', 'camp_cold', 'fallout_ok', 'fallout_bad'].forEach(k => { n[k].choices[0].ev = 'forest' })
  ;['neighbors_ok', 'neighbors_meh', 'neighbors_bad', 'barter_ok', 'barter_bad'].forEach(k => { n[k].choices[0].ev = 'village' })
  // раняването: мини-игра с турникета
  n.wound.choices[0] = { req: ['med', 'i_tq'], game: 'tq', ok: 'wound_ok', fail: 'wound_bad' }
  n.wound_ok.use = ['i_tq']
  n.wound_bad.add = ['mila_hurt']
  // преходът: мини-игра с картата, тежка раница, жега, ранена Нера
  n.march.choices[0] = { game: 'camp', ok: 'river', fail: 'river', okFx: { calm: 1 }, failFx: { sup: -1, calm: -1 } }
  n.march.choices[1].roll.bonus.push('i_lamp')
  n.march.text.push(['h', 'heavy'], ['s', 's_summer'], ['m', 'mila_hurt'])
  // въпросът „Колко ще вървите днес?“ винаги последен, точно преди изборите
  n.march.text = n.march.text.filter(p => p !== 'f').concat('f')
  n.march.fx = [{ if: 'heavy', e: { hp: -1, calm: -1 } }, { if: 's_summer', e: { sup: -1 } }, { if: 'mila_hurt', e: { calm: -1 } }]
  // реката
  n.river.choices[0].roll.bonus = ['i_rope', 'i_rope', 'maps']
  n.river.text.push(['w', 's_winter'])
  n.river.fx = [{ if: 's_winter', e: { hp: -1 } }]
  n.river_wet.text = ['a', ['b', 'i_docs'], ['c', '!i_docs']]
  // бивакът
  n.camp.text = ['a', ['b', 'i_foil'], ['c', '!i_foil'], ['d', '!split'], ['e', 'split'], ['w', 's_winter'], ['s', 's_summer']]
  n.camp.fx = [{ if: 's_winter', e: { hp: -1 } }, { if: 's_summer', e: { calm: 1 } }]
  n.camp_ok.text = ['a', ['b', '!split'], ['c', 'split'], ['d', '!i_foil']]
  n.camp_cold.text = [['a', '!split'], ['b', 'split'], ['c', 'i_foil'], ['d', '!i_foil'], ['e', 'i_sleep']]
  n.camp_cold.fx = [{ if: 'i_sleep', e: { hp: 1 } }, { if: 's_winter', e: { hp: -1 } }, { if: '!i_foil', e: { hp: -1 } }]
  // помощ и патрул
  n.stranger.choices[0].roll.bonus = ['med', 'i_tq', 'i_meds', 'drill']
  n.patrol.choices[1].roll.bonus = ['civil', 'civil', 'i_white']
  n.patrol_bad.tip = 'combatant'
  n.fallout_ok.text = ['a', 'b', ['c', '!split'], ['d', 'i_clothes']]
  n.sick.text = ['a', 'b', ['c', 'water,i_filter']]
  // пазарът: лаптопът
  n.barter.choices.push({ req: 'i_laptop', to: 'barter_laptop' })
  // зимата -> баба Ода (ако има семеен план)
  n.winter.choices = [{ req: 'code', to: 'baba1' }, { reqNot: 'code', to: 'final' }]
  // Нера след раздялата
  n.split.choices[0].to = 'mila1'
  // мобилизация
  n.mob_drill.choices[0].to = 'mob_smoke'
  n.mob_ok.choices[0].to = 'mob_prisoner'
  n.mob_bad.choices[0].to = 'mob_prisoner'
  // часове и грешки
  Object.entries(TIMES).forEach(([id, t]) => { if (n[id]) n[id].time = t })
  Object.entries(MISTAKES).forEach(([id, m]) => {
    Object.entries(m).forEach(([i, tip]) => { if (n[id] && n[id].choices[i]) n[id].choices[i].mistake = tip })
  })
}

// Въпроси за теста: съвет + индекс на верния отговор (текстовете са в i18n)
export const QUIZ = [
  { tip: 'h4am', c: 1 }, { tip: 'tourniquet', c: 0 }, { tip: 'shelling', c: 2 }, { tip: 'nuke', c: 1 },
  { tip: 'fallout', c: 0 }, { tip: 'fire8', c: 2 }, { tip: 'water', c: 1 }, { tip: 'civil', c: 0 },
  { tip: 'irregular', c: 2 }, { tip: 'hygiene', c: 1 }, { tip: 'decoy', c: 0 }, { tip: 'endo', c: 2 },
  { tip: 'pace', c: 1 }, { tip: 'mines', c: 0 }, { tip: 'weight', c: 2 }, { tip: 'smoke', c: 1 },
  { tip: 'barter', c: 0 }, { tip: 'group', c: 2 }
]
