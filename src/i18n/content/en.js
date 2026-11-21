// Content for "Your plan" and "Checklist" (English).
export default {
  plan: [
    { icon: 'cottage', page: 22, title: 'Where we go', hint: 'A shelter at least 40 km from the capital and military sites, reachable on foot in under 3 days, with water nearby.',
      fields: [['shelter', 'Shelter (address)', 'Village of ..., last house by the forest'], ['keys', 'Where the spare keys are', 'under the third stone, with the neighbour...']] },
    { icon: 'map', page: 21, title: 'Route without GPS', hint: 'A main and a backup route on a paper map. Avoid the big city exits.',
      fields: [['route1', 'Main route', 'Via ... to ..., we leave the car at ...', 1], ['route2', 'Backup route (on foot)', 'Through the forest above ..., along the river ...', 1], ['carRule', 'Fuel rule', 'Never below half a tank']] },
    { icon: 'diversity_3', page: 62, title: 'Meeting and contact', hint: 'The system must not depend on the mobile network. Change the code word as soon as an outsider hears it.',
      fields: [['meet', 'Meeting point', 'If we are separated, we go to ...'], ['code', 'Code word', 'For the family only'], ['hospital', 'Hospital and ward for messages', 'Endocrinology ward, ... hospital'], ['abroad', 'Two contacts in different countries', 'Name, country, phone', 1]] },
    { icon: 'child_care', page: 63, title: 'The children', hint: 'Who picks them up from school or kindergarten if the parents can\'t? A laminated card in their bag.',
      fields: [['pickup', 'Who picks up the kids and from where', '...', 1], ['kidsNote', 'What their card says', 'Names, address, phones of parents and relatives']] },
    { icon: 'elderly', page: 65, title: 'Relatives who won\'t leave', hint: 'Decide now, not while bombs fall: who stays with them, with what supplies, which neighbour helps.',
      fields: [['stay', 'Who and what we decide', 'Grandma stays in the basement with ..., with water and food for ...', 1]] },
    { icon: 'folder_shared', page: 26, title: 'Documents, money, medicine', hint: 'Scanned documents on a USB stick at the shelter. Money in several places. Medication for chronic conditions for 3 months.',
      fields: [['docs', 'Where the documents and copies are', '...'], ['money', 'Cash, currency, gold, split where', '...'], ['meds', 'Medication for 3 months (who, what)', '...', 1]] },
    { icon: 'groups', page: 106, title: 'People around us', hint: 'Groups survive. Who is a doctor, a mechanic, a hunter? Which neighbours will we keep watch with?',
      fields: [['people', 'Who we can rely on', 'Name, skill, phone', 1]] }
  ],
  lists: [
    { id: 'bag', title: 'Go-bag', icon: 'backpack', groups: [
      ['Valuables', ['Documents (in plastic)', 'Cash, in several places', 'Jewellery, gold', 'Stable foreign currency', 'Spare keys']],
      ['Water and food', ['Water bottle', 'Filter bottle or straw', 'Purification tablets', 'Metal mug', 'No-cook food for 3 days', 'Energy bars, chocolate', 'Flask of spirits']],
      ['First aid', ['Medication for chronic conditions', 'Tourniquet (in your pocket!)', 'Haemostatic dressing', 'Bandages and gauze', 'Painkillers', 'Antibiotics', 'Black marker', 'Rubber gloves']],
      ['Warmth and sleep', ['Foil blankets (2 per night)', 'Hat and gloves', 'Dry socks', 'Spare clothes in a vacuum bag', 'Rain poncho', 'Matches, lighter and fire steel']],
      ['Tools', ['Knife and a spare knife', 'Multi-tool', 'Pocket chainsaw', 'Paracord, 15 m rope', 'Duct tape', '120 L bin bags', 'Condoms (water, dry documents)']],
      ['Navigation and contact', ['Paper map of the region and country', 'Compass and ruler', 'Waterproof torch, head torch', 'Wind-up torch', 'Battery radio', 'Power bank', 'Whistle', 'Notebook and pencil']],
      ['Hygiene', ['Soap, toothbrush and paste', 'Wet and dry wipes', 'Hand sanitiser', 'Toilet paper', 'Pads and tampons', 'Razor and cream']]
    ] },
    { id: 'home', title: 'Home', icon: 'home', groups: [
      ['Food and water (a month minimum)', ['Bottled water', 'Filter jug and spare filters', 'Long-life food you actually eat', 'Tins', 'Flour, sugar, oil, salt', 'Powdered milk', 'Spices']],
      ['Equipment', ['Battery radio', 'Generator, battery or solar panel', 'Wide tape (for windows)', 'Expanding foam', 'Plastic sheeting', 'Buckets and water cans', 'Shovel and crowbar']],
      ['Hygiene', ['Laundry detergent', 'Disinfectants', 'Soap and shampoo', 'Masks', 'Manual hair clippers']],
      ['First aid', ['3 months of chronic medication', 'Antibiotics', 'Flu and fever medicine', 'Alcohol, iodine, antiseptic', 'Potassium iodide', 'Surgical needles and thread', 'Special medicine for the kids']]
    ] },
    { id: 'car', title: 'Car', icon: 'directions_car', groups: [
      ['Technical', ['Passed inspection', 'Starts first time', 'Fuel never below half', 'Spare fuel can', 'Oil and filters changed', 'Spare tyre']],
      ['In the boot', ['Siphon hose', 'White flag, white spray paint', 'Laminated "CHILDREN" signs', 'Blankets', 'Tent', 'Water and dry food', 'Go-bag', 'Snow chains, pump, tools']]
    ] }
  ]
}
