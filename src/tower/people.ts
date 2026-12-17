import { FLOOR, LAST } from './layout'
import type { Stage } from './stage'

/** Small figures: the developer riding the lift, and the people at work. */
export function createPeople(stage: Stage) {
  const r = stage.rect

  const person = (x: number, y: number, coat: string, coat2: string, hair: string, legs: string) => {
    r(x + 2, y - 12, 3, 12, legs); r(x + 7, y - 12, 3, 12, legs); r(x + 1, y - 2, 4, 2, '#15131a'); r(x + 6, y - 2, 4, 2, '#15131a');
    r(x + 1, y - 24, 10, 13, coat); r(x + 1, y - 13, 10, 1, coat2);
    r(x + 2, y - 32, 8, 8, '#c98f68'); r(x + 1, y - 34, 10, 3, hair); r(x + 8, y - 31, 3, 5, hair);
    r(x + 3, y - 29, 1, 2, '#1c1412'); r(x + 6, y - 29, 1, 2, '#1c1412');
  };

  const liftY = () => {
    const i = Math.min(LAST - 1, Math.floor(stage.current));
    let f = Math.max(0, Math.min(1, (stage.current - i - 0.15) / 0.7));
    f = f * f * (3 - 2 * f);
    return FLOOR[i] + (FLOOR[i + 1] - FLOOR[i]) * f;
  };

  const lift = () => {
    if (!stage.away()) return;
    const y = Math.round(liftY()), x = 66;
    r(x + 8, y - 58, 1, 20, '#8d8f96');
    r(x, y - 38, 18, 38, '#57482f');
    r(x, y - 40, 18, 3, '#e9bc76'); r(x, y - 38, 1, 38, '#8d8f96'); r(x + 17, y - 38, 1, 38, '#8d8f96'); r(x, y, 18, 2, '#8d8f96');
    person(x + 3, y, '#17161c', '#0e0d12', '#1c1412', '#27304a');
    r(x + 4, y - 18, 2, 6, '#c98f68'); r(x + 12, y - 18, 1, 6, '#c98f68'); r(x + 7, y - 26, 3, 1, '#9a5f48');
    const still = Math.abs(stage.current - Math.round(stage.current)) < 0.1;
    if (still) { const w = stage.calm ? 0 : Math.floor(stage.clock * 4) % 2; r(x + 1, y - 23, 3, 3, '#17161c'); r(x - 1 - w, y - 30, 3, 8, '#c98f68'); r(x - 1 - w, y - 33, 3, 3, '#d9a078'); }
  };

  const workers = () => {
    // Chemist in a white coat, checking stock against a clipboard.
    const tick = stage.calm ? 0 : Math.floor(stage.clock * 2) % 2;
    person(-34, 2, '#f2f2f0', '#d9d9df', '#4a3524', '#2a2f45');
    r(-31, -28, 8, 3, '#3e8e7e'); r(-24, -20, 4, 3, '#f2f2f0'); r(-22, -19, 2, 2, '#c98f68');
    r(-21, -24, 7, 11, '#e9bc76'); r(-20, -23, 5, 9, '#f2f2f0'); r(-19, -21, 3, 1, '#5a5f73'); r(-19, -18, 3, 1, '#5a5f73');
    if (tick) r(-16, -24, 1, 3, '#d9452b');
    // Plasterer up the ladder.
    const sweep = stage.calm ? 0 : Math.round(Math.sin(stage.clock * 3) * 6);
    person(-11, 174, '#e6dccb', '#c7b299', '#6e4a30', '#6f6a66');
    r(-10, 139, 10, 3, '#f2f2f0');
    r(-17, 154 + sweep, 8, 3, '#e6dccb'); r(-19, 153 + sweep, 3, 4, '#c98f68'); r(-25, 150 + sweep, 6, 2, '#8d8f96'); r(-23, 152 + sweep, 2, 3, '#4a3b36');
    r(-30, 146 + sweep, 10, 3, '#f2f2f022');
    // Baker sliding loaves into the oven.
    const push = stage.calm ? 4 : Math.round((Math.sin(stage.clock * 2.2) + 1) * 5);
    person(-30, 290, '#f6ead7', '#d9c9ae', '#4a2b1c', '#4a3524');
    r(-30, 253, 12, 4, '#f2f2f0'); r(-28, 250, 8, 3, '#f2f2f0');
    r(-37 - push, 273, 14 + push, 2, '#b98a5a'); r(-46 - push, 271, 10, 4, '#d9b58a'); r(-44 - push, 268, 6, 3, '#c98a45');
    r(-31, 271, 5, 4, '#c98f68');
  };

  return { person, lift, workers }
}

export type DrawPerson = ReturnType<typeof createPeople>['person']
