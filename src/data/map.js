// Точки на картата (координати във viewBox 1000 x 640).
// Схематична карта: Калдора горе вляво, Тирна долу вдясно (~40 км). Всички места са измислени.
export const LOCS = {
  home: { x: 420, y: 250 },
  shop: { x: 445, y: 228 },
  station: { x: 300, y: 165 },
  lyulin: { x: 135, y: 185 },
  gas: { x: 462, y: 282 },
  ring: { x: 505, y: 205 },
  periphery: { x: 505, y: 335 },
  city_edge: { x: 470, y: 330 },
  hitch: { x: 545, y: 368 },
  militia: { x: 580, y: 392 },
  checkpoint: { x: 618, y: 412 },
  forest_edge: { x: 600, y: 445 },
  town: { x: 690, y: 440 },
  bridge: { x: 738, y: 478 },
  forest: { x: 650, y: 488 },
  river: { x: 704, y: 528 },
  camp: { x: 742, y: 552 },
  stranger: { x: 776, y: 548 },
  patrol: { x: 806, y: 522 },
  ridge: { x: 830, y: 512 },
  east: { x: 870, y: 500 },
  south: { x: 836, y: 584 },
  minefield: { x: 884, y: 560 },
  village: { x: 922, y: 592 },
  front: { x: 400, y: 52 },
  base: { x: 560, y: 96 }
}

// Планираният маршрут, показван в сцената с картата
export const PLANNED = ['forest', 'river', 'camp', 'ridge', 'minefield', 'village']

// 10 км ≈ 112 px
export const KM_PER_PX = 10 / 112

export function routeKm (keys) {
  let d = 0
  for (let i = 1; i < keys.length; i++) {
    const a = LOCS[keys[i - 1]], b = LOCS[keys[i]]
    if (a && b) d += Math.hypot(a.x - b.x, a.y - b.y)
  }
  return Math.round(d * KM_PER_PX)
}
