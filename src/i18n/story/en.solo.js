// Text variants when Aren is alone (separated from the family). Used instead of the base keys when the split flag is set.
export default {
  onfoot_start: {
    a: 'You leave the city on foot, past the last houses of the district. The key to the flat stayed with the soldiers.',
    c: 'The path is familiar. You walked it a month ago "on a hike" with the kids, who thought it was a game. You know where the first spring is.',
    d: 'You have no map. Only a direction: south-east, towards Tirna.',
    c_: ['Set off']
  },
  march: {
    c_: ['Plan on the map where to stop, about three hours before sunset', ['Walk through the night with your head torch, the faster the better', 'Darkness, roots, stones, and a light that is seen from far away.']]
  },
  river: { a: 'In the afternoon you reach a tributary of the Vetra. The water is muddy from the rain, up to your waist. In one place the river is narrow and fast, in another wide and shallow.',
    c_: [['Documents and phone in plastic, tie the rope to a tree and cross at the wide, shallow spot', 'Icy water, slippery stones.'], 'At the narrows, where the way is shortest', 'Walk along the bank looking for a bridge'] },
  camp: {
    b: 'Your bag holds foil blankets, one to lie on and one to wrap in. You stretch a rope between two pines and make a foil tent weighed down with stones.',
    c: 'No foil, no sleeping bag. Just a jacket and plastic bags.'
  },
  camp_bad: { a: 'The fire can be seen for kilometres. Around midnight you hear voices from the field. Three men with torches walk straight towards you.' },
  patrol: { c: 'They see a civilian. Tired, dirty, but a civilian.' },
  patrol_ok: { a: 'The officer checks the documents, looks at your hands, your boots, your face. "Civilian. Let him go."' },
  fallout_ok: { d: 'Spare clothes are in a vacuum bag in your backpack. Dry and clean.' },
  mine_ok: { a: 'You turn around and step in your own prints, slowly, as if on ice.' },
  mine_bad: { b: 'Your leg is whole. Almost. You crawl to the forest, then limp to the village, three whole hours.' },
  ev_fishing_ok: { a: 'Two trout baked in aluminium foil. You eat slowly and think Kai would say it\'s the tastiest thing in the world.' }
}
