import { Component, Input } from '@angular/core';
import { BaseWidget } from 'gridstack/dist/angular';

export type WidgetKind = 'stat' | 'chart' | 'table';

@Component({
  selector: 'app-widget-card',
  standalone: true,
  template: `
    <div class="card">
      <header>
        <span class="drag-handle">⠿ {{ title }}</span>
        <button class="remove-btn" type="button" title="Remove">×</button>
      </header>
      <div class="body">
        @switch (kind) {
          @case ('stat') {
            <div class="stat">1 284<small>active users</small></div>
          }
          @case ('chart') {
            <div class="bars">
              @for (h of bars; track $index) {
                <i [style.height.%]="h"></i>
              }
            </div>
          }
          @case ('table') {
            <table>
              @for (r of rows; track r[0]) {
                <tr>
                  <td>{{ r[0] }}</td>
                  <td>{{ r[1] }}</td>
                  <td>{{ r[2] }}</td>
                </tr>
              }
            </table>
          }
        }
      </div>
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; }
    .card { box-sizing: border-box; margin: 4px; display: flex; flex-direction: column;
      background: #fff; border: 1px solid #d0d7de; border-radius: 8px; overflow: hidden;
      height: calc(100% - 8px); }
    header { display: flex; align-items: center; justify-content: space-between;
      background: #f6f8fa; border-bottom: 1px solid #d0d7de; font: 600 12px/1 system-ui; }
    .drag-handle { flex: 1; padding: 8px; cursor: grab; user-select: none; }
    .remove-btn { border: 0; background: none; font-size: 16px; padding: 0 8px; cursor: pointer; }
    .body { flex: 1; min-height: 0; padding: 8px; font: 12px system-ui; overflow: hidden; }
    .stat { font: 700 28px system-ui; display: flex; flex-direction: column; }
    .stat small { font: 12px system-ui; color: #57606a; }
    .bars { display: flex; align-items: flex-end; gap: 4px; height: 100%; }
    .bars i { flex: 1; background: #218bff; border-radius: 2px 2px 0 0; }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 3px 4px; border-bottom: 1px solid #eaeef2; }
  `,
})
export class WidgetCardComponent extends BaseWidget {
  @Input() title = '';
  @Input() kind: WidgetKind = 'stat';
  // gridstack's BaseWidget.deserialize() assigns 'input' values to these fields
  bars = [40, 65, 30, 80, 55, 90, 45, 70, 35, 60];
  rows = [
    ['#101', 'Alice', 'open'],
    ['#102', 'Bob', 'closed'],
    ['#103', 'Carol', 'open'],
    ['#104', 'Dan', 'review'],
  ];
}
