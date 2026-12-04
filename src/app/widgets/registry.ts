import { WidgetKind } from './widget-card.component';

export interface WidgetDef {
  kind: WidgetKind;
  title: string;
  w: number;
  h: number;
}

// Sizes are in grid units; 1 unit = 4rem x 4rem.
export const WIDGET_DEFS: WidgetDef[] = [
  { kind: 'thermo', title: 'Thermostat tile', w: 2, h: 2 },
  { kind: 'switch', title: 'Switch tile', w: 2, h: 2 },
  { kind: 'add-device', title: 'Add device tile', w: 2, h: 2 },
  { kind: 'room', title: 'Room row', w: 6, h: 1 },
  { kind: 'awning', title: 'Awning', w: 3, h: 1 },
  { kind: 'temperature', title: 'Temperature', w: 3, h: 1 },
  { kind: 'multimedia', title: 'Multimedia', w: 3, h: 1 },
  { kind: 'scenario-row', title: 'Scenario row', w: 6, h: 1 },
  { kind: 'heating', title: 'Heating zone', w: 6, h: 1 },
  { kind: 'energy', title: 'Energy card', w: 5, h: 4 },
  { kind: 'favourites', title: 'Favourite devices', w: 5, h: 4 },
  { kind: 'scenario-card', title: 'Scenario card', w: 6, h: 2 },
  { kind: 'strip-led', title: 'Strip LED (modal)', w: 4, h: 3 },
  { kind: 'rgb-light', title: 'RGB light (modal)', w: 4, h: 6 },
];

const idx = (kind: WidgetKind) => WIDGET_DEFS.findIndex((d) => d.kind === kind);

// [definition index, x, y]
export const DEFAULT_LAYOUT: [number, number, number][] = [
  [idx('thermo'), 0, 0],
  [idx('switch'), 2, 0],
  [idx('add-device'), 4, 0],
  [idx('awning'), 6, 0],
  [idx('temperature'), 9, 0],
  [idx('multimedia'), 6, 1],
  [idx('heating'), 0, 2],
  [idx('room'), 0, 3],
  [idx('scenario-card'), 6, 2],
  [idx('energy'), 0, 4],
  [idx('strip-led'), 5, 4],
  [idx('rgb-light'), 9, 4],
];
