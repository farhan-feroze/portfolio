/**
 * Floors, top to bottom: 0 roof, 1 M.I Enterprises, 2 Porchlight Apply,
 * 3 Atelier Calce, 4 Oven to Orders, 5 the front door.
 */
export const LAST = 5

/** How far the roof sits above the place it was first drawn (the deck at y = 0). */
export const ROOF_DY = -96

/** Where the camera rests: roof, four floors, front door. */
export const FOCUS = [-134, -40, 56, 152, 248, 344]

/** Where feet stand on each of those. */
export const FLOOR = [-96, 2, 98, 194, 290, 392]

/** The top of a project floor's room, in art pixels. */
export const roomTop = (floor: number) => -88 + (floor - 1) * 96

/** Page colour behind each floor. */
export const TINT = ['#0b0e17', '#0b1f1d', '#0c1a18', '#1c1613', '#210f1a', '#121830']

/** What the developer says on each floor. */
export const SAY = [
  'Hi! Scroll and I will show you round.',
  'Careful. Everything in here has a label.',
  'The desk takes every form. Go on, send one.',
  'Mind the wet plaster.',
  'Fresh out of the oven: a headline.',
  'Come in, it is dry in here.',
]

type Spot = {
  floor: number
  label: string
  note: string
  /** x, y, width and height in art pixels. */
  box: [number, number, number, number]
}

/** The things in each room that can be tapped. */
export const SPOTS: Record<string, Spot> = {
  screen: { floor: 1, label: 'Interface', box: [10, -76, 66, 44], note: 'The screen on the wall: what a buyer sees first.' },
  chart: { floor: 1, label: 'Periodic table', box: [-42, -80, 46, 34], note: 'The wall chart: tap a tile and the site shows that product’s name, formula and kind.' },
  quote: { floor: 1, label: 'Quote form', box: [30, -22, 40, 26], note: 'The counter: a quote request goes out by email, or by WhatsApp.' },
  shelves: { floor: 1, label: 'Products', box: [-82, -50, 38, 54], note: 'The shelves: pharma, cosmetic and industrial chemicals, solvents and lubricants.' },
  interface: { floor: 2, label: 'Interface', box: [10, 22, 66, 44], note: 'The screen on the wall: what your customer sees and taps.' },
  api: { floor: 2, label: 'API', box: [-30, 70, 34, 28], note: 'The front desk: takes each application, checks it, passes it to staff.' },
  data: { floor: 2, label: 'Database', box: [-78, 46, 22, 52], note: 'The filing cabinet: every record kept, with its history.' },
  payments: { floor: 2, label: 'Payments', box: [34, 74, 30, 24], note: 'The till: nothing counts as paid until Stripe confirms it.' },
  motion: { floor: 3, label: 'Motion', box: [10, 118, 66, 44], note: 'Scroll fades and an entrance, calm when motion is turned off.' },
  structure: { floor: 3, label: 'Structure', box: [-34, 164, 46, 30], note: 'React and TypeScript, keyboard friendly.' },
  images: { floor: 3, label: 'Images', box: [-76, 122, 42, 36], note: 'Every picture resized and compressed to load fast.' },
  hook: { floor: 4, label: 'Hook', box: [10, 214, 66, 44], note: 'Names the problem in the first screen.' },
  argument: { floor: 4, label: 'Argument', box: [4, 260, 58, 30], note: 'Offer, price, guarantee and questions, in order.' },
  build: { floor: 4, label: 'Build', box: [-78, 248, 34, 42], note: 'A hand-written page with its own animation.' },
}
