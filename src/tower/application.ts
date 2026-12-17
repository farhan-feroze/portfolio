import type { DrawPerson } from './people'
import type { Stage } from './stage'

type Point = [number, number]
type Leg = [starts: number, from: Point, to: Point, caption: string]

type Parts = {
  person: DrawPerson
  button: HTMLButtonElement
  caption: HTMLElement
  clearChoice: () => void
}

/** "Send an application": a tenant comes in and the form visits desk, cabinet and till. */
export function createApplication(stage: Stage, { person, button, caption, clearChoice }: Parts) {
  const r = stage.rect
  let sending = -1
  let step = -1

  // A tenant comes in from the rain; the form goes desk, cabinet, till.
  const LEG: Leg[] = [
    [1.2, [-38, 74], [-22, 68], 'At the front desk: checked.'],
    [2.2, [-22, 68], [-72, 48], 'In the cabinet: saved, with its history.'],
    [3.3, [-72, 48], [44, 66], 'At the till: fee confirmed, in test mode.'],
    [4.5, [44, 66], [44, 66], 'Received. Yours would get the same care.']
  ];

  const application = () => {
    if (sending < 0) return;
    const t = sending;
    const walk = Math.min(1, t / 1.2);
    const x = Math.round(-100 + 52 * walk);
    const step = walk < 1 ? Math.floor(stage.clock * 8) % 2 : 0;
    const hop = t > 4.5 && t < 5.3 && Math.floor(t * 8) % 2 ? 3 : 0;
    person(x, 98 - step - hop, '#3f6ea8', '#2f527d', '#3f6ea8', '#2a2f45');
    r(x, 63 - step - hop, 12, 3, '#3f6ea8'); r(x - 1, 66 - step - hop, 2, 8, '#3f6ea8');
    if (walk < 1) { r(x - 1, 70, 1, 2, '#aec4ff'); r(x + 13, 78, 1, 2, '#aec4ff'); }
    if (t < 1.2) { r(x + 10, 76, 6, 8, '#f2f2f0'); return; }
    const n = LEG.reduce((found, leg, i) => (t >= leg[0] ? i : found), 0);
    const [from, a, b] = LEG[n];
    const k = Math.min(1, (t - from) / 0.8);
    const px = a[0] + (b[0] - a[0]) * k, py = a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * 16;
    r(px - 1, py - 1, 9, 11, '#e9bc76'); r(px, py, 7, 9, '#f2f2f0'); r(px + 1, py + 2, 5, 1, '#5a5f73'); r(px + 1, py + 4, 4, 1, '#5a5f73'); r(px + 1, py + 6, 5, 1, '#5a5f73');
  };

  const advance = (dt: number) => {
    if (sending < 0) return;
    if (stage.level !== 2) { sending = -1; step = -1; button.disabled = false; button.textContent = 'Send an application'; return; }
    sending += dt;
    const n = LEG.reduce((found, leg, i) => (sending >= leg[0] ? i : found), -1);
    if (n !== step) {
      step = n;
      if (n >= 0) caption.textContent = LEG[n][3];
      if (n === 3) { button.disabled = false; button.textContent = 'Send another'; }
    }
  };

  const submit = () => {
    clearChoice();
    sending = stage.calm ? 9 : 0; step = -1;
    button.disabled = !stage.calm; button.textContent = 'Sending…';
    caption.textContent = 'Someone is coming in out of the rain…';
    advance(0);
  };

  return { draw: application, advance, submit, delivered: () => sending >= 4.5 }
}
