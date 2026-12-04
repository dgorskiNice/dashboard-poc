import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { GridStack } from 'gridstack';
import {
  GridstackComponent,
  NgGridStackOptions,
  NgGridStackWidget,
} from 'gridstack/dist/angular';
import { WidgetCardComponent } from './widgets/widget-card.component';
import { WIDGET_DEFS } from './widgets/registry';

// Maps the 'app-widget-card' selector to the Angular component for dynamic creation.
GridstackComponent.addComponentToSelectorType([WidgetCardComponent]);

const toWidget = (i: number, x?: number, y?: number): NgGridStackWidget => {
  const d = WIDGET_DEFS[i];
  return {
    x,
    y,
    w: d.w,
    h: d.h,
    selector: 'app-widget-card',
    input: { title: d.title, kind: d.kind },
  };
};

@Component({
  selector: 'app-gridstack-page',
  standalone: true,
  imports: [GridstackComponent],
  template: `
    <div class="toolbar">
      <label><input type="checkbox" checked (change)="toggleEdit($event)" /> Edit mode</label>
      <span class="palette">
        Drag onto grid:
        @for (d of defs; track d.title; let i = $index) {
          <span class="palette-item" (click)="add(i)">{{ d.title }}</span>
        }
      </span>
    </div>
    <div class="scroll"><gridstack [options]="options" (click)="onClick($event)" /></div>
  `,
  styles: `
    :host { display: block; }
    .toolbar { display: flex; gap: 24px; align-items: center; padding: 8px; font: 14px system-ui; }
    .palette-item { display: inline-block; margin-left: 8px; padding: 4px 10px; background: #ddf4ff;
      border: 1px dashed #54aeff; border-radius: 6px; cursor: grab; }
    .scroll { overflow-x: auto; }
    gridstack { display: block; flex: none; width: 48rem; min-height: 40rem; background: #f6f8fa; }
  `,
})
export class GridstackPageComponent implements AfterViewInit {
  @ViewChild(GridstackComponent) gridComp?: GridstackComponent;
  defs = WIDGET_DEFS;

  options: NgGridStackOptions = {
    column: 12,
    // 12 columns * 4rem = 48rem container, so each column is also 4rem wide
    cellHeight: '4rem',
    margin: 0,
    float: true,
    acceptWidgets: true,
    handle: '.drag-handle',
    minRow: 10,
    children: [toWidget(0, 0, 0), toWidget(1, 2, 0), toWidget(2, 0, 4)],
  };

  ngAfterViewInit() {
    GridStack.setupDragIn(
      '.palette-item',
      { appendTo: 'body', helper: 'clone' },
      WIDGET_DEFS.map((_, i) => toWidget(i)),
    );
  }

  // autoPosition: first free slot left to right, wrapping to the next row on the left
  add(i: number) {
    this.gridComp?.grid?.addWidget({ ...toWidget(i), autoPosition: true });
  }

  onClick(e: Event) {
    const btn = (e.target as HTMLElement).closest('.remove-btn');
    const item = btn?.closest('.grid-stack-item') as HTMLElement | null;
    if (item) this.gridComp?.grid?.removeWidget(item);
  }

  toggleEdit(e: Event) {
    this.gridComp?.grid?.setStatic(!(e.target as HTMLInputElement).checked);
  }
}
