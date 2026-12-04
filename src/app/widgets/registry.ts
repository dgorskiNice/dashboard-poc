import { WidgetKind } from './widget-card.component';

export interface WidgetDef {
  kind: WidgetKind;
  title: string;
  w: number;
  h: number;
}

// Sizes are in grid units; 1 unit = 4rem x 4rem.
export const WIDGET_DEFS: WidgetDef[] = [
  { kind: 'stat', title: 'Stat 2x2', w: 2, h: 2 },
  { kind: 'chart', title: 'Chart 3x4', w: 3, h: 4 },
  { kind: 'table', title: 'Table 6x2', w: 6, h: 2 },
];
