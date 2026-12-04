import { Component, Input } from '@angular/core';

export type WidgetKind =
  | 'thermo' | 'switch' | 'add-device' | 'room' | 'awning' | 'temperature' | 'multimedia'
  | 'scenario-row' | 'heating' | 'energy' | 'favourites' | 'scenario-card' | 'strip-led'
  | 'rgb-light';

@Component({
  selector: 'app-widget-card',
  standalone: true,
  template: `
    <div class="card drag-handle" [class]="'k-' + kind">
      <button class="remove-btn" type="button" title="Remove">×</button>
      @switch (kind) {
        @case ('thermo') {
          <div class="tile">
            <div class="ring green">20<sup>°</sup></div>
            <b>qa thermo</b><small class="blue">Heat</small>
          </div>
        }
        @case ('switch') {
          <div class="tile">
            <div class="ico">⌂</div>
            <b>Multilevel switch</b><small class="blue">Off</small>
          </div>
        }
        @case ('add-device') {
          <div class="tile">
            <div class="plus">+</div>
            <b class="blue">Add device</b>
          </div>
        }
        @case ('room') {
          <div class="row">
            <div class="sq"></div>
            <div class="grow"><b>Room name</b><small>N° devices</small></div>
            <div class="right"><span>XX,X°C 🌡</span><span>XX% 💧</span></div>
          </div>
        }
        @case ('awning') {
          <div class="split">
            <div class="main"><span class="ico">▤</span><div><b>Awning</b><small>Room</small><small class="blue">Open, 54%</small></div></div>
            <div class="side"><button>⌃</button><button>⌄</button></div>
          </div>
        }
        @case ('temperature') {
          <div class="split">
            <div class="main"><span class="ico">🌡</span><div><b>Temperature</b><small>Room</small></div></div>
            <div class="side value"><b>22,2</b><small>°C</small></div>
          </div>
        }
        @case ('multimedia') {
          <div class="split">
            <div class="main"><span class="ico">🔈</span><div><b>Multimedia</b><small>Room</small><small class="blue">Playing</small></div></div>
            <div class="side"><button>❚❚</button><button>▶❚</button></div>
          </div>
        }
        @case ('scenario-row') {
          <div class="row">
            <div class="circle"></div>
            <div class="grow"><b>Scenario name</b><small>Scenario description...</small></div>
            <button class="play">▶</button>
          </div>
        }
        @case ('heating') {
          <div class="row">
            <div class="temp orange">22.0°</div>
            <div class="grow"><b>Heating zone #1</b><small>Next change: 23.0°, at 07:45 AM</small></div>
            <span class="muted">📅</span>
          </div>
        }
        @case ('energy') {
          <div class="energy">
            <div class="head"><div class="circle big"></div><div><b>Type</b><small>Description</small></div></div>
            <div class="line"><b>Today</b><span class="red">- 0.00 kWh</span></div>
            <div class="line"><b>Tomorrow</b><span class="green">+ 0.00 kWh</span></div>
            <div class="line"><b>20.10.2022</b><span class="muted">0.00 kWh</span></div>
          </div>
        }
        @case ('favourites') {
          <div class="empty">
            <div class="ico big">⬡</div>
            <b>Favourite devices</b>
            <small>Control your favourite devices here</small>
            <button class="cta">Add favourite devices</button>
          </div>
        }
        @case ('scenario-card') {
          <div class="scenarios">
            @for (n of [1, 2, 3, 4]; track n) {
              <div class="sc"><div class="circle big"></div><small>Scenario {{ n }}</small></div>
            }
          </div>
        }
        @case ('strip-led') {
          <div class="modal">
            <div class="head"><span class="ico">▰</span><div class="grow"><b>Strip LED</b><small>Room</small><small class="blue">On</small></div><span class="muted">6.5W ⋮</span><i class="x">×</i></div>
            <div class="onoff"><button>OFF</button><button>ON</button></div>
          </div>
        }
        @case ('rgb-light') {
          <div class="modal">
            <div class="head"><span class="ico bulb">💡</span><div class="grow"><b>Strip LED</b><small>Room</small><small class="blue">On, 54%</small></div><span class="muted">6.5W ⋮</span><i class="x">×</i></div>
            <div class="wheel"></div>
            <div class="bright"><small class="blue">BRIGHTNESS</small><small class="blue">54%</small></div>
            <div class="slider"><i></i></div>
            <div class="onoff"><button>OFF</button><button>ON</button></div>
          </div>
        }
      }
    </div>
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; font-family: Inter, system-ui, sans-serif; color: #1f2a44; }
    .card { position: relative; box-sizing: border-box; margin: 4px; height: calc(100% - 8px); overflow: hidden;
      background: #fff; border: 1px solid #e3e7ee; border-radius: 12px; box-shadow: 0 1px 4px #1f2a4414;
      cursor: grab; user-select: none; }
    .remove-btn { position: absolute; top: 2px; right: 4px; z-index: 2; border: 0; background: none;
      font-size: 16px; cursor: pointer; opacity: 0; color: #57606a; }
    .card:hover .remove-btn { opacity: 1; }
    b { font-size: 12px; } small { display: block; font-size: 10px; color: #8a94a6; }
    .blue { color: #2f5fb3; } .red { color: #c0392b; } .green { color: #1fa44f; } .orange { color: #e9822b; }
    .muted { color: #8a94a6; font-size: 11px; } .grow { flex: 1; min-width: 0; }
    .tile { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; text-align: center; }
    .ring { width: 44px; height: 44px; border-radius: 50%; border: 3px solid; display: grid; place-items: center; font-weight: 700; font-size: 14px; white-space: nowrap; }
    .ring sup { font-size: 8px; }
    .ring.green { border-color: #34c24a; }
    .ico { font-size: 26px; line-height: 1; } .ico.big { font-size: 34px; } .ico.bulb { border: 3px solid #8e44ad; border-radius: 50%; padding: 6px; font-size: 18px; }
    .plus { width: 24px; height: 24px; border-radius: 50%; background: #1f3a6b; color: #fff; display: grid; place-items: center; font-size: 18px; }
    .row { height: 100%; display: flex; align-items: center; gap: 10px; padding: 0 12px; }
    .sq { width: 40px; height: 40px; border-radius: 8px; background: #4b3a9c; flex: none; }
    .circle { width: 28px; height: 28px; border-radius: 50%; border: 2px solid #3b2f87; background: #c9c3e6; flex: none; }
    .circle.big { width: 40px; height: 40px; } .right { display: flex; flex-direction: column; text-align: right; font-size: 10px; color: #8a94a6; }
    .play { width: 32px; height: 32px; border-radius: 50%; border: 0; background: #f0f2f7; cursor: pointer; }
    .temp { font-weight: 700; font-size: 18px; width: 56px; }
    .split { height: 100%; display: flex; } .split .main { flex: 1; display: flex; align-items: center; gap: 8px; padding: 0 10px; }
    .side { width: 44px; background: #f1f4fa; border-left: 1px solid #e3e7ee; display: flex; flex-direction: column; }
    .side button { flex: 1; border: 0; background: none; cursor: pointer; } .side.value { align-items: center; justify-content: center; }
    .energy { padding: 12px 16px; } .head { display: flex; align-items: center; gap: 10px; padding-bottom: 8px; }
    .line { display: flex; justify-content: space-between; align-items: center; padding: 14px 6px; border-top: 1px solid #eceff4; font-size: 13px; }
    .empty { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 12px; text-align: center; }
    .cta { margin-top: 10px; width: 100%; padding: 10px; border: 0; border-radius: 8px; background: #1f2a44; color: #fff; font-weight: 600; cursor: pointer; }
    .scenarios { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 14px 10px; text-align: center; }
    .sc { display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .modal { padding: 10px; height: 100%; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px; }
    .modal .head { padding: 0; } .x { width: 26px; height: 26px; border-radius: 50%; background: #eef1f6; display: grid; place-items: center; font-style: normal; }
    .onoff { display: flex; border: 1px solid #dfe4ec; border-radius: 8px; overflow: hidden; margin-top: auto; }
    .onoff button { flex: 1; padding: 10px; border: 0; background: #fff; font-weight: 600; cursor: pointer; } .onoff button + button { border-left: 1px solid #dfe4ec; }
    .wheel { align-self: center; width: 150px; height: 150px; border-radius: 50%; background: linear-gradient(#d9f1fb, #f5e9b8 55%, #efc65b); }
    .bright { display: flex; justify-content: space-between; } .slider { height: 36px; border-radius: 8px; background: linear-gradient(90deg, #1f2a44 55%, #eef1f6 55%); }
  `,
})
export class WidgetCardComponent {
  @Input() title = '';
  @Input() kind: WidgetKind = 'thermo';
}
