/** Where the camera rests: roof, three floors, front door. */
export const FOCUS = [-38, 56, 152, 248, 344]

/** Where feet stand on each of those. */
export const FLOOR = [0, 98, 194, 290, 392]

/** Page colour behind each floor. */
export const TINT = ['#0b0e17', '#0c1a18', '#1c1613', '#210f1a', '#121830']

/** What the developer says on each floor. */
export const SAY = [
  'Hi! Scroll and I will show you round.',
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
  interface: { floor: 1, label: 'Interface', box: [10, 22, 66, 44], note: 'The screen on the wall: what your customer sees and taps.' },
  api: { floor: 1, label: 'API', box: [-30, 70, 34, 28], note: 'The front desk: takes each application, checks it, passes it to staff.' },
  data: { floor: 1, label: 'Database', box: [-78, 46, 22, 52], note: 'The filing cabinet: every record kept, with its history.' },
  payments: { floor: 1, label: 'Payments', box: [34, 74, 30, 24], note: 'The till: nothing counts as paid until Stripe confirms it.' },
  motion: { floor: 2, label: 'Motion', box: [10, 118, 66, 44], note: 'Scroll fades and an entrance, calm when motion is turned off.' },
  structure: { floor: 2, label: 'Structure', box: [-34, 164, 46, 30], note: 'React and TypeScript, keyboard friendly.' },
  images: { floor: 2, label: 'Images', box: [-76, 122, 42, 36], note: 'Every picture resized and compressed to load fast.' },
  hook: { floor: 3, label: 'Hook', box: [10, 214, 66, 44], note: 'Names the problem in the first screen.' },
  argument: { floor: 3, label: 'Argument', box: [4, 260, 58, 30], note: 'Offer, price, guarantee and questions, in order.' },
  build: { floor: 3, label: 'Build', box: [-78, 248, 34, 42], note: 'A hand-written page with its own animation.' },
}
