// Interface strings (vue-i18n). No @ { } | characters outside interpolations.
export default {
  meta: { title: 'Four in the Morning, a survival gamebook' },
  brand: 'Four in the Morning',
  nav: {
    menu: 'Menu', lang: 'Language',
    home: 'Cover', homeC: 'Start',
    play: 'Play', playC: 'Dice and choices',
    map: 'Map', mapC: 'The road from Kaldora to Tirna',
    handbook: 'Handbook', handbookC: 'Collected advice',
    plan: 'Your plan', planC: 'Family emergency plan',
    profile: 'Profile', profileC: 'Name, achievements, history',
    quiz: 'Quiz', quizC: 'Test what you learned',
    about: 'About', aboutC: 'Source and notes',
    quizLocked: 'Locked until {n}% of the story. Now: {p}%',
    check: 'Checklist', checkC: 'Go-bag, home, car',
  },
  stats: {
    hp: 'Health', sup: 'Supplies', calm: 'Composure',
    hpTip: 'At 0 the road ends.', supTip: 'Food, water, fuel, things to trade.', calmTip: '7 or more gives +1 to rolls, 2 or less is panic (-2).'
  },
  home: {
    kicker: 'A survival gamebook',
    title1: 'Four in the', title2: 'morning',
    lead: 'Nobody declares war. It starts at 4:03, while you sleep. You are Aren, a father of two in Kaldora. You have five evenings to prepare, two dice, a map, and decisions you cannot take back.',
    start: 'Start', cont: 'Continue', newGame: 'New game',
    f1t: 'Dice', f1x: 'Two six-sided dice plus bonuses from your preparation decide the risky moments.',
    f2t: 'Map', f2x: 'Follow your route from Tarven through Ostel and the forest to Tirna.',
    f3t: 'Lessons', f3x: '{n} pieces of advice from the handbook, woven into the story.',
    f4t: 'Your plan', f4x: 'The last page is yours: code word, route, meeting point, contacts.',
    how: 'How to play',
    h1: 'Read and choose. Some choices require preparation you made in peacetime.',
    h2: 'Risky choices mean rolling two dice. Preparation and composure give bonuses, panic gives a penalty.',
    h3: 'Protect your Health, Supplies and Composure. At zero health the road ends.',
    h4: 'Every piece of advice you meet goes into the Handbook. Your route is drawn on the Map.',
    h5: 'At the end, write your own family plan, the real one.',
    stats: '{nodes} scenes, {endings} endings, {tips} lessons'
  },
  game: {
    picked: 'Chosen: {n} / {max}',
    page: 'p. {p}',
    tipKicker: 'From the handbook',
    need: 'Needs: {x}',
    prepDone: 'Done, let\'s see if it\'s enough',
    prepMore: 'Choose {n} more',
    prepared: 'Prepared: {list}',
    nothing: 'Nothing prepared yet.',
    mapBtn: 'Map',
    good: 'Good ending', mixed: 'Bitter ending', bad: 'Bad ending',
    tips: 'Lessons: {n} / {total}', endings: 'Endings found: {n} / {total}', rolls: 'Rolls: {n}',
    nowYou: 'Now it\'s your turn. Like Aren, make a real plan for your own family.',
    toPlan: 'Your plan', toHandbook: 'Handbook', restart: 'Start over'
  },
  dice: {
    kicker: 'Roll the dice', need: 'You need {n} or more on two dice.',
    dice: 'Dice', total: 'Total', ok: 'Success', fail: 'Failure', roll: 'Roll', cont: 'Continue',
    calm: 'Cool head', panic: 'Panic'
  },
  handbook: {
    kicker: 'Handbook', title: 'Collected advice',
    intro: 'Every piece of advice you meet in the story unlocks here. Unlocked: {n} of {total}.',
    search: 'Search the advice', locked: 'Locked', foundIn: 'You will find it in "{ch}".',
    toGame: 'Back to the game', toPlan: 'Your plan'
  },
  map: {
    kicker: 'Map', title: 'From Tarven to Tirna',
    intro: 'A schematic map of the route. The red line is where you have been, the circle is where you are now, the star is the village. All places on the map are fictional.',
    where: 'You are at: {place}', visited: 'Places on your route', none: 'You haven\'t set off yet.',
    aria: 'Map of the route from Kaldora to Tirna',
    sofia: 'Kaldora', lyulin: 'Ormel', mladost: 'Tarven', vitosha: 'Korash', plana: 'Lir', iskar: 'Vetra',
    town: 'Ostel', village: 'Tirna', base: 'Military base', front: 'Front line', highway: 'Motorway',
    lake: 'Lake Sorel', v1: 'Viren', v2: 'Kalos', v3: 'Dorn', rail: 'railway', lgHighway: 'Motorway', lgRoad: 'Main road', lgRail: 'Railway', lgRoute: 'Your route', lgPlan: 'Planned route', lgBridge: 'Destroyed bridge',
    km: 'km', north: 'N', east: 'E', south: 'S', west: 'W',
    planned: 'Planned route: about {km} km. At {s} km/h that is about {h} hours of walking, not counting rests.'
  },
  plan: {
    kicker: 'Your page', title: 'Family emergency plan',
    intro: 'Aren had five evenings. You have this one. Fill in the plan with your family, copy it, print it, laminate the card with phone numbers and put it in the go-bags. It is saved only in this browser.',
    filled: 'Filled in: {n} / {total}', page: 'p. {p}',
    copy: 'Copy the plan', check: 'Check the go-bag', clear: 'Clear',
    clearTitle: 'Clear the plan?', clearMsg: 'All fields will be deleted from this browser.', cancel: 'Cancel', ok: 'Clear',
    copied: 'Plan copied. Paste it into a note or document and print it.', copyFail: 'The browser blocked copying. Select the fields by hand.',
    head: 'FAMILY EMERGENCY PLAN', asOf: 'Up to date as of {d}'
  },
  check: {
    kicker: 'Checklist', title: 'Are you ready?',
    intro: 'Based on the lists at the end of the book. Ticks are saved in this browser. Review the go-bag 2-4 times a year and change the clothes with the season.'
  },
  profile: {
    kicker: 'Profile', name: 'Your name', namePh: 'What should we call you?', since: 'Player since {d}',
    games: 'Games played', endings: 'Endings found', tips: 'Lessons collected', ach: 'Achievements',
    luck: 'Successful rolls ({n})', goodRate: 'Good endings',
    endingsTitle: 'Endings', endLocked: 'You haven\'t reached this ending yet.',
    achTitle: 'Achievements', history: 'Recent games', noRuns: 'No finished games yet.',
    runMeta: '{s} scenes, {m} min, {r} rolls',
    data: 'Your progress', dataHint: 'Everything is stored only in this browser. Copy your progress to move it to another device and paste it there with "Import".',
    export: 'Copy progress', import: 'Import', importHint: 'Paste the text you copied on the other device.',
    exported: 'Progress copied.', importBad: 'That text is not valid progress.',
    reset: 'Start fresh', resetTitle: 'Delete the profile?', resetMsg: 'Name, history, achievements, lessons and the current game will be deleted. Your plan and checklist stay.',
    rank0: 'Recruit', rank1: 'Prepared', rank2: 'Survivor', rank3: 'Pillar of the village', rank4: 'Veteran',
    hello: 'Welcome, {name}.'
  },
  ach: {
    first: { t: 'First ending', x: 'Reach any ending.' },
    together: { t: 'Together', x: 'Survive together in Tirna.' },
    quiet: { t: 'Not a single shot', x: 'Leave before the war starts.' },
    letter: { t: 'A letter', x: 'Mobilized, but with a contact plan.' },
    unscathed: { t: 'Not a scratch', x: 'A good ending with full health.' },
    medic: { t: 'Medic', x: 'Help the wounded man in the forest.' },
    pacifist: { t: 'Civilian to the end', x: 'A good ending without taking a weapon.' },
    scholar: { t: 'Diligent reader', x: 'Collect half of the lessons.' },
    librarian: { t: 'The whole handbook', x: 'Collect every lesson.' },
    allends: { t: 'Every road', x: 'Find every ending.' },
    dice: { t: 'Dice roller', x: 'Roll the dice 30 times.' },
    veteran: { t: 'Veteran', x: 'Finish 5 games.' },
    planner: { t: 'A real plan', x: 'Fill in at least 10 fields in "Your plan".' },
    packed: { t: 'Bag packed', x: 'Tick at least 30 items on the go-bag list.' },
    quiz: { t: 'Top of the class', x: 'Answer all 6 quiz questions correctly.' },
    packer: { t: 'Travel light', x: 'A good ending with a bag under 15 kg.' },
    hardcore: { t: 'No mercy', x: 'A good ending in hard mode.' },
    bilingual: { t: 'Bilingual', x: 'Play in both Bulgarian and English.' }
  },
  clock: { day: 'Day {d}', before: '{d} days before the war', at: '{d} · {t}' },
  pack: {
    weight: 'Weight: {kg} / {max} kg', over: 'Over the limit. A heavy bag will slow and exhaust you.', ok: 'Within the limit.',
    core: 'Essentials', extra: 'Extras', done: 'Close the bag', bag: 'Empty bag: {kg} kg'
  },
  recap: {
    title: 'Debrief', intro: 'What cost you dearly, and what the book says.',
    mistakes: 'Decisions the book advises against', choice: 'You chose: "{c}"',
    failed: 'Failed rolls and attempts', missing: 'Preparation you lacked',
    none: 'Not a single decision against the book\'s advice. Excellent.', good: 'Successful rolls and attempts: {n}',
    gameTq: 'The tourniquet', gameCamp: 'The camp plan'
  },
  family: { title: 'Family', you: 'You', mila: 'Nera', dara: 'Tali', niki: 'Kai', baba: 'Grandma Oda',
    with: 'with you', village: 'in the village', away: 'separated', city: 'in Ormel', unknown: 'no news', ok: 'fine', hurt: 'wounded', badly: 'badly wounded', sick: 'sick', sickF: 'sick', you_hurt: 'wounded' },
  tq: {
    title: 'The tourniquet', step1: 'The leg is bleeding above the knee. Tap where you put the tourniquet.',
    step2: 'Where do you write the time?', cheek: 'On her cheek', hand: 'On her hand', none: 'I\'ll remember it',
    zA: 'High on the thigh, near the groin', zB: 'Just above the wound', zC: 'Below the wound', zD: 'On the knee',
    okA: 'Correct: as high and as close to the body as possible.', okB: 'Acceptable, but the book says: as high as possible.',
    badC: 'Below the wound the tourniquet doesn\'t stop blood coming from the heart.', badD: 'A joint can\'t be compressed properly.',
    cheekOk: 'Any medic sees the cheek immediately.', cheekBad: 'The medic must know the time at once, and you may not be there.',
    result: 'Result', cont: 'Continue', wound: 'wound'
  },
  camp: {
    titleSolo: 'Where to stop', introSolo: 'You set off at 8:00, sunset is at 17:40. Stop about three hours before sunset. Speed: {s} km/h, a 30-minute rest every 2 hours.',
    title: 'Where to stop', intro: 'You set off at 8:00, sunset is at 17:40. Stop about three hours before sunset. Speed: {s} km/h, a 30-minute rest every 2 hours.',
    a: 'The stream at the forest edge', b: 'The open field past the forest', c: 'Deep in the forest, no water',
    dist: '{km} km, arriving around {h}', pick: 'Choose a camp site',
    okA: 'Water, cover, and arriving in time to build a shelter.', badB: 'Open field: visible from everywhere, and you arrive in the dark.',
    badC: 'Close, but no water. You will need it tomorrow.', cont: 'Continue'
  },
  quiz: {
    kicker: 'Test yourself', title: 'Handbook quiz', intro: '{n} questions from the book\'s advice. After each answer you see the explanation.',
    q: 'Question {i} of {n}', next: 'Next', finish: 'Result', again: 'New quiz',
    score: '{ok} of {n} correct', perfect: 'Excellent! You know the handbook.', good: 'Good. Review the advice you missed.', low: 'Plenty to learn. The handbook is open.',
    right: 'Correct', wrong: 'Wrong', page: 'p. {p}'
  },
  settings: {
    title: 'Settings', sound: 'Ambient sound', soundHint: 'Quiet ambience per scene: wind, rain, sirens, fire.',
    volume: 'Volume', tts: 'Read aloud', ttsHint: 'The voice depends on your browser.',
    font: 'Text size', contrast: 'High contrast', keys: 'Keys: 1-9 to choose, Enter for dice, R to read aloud.',
    read: 'Read', stop: 'Stop'
  },
  plan2: { print: 'Print' },
  about: {
    kicker: 'About', title: 'About the game',
    scenario: 'Scenario', note: 'The scenario is a product of the authors\' imagination. This game is not medical or military advice.',
    sourceT: 'Source of the advice', source: 'Advice based on "A Complete Guide to Surviving in Wartime. For Civilians and the Mobilized" by Nikolay Kostov, Sofia, 2022. The story, the characters and the places are fictional. Medical procedures are for orientation only and do not replace training or a doctor.',
    progressT: 'Your progress', progress: 'Furthest point in the story: {p}%. The quiz unlocks at {n}%.'
  },
  quizLock: { title: 'The quiz is locked', text: 'Get through at least {n}% of the story to unlock the quiz. You are at {p}%.', play: 'Back to the game' },
  progress: { label: 'Story progress', short: '{p}% of the story' },
  extra: {
    mute: 'Mute', unmute: 'Unmute', sfx: 'Sound effects', sfxHint: 'Very quiet sounds for choices, new scenes, new advice, dice and stat changes.',
    close: 'Close',
    hard: 'Hard mode', hardHint: 'For a new game: only 3 preparations, fewer supplies and -1 on every roll.',
    share: 'Share result', copied: 'Result copied.', achNew: 'New achievement: {a}',
    shareText: 'Four in the Morning: "{e}". Lessons: {tips}/{total}, bad decisions: {m}, season: {s}{h}.'
  },
  hub: { newer: 'A newer save of this game exists on another device.', reload: 'Load it', later: 'Later' }
}
