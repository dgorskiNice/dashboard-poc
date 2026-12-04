import { Component, signal } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import {
  DisplayGrid,
  GridsterComponent,
  GridsterConfig,
  GridsterItem,
  GridsterItemComponent,
  GridType,
} from 'angular-gridster2';
import { WidgetCardComponent } from './widgets/widget-card.component';
import { WIDGET_DEFS, WidgetDef } from './widgets/registry';

const COLS = 12;

interface DashItem extends GridsterItem {
  def: WidgetDef;
}

@Component({
  selector: 'app-gridster-page',
  standalone: true,
  imports: [GridsterComponent, GridsterItemComponent, NgComponentOutlet],
  template: `
    <div class="toolbar">
      <label><input type="checkbox" [checked]="edit()" (change)="toggleEdit()" /> Edit mode</label>
      <span class="palette">
        Drag onto grid:
        @for (d of defs; track d.title) {
          <span class="palette-item" draggable="true" (dragstart)="dragged = d" (click)="add(d)">{{ d.title }}</span>
        }
      </span>
    </div>
    <div class="scroll"><gridster [options]="options" (click)="onClick($event)">
      @for (item of items; track item) {
        <gridster-item [item]="item">
          <ng-container
            *ngComponentOutlet="card; inputs: { title: item.def.title, kind: item.def.kind }"
          />
        </gridster-item>
      }
    </gridster></div>
  `,
  styles: `
    :host { display: block; }
    .toolbar { display: flex; gap: 24px; align-items: center; padding: 8px; font: 14px system-ui; }
    .palette-item { display: inline-block; margin-left: 8px; padding: 4px 10px; background: #ddf4ff;
      border: 1px dashed #54aeff; border-radius: 6px; cursor: grab; }
    .scroll { overflow-x: auto; }
    gridster { flex: none; width: 48rem; height: 40rem; background: #f6f8fa; }
  `,
})
export class GridsterPageComponent {
  card = WidgetCardComponent;
  defs = WIDGET_DEFS;
  dragged: WidgetDef | null = null;
  edit = signal(true);

  items: DashItem[] = [
    { x: 0, y: 0, cols: 2, rows: 2, def: WIDGET_DEFS[0] },
    { x: 2, y: 0, cols: 3, rows: 4, def: WIDGET_DEFS[1] },
    { x: 0, y: 4, cols: 6, rows: 2, def: WIDGET_DEFS[2] },
  ];

  options: GridsterConfig = {
    gridType: GridType.Fixed,
    // 4rem at the default 16px root font size
    fixedColWidth: 64,
    fixedRowHeight: 64,
    margin: 0,
    outerMargin: false,
    minCols: COLS,
    maxCols: COLS,
    minRows: 10,
    maxRows: 100,
    displayGrid: DisplayGrid.Always,
    draggable: { enabled: true, dragHandleClass: 'drag-handle', ignoreContent: true },
    resizable: { enabled: true },
    pushItems: true,
    enableEmptyCellDrop: true,
    emptyCellDropCallback: (_e, item) => this.drop(item),
  };

  private drop(pos: GridsterItem) {
    if (!this.dragged) return;
    const d = this.dragged;
    this.dragged = null;
    // No room on the right of the drop cell: wrap to the left side of the next free row
    const fits = pos.x + d.w <= COLS && !this.collides(pos.x, pos.y, d.w, d.h);
    const spot = fits ? { x: pos.x, y: pos.y } : this.findFree(d.w, d.h, pos.y);
    this.items = [...this.items, { ...spot, cols: d.w, rows: d.h, def: d }];
  }

  add(d: WidgetDef) {
    this.items = [...this.items, { ...this.findFree(d.w, d.h), cols: d.w, rows: d.h, def: d }];
  }

  private collides(x: number, y: number, w: number, h: number) {
    return this.items.some(
      (i) => x < i.x + i.cols && x + w > i.x && y < i.y + i.rows && y + h > i.y,
    );
  }

  // Scans left to right, then top to bottom, starting at row fromY
  private findFree(w: number, h: number, fromY = 0) {
    for (let y = fromY; ; y++) {
      for (let x = 0; x + w <= COLS; x++) {
        if (!this.collides(x, y, w, h)) return { x, y };
      }
    }
  }

  onClick(e: Event) {
    const btn = (e.target as HTMLElement).closest('.remove-btn');
    const host = btn?.closest('gridster-item');
    if (!host) return;
    const items = Array.from(host.parentElement!.querySelectorAll('gridster-item'));
    this.items = this.items.filter((_, i) => i !== items.indexOf(host));
  }

  toggleEdit() {
    const on = !this.edit();
    this.edit.set(on);
    this.options.draggable!.enabled = on;
    this.options.resizable!.enabled = on;
    this.options.enableEmptyCellDrop = on;
    this.options.displayGrid = on ? DisplayGrid.Always : DisplayGrid.None;
    this.options.api?.optionsChanged?.();
  }
}
