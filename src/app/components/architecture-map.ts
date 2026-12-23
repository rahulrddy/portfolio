import { Component, inject, signal } from '@angular/core';
import { PortfolioDataService } from '../services/portfolio-data.service';

@Component({
  selector: 'architecture-map',
  template: `
    <aside class="architecture" aria-label="Interactive engineering practice map" (pointermove)="spotlight($event)" (pointerleave)="reset($event)">
      <header class="map-header"><span><span class="map-dot"></span> INTERACTIVE / SYSTEM MAP</span><span>FIG. 01</span></header>
      <div class="map-diagram">
        <svg class="map-lines" viewBox="0 0 400 360" preserveAspectRatio="none" aria-hidden="true">
          <defs><pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="currentColor" stroke-opacity=".13" stroke-width=".65"/></pattern><radialGradient id="map-field"><stop offset="0" stop-color="currentColor" stop-opacity=".18"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>
          <rect width="400" height="360" fill="url(#map-grid)"/>
          <ellipse cx="200" cy="180" rx="150" ry="125" fill="url(#map-field)"/>
          <path d="M200 16V344M24 180H376M200 67 335 180 200 293 65 180Z" fill="none" stroke="currentColor" stroke-opacity=".23" stroke-width=".8" stroke-dasharray="3 5"/>
          <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path class="signal-path" [class.active]="activeLayer().id === 'interface'" d="M90 57H146L200 116"/>
            <path class="signal-path" [class.active]="activeLayer().id === 'service'" d="M310 57H254L200 116"/>
            <path class="signal-path" [class.active]="activeLayer().id === 'data'" d="M90 303H146L200 244"/>
            <path class="signal-path" [class.active]="activeLayer().id === 'delivery'" d="M310 303H254L200 244"/>
          </g>
          <g fill="currentColor" opacity=".7"><circle cx="146" cy="57" r="2.5"/><circle cx="254" cy="57" r="2.5"/><circle cx="146" cy="303" r="2.5"/><circle cx="254" cy="303" r="2.5"/></g>
          <g class="central-shape">
            <path d="M200 106 274 148 274 213 200 255 126 213 126 148Z" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="1"/>
            <path d="M200 119 262 155 262 205 200 241 138 205 138 155Z" fill="var(--surface-opaque)" stroke="currentColor" stroke-width="1.5"/>
            <path d="M200 119V181L262 205M138 155 200 181 262 155M200 181V241" fill="none" stroke="currentColor" stroke-opacity=".48" stroke-width="1"/>
            <path d="M157 162 199 137 241 162 241 200 199 224 157 200Z" fill="var(--bg)" stroke="currentColor" stroke-width="1.4"/>
            <path d="M174 196v-32l23-13 22 13v14l-20 12-25-14m25 14 20 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M174 164 197 177 219 164" fill="none" stroke="currentColor" stroke-opacity=".5"/>
            <circle cx="200" cy="106" r="3" fill="currentColor"/><circle cx="200" cy="255" r="3" fill="currentColor"/>
          </g>
          <g font-family="monospace" font-size="8" fill="currentColor" opacity=".7"><text x="18" y="174">X 0</text><text x="360" y="174">X 1</text><text x="207" y="13">Y 0</text><text x="207" y="350">Y 1</text></g>
        </svg>
        <div class="map-core-label" aria-hidden="true">USER EXPERIENCE<br><span>×</span> SYSTEMS</div>
        @for (layer of layers; track layer.id; let i = $index) {
          <button type="button" class="map-node" [class.is-active]="activeLayer().id === layer.id" [attr.aria-pressed]="activeLayer().id === layer.id" (pointerenter)="previewLayer($event, layer.id)" (click)="selectLayer(layer.id)">
            <span class="node-meta"><span>0{{ i + 1 }}</span><svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            <strong>{{ layer.label }}</strong><small>{{ layer.detail }}</small>
          </button>
        }
      </div>
      <div class="map-explainer" aria-live="polite">
        <div class="eyebrow">ACTIVE LAYER / {{ activeLayer().label }}</div>
        <p>{{ activeLayer().description }}</p>
        <div class="map-hint"><span aria-hidden="true">◈</span> Hover or tap a node to explore.</div>
      </div>
    </aside>
  `,
  styles: [`
    :host { display:block; min-width:0; }
    .architecture { --px:50%; --py:30%; --dx:0px; --dy:0px; position:relative; overflow:hidden; height:100%; display:flex; flex-direction:column; border:1px solid var(--line); background:radial-gradient(circle at var(--px) var(--py),var(--glow),transparent 52%), var(--raised); }
    .map-header { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:16px 20px; color:var(--subtle); font:500 .68rem var(--mono); border-bottom:1px solid var(--line); letter-spacing:.08em; }
    .map-dot { display:inline-block; width:7px; height:7px; margin-right:7px; background:var(--accent); border-radius:50%; }
    .map-diagram { position:relative; min-height:395px; flex:1 0 auto; color:var(--accent); isolation:isolate; }
    .map-lines { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
    .central-shape { transform:translate(var(--dx),var(--dy)); transition:transform .25s ease; }
    .signal-path { opacity:.27; transition:opacity .3s; }
    .signal-path.active { opacity:1; stroke-dasharray:8 5; animation:signal-flow 1.2s ease-out 2; }
    .map-core-label { position:absolute; z-index:1; top:65%; left:50%; transform:translateX(-50%); text-align:center; line-height:1.4; font:500 .65rem/1.4 var(--mono); color:var(--text); letter-spacing:.1em; white-space:nowrap; }
    .map-core-label span { color:var(--accent); }
    .map-node { position:absolute; z-index:2; display:flex; flex-direction:column; gap:5px; min-height:82px; width:43%; text-align:left; padding:10px 12px; border:1px solid var(--line); color:var(--text); background:var(--surface-opaque); cursor:pointer; transition:transform .2s ease,border-color .2s ease,background-color .2s; }
    .map-node:nth-of-type(1){left:6%;top:4.5%}.map-node:nth-of-type(2){right:6%;top:4.5%}.map-node:nth-of-type(3){left:6%;bottom:4.5%}.map-node:nth-of-type(4){right:6%;bottom:4.5%}
    .map-node:hover,.map-node:focus-visible { transform:translateY(-3px); border-color:var(--accent); }
    .map-node.is-active { border-color:var(--accent); box-shadow:inset 2px 0 var(--accent); background:linear-gradient(135deg,var(--glow),transparent 70%),var(--surface-opaque); }
    .node-meta { display:flex; justify-content:space-between; align-items:center; font:500 .67rem var(--mono); color:var(--accent); }
    .map-node strong { font-size:.88rem; font-weight:600; line-height:1.19; }
    .map-node small { font:400 .66rem/1.35 var(--mono); color:var(--muted); overflow-wrap:anywhere; }
    .map-explainer { display:flex; flex-direction:column; justify-content:center; min-height:155px; position:relative; border-top:1px solid var(--line); padding:21px; }
    .map-explainer p { margin:9px 0 0; font-size:.91rem; line-height:1.55; color:var(--muted); }
    .map-hint { color:var(--subtle); font-size:.72rem; margin-top:15px; }
    .map-hint span { color:var(--accent); }
    @keyframes signal-flow { from{stroke-dashoffset:40} to{stroke-dashoffset:0} }
    @media(max-width:520px){.map-diagram{min-height:342px}.map-node{min-height:79px;width:44%;padding:8px}.map-node:nth-of-type(odd){left:4%}.map-node:nth-of-type(even){right:4%}.map-node strong{font-size:.83rem}.map-node small{font-size:.62rem}.map-header{padding:13px}.map-core-label{top:66%;font-size:.59rem}.map-explainer{padding:17px}}
    @media(prefers-reduced-motion:reduce){.central-shape{transform:none}.signal-path.active{animation:none;stroke-dasharray:0}.map-node:hover{transform:none}}
  `]
})
export class ArchitectureMap {
  readonly layers = inject(PortfolioDataService).layers;
  readonly activeLayer = signal(this.layers[0]);
  selectLayer(id: string) {
    const layer = this.layers.find(item => item.id === id);
    if (layer) this.activeLayer.set(layer);
  }
  previewLayer(event: PointerEvent, id: string) {
    // Hover is a visual preview; the same control is fully operable by click or keyboard.
    if (event.pointerType === 'mouse') this.selectLayer(id);
  }
  spotlight(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = event.currentTarget as HTMLElement;
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--px', `${event.clientX - rect.left}px`);
    element.style.setProperty('--py', `${event.clientY - rect.top}px`);
    element.style.setProperty('--dx', `${((event.clientX - rect.left) / rect.width - .5) * 12}px`);
    element.style.setProperty('--dy', `${((event.clientY - rect.top) / rect.height - .5) * 12}px`);
  }
  reset(event: PointerEvent) {
    const element = event.currentTarget as HTMLElement;
    for (const key of ['--px', '--py', '--dx', '--dy']) element.style.removeProperty(key);
  }
}
