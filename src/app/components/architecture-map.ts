import { Component, inject, signal } from '@angular/core';
import { PortfolioDataService } from '../services/portfolio-data.service';

@Component({
  selector: 'architecture-map',
  template: `
    <aside class="architecture" data-ambient aria-label="Interactive engineering practice map" (pointermove)="spotlight($event)" (pointerleave)="reset($event)">
      <header class="map-header"><span><span class="map-dot"></span> INTERACTIVE / SYSTEM MAP</span><span>FIG. 01</span></header>
      <div class="map-diagram">
        <svg class="map-lines" viewBox="0 0 400 360" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="currentColor" stroke-opacity=".09" stroke-width=".5"/></pattern>
            <radialGradient id="map-field"><stop offset="0" stop-color="#6498ff" stop-opacity=".28"/><stop offset="1" stop-color="#6498ff" stop-opacity="0"/></radialGradient>
            <linearGradient id="plane" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8eb6ff" stop-opacity=".5"/><stop offset=".54" stop-color="#567db6" stop-opacity=".26"/><stop offset="1" stop-color="#254467" stop-opacity=".1"/></linearGradient>
            <linearGradient id="plane-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d7eaff" stop-opacity=".58"/><stop offset=".42" stop-color="#7ba6f4" stop-opacity=".27"/><stop offset="1" stop-color="#355c9f" stop-opacity=".16"/></linearGradient>
            <linearGradient id="plane-service" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c3bbff" stop-opacity=".47"/><stop offset=".6" stop-color="#8074b8" stop-opacity=".22"/><stop offset="1" stop-color="#3f406d" stop-opacity=".1"/></linearGradient>
            <linearGradient id="plane-delivery" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a4e6d9" stop-opacity=".48"/><stop offset=".58" stop-color="#398b9a" stop-opacity=".2"/><stop offset="1" stop-color="#234657" stop-opacity=".12"/></linearGradient>
            <linearGradient id="plane-data" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f0c8a6" stop-opacity=".38"/><stop offset=".55" stop-color="#9f776b" stop-opacity=".17"/><stop offset="1" stop-color="#4e4a62" stop-opacity=".1"/></linearGradient>
            <linearGradient id="plane-edge" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#294568"/><stop offset=".5" stop-color="#16294b"/><stop offset="1" stop-color="#436385"/></linearGradient>
            <linearGradient id="etched-edge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c5dfff" stop-opacity=".9"/><stop offset=".5" stop-color="#78a9e5" stop-opacity=".48"/><stop offset="1" stop-color="#c7dcfb" stop-opacity=".75"/></linearGradient>
          </defs>
          <rect width="400" height="360" fill="url(#map-grid)"/>
          <ellipse cx="200" cy="180" rx="180" ry="160" fill="url(#map-field)"/>
          <g stroke="currentColor" fill="none" opacity=".16" stroke-width=".7"><ellipse cx="200" cy="180" rx="175" ry="87"/><ellipse cx="200" cy="180" rx="130" ry="60"/><circle cx="200" cy="180" r="145" stroke-dasharray="2 8"/><path d="M200 6V354M15 180H385M30 85 370 274M370 85 30 274" stroke-dasharray="3 5"/></g>
          <g [class.interacted]="interacted()" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path class="signal-path" [class.active]="activeLayer().id === 'interface'" d="M62 38H120L160 86"/>
            <path class="signal-path" [class.active]="activeLayer().id === 'service'" d="M338 38H280L240 116"/>
            <path class="signal-path" [class.active]="activeLayer().id === 'data'" d="M62 322H120L165 255"/>
            <path class="signal-path" [class.active]="activeLayer().id === 'delivery'" d="M338 322H280L240 220"/>
          </g>
          <!-- An original, conceptual exploded architecture assembly; not an employer diagram. -->
          <g class="ambient-stack"><g class="central-shape" fill="none" stroke="currentColor" stroke-linejoin="round">
            <g class="plate data-plate" [class.layer-focus]="activeLayer().id === 'data'"><path d="M200 196 326 246 200 303 74 246Z" fill="url(#plane-data)" stroke="#efc5a7" stroke-opacity=".72"/><path d="M74 246v13l126 58 126-58v-13l-126 57Z" fill="url(#plane-edge)" stroke-opacity=".64"/><path d="M124 245l76-33 76 33-76 34Z" fill="#1a3561" stroke-opacity=".7"/><ellipse cx="200" cy="245" rx="27" ry="12" fill="none"/><path d="M173 245v10c0 16 54 16 54 0v-10M173 250c0 16 54 16 54 0" fill="none" stroke-width="1.3"/><path d="M100 257l26-12m146 2 28 12" stroke-dasharray="3 4"/><path d="M195 298l5 2 5-2" stroke="#efc5a7" stroke-width="2"/></g>
            <g class="plate delivery-plate" [class.layer-focus]="activeLayer().id === 'delivery'"><path d="M200 143 326 195 200 252 74 195Z" fill="url(#plane-delivery)" stroke="#a6e2d6" stroke-opacity=".8"/><path d="M74 195v11l126 57 126-57v-11l-126 57Z" fill="url(#plane-edge)" stroke-opacity=".64"/><path d="M127 199 157 185 184 195 214 181 246 192 274 179" fill="none" stroke-width="1.7"/><g fill="#96c5ff" stroke="none"><circle cx="157" cy="185" r="4"/><circle cx="184" cy="195" r="4"/><circle cx="214" cy="181" r="4"/><circle cx="246" cy="192" r="4"/></g></g>
            <g class="plate service-plate" [class.layer-focus]="activeLayer().id === 'service'"><path d="M200 90 326 142 200 199 74 142Z" fill="url(#plane-service)" stroke="#c5bfff" stroke-opacity=".78"/><path d="M74 142v11l126 57 126-57v-11l-126 57Z" fill="url(#plane-edge)" stroke-opacity=".64"/><path d="M128 142l31-14 30 13-31 14ZM211 142l31-14 30 13-31 14ZM170 165l31-14 30 13-31 14Z" fill="#324e83" stroke-opacity=".8"/><path d="M159 155l42 11 41-11" fill="none" stroke="#c5bfff" stroke-dasharray="2 3"/><circle cx="201" cy="166" r="2.2" fill="#c5bfff" stroke="none"/></g>
            <g class="plate interface-plate" [class.layer-focus]="activeLayer().id === 'interface'"><path d="M200 18 326 70 200 127 74 70Z" fill="url(#plane-top)" stroke="url(#etched-edge)" stroke-opacity="1" stroke-width="1.6"/><path d="M74 70v11l126 57 126-57V70l-126 57Z" fill="url(#plane-edge)" stroke-opacity=".78"/><path d="M200 34 292 72 200 114 108 72Z" fill="#172c4b" stroke-opacity=".67"/><path d="M124 69l76-34 77 34-77 35Z" fill="#203d67" stroke-opacity=".7"/><path d="M145 72l55-25 57 25-57 26Z" fill="none" stroke-opacity=".8"/><path d="M151 75l22 10 23-10-13-6 22-10 25 11m-33 5 22 11" fill="none" stroke-width="2.5"/><path d="M116 73 200 112 284 73" stroke-opacity=".43"/><path d="M90 70 200 23 310 70 200 121Z" stroke="#c3deff" stroke-width=".65" stroke-opacity=".42" stroke-dasharray="2 5"/></g>
            <g fill="none" stroke-dasharray="3 6" opacity=".5"><path d="M74 81v165M326 81v165M200 138v165"/></g>
          </g></g>
          <!-- Low-frequency travelling signals, independent of pointer input. -->
          <g class="map-motion-signal" fill="#c1dcff" stroke="#82b9ff" stroke-width="1">
            <circle class="signal-orb signal-orb--one" cx="62" cy="38" r="3.2"/><circle class="signal-orb signal-orb--two" cx="338" cy="322" r="2.6"/><circle class="signal-orb signal-orb--three" cx="74" cy="81" r="2.4"/>
          </g>
          <g font-family="monospace" font-size="8" fill="currentColor" opacity=".8"><text x="22" y="25">LAYER / 01</text><text x="315" y="25">01 — 04</text><text x="22" y="344">CONCEPT / NOT TO SCALE</text><text x="311" y="344">RO—26</text></g>
        </svg>
        <div class="map-core-label" aria-hidden="true">THE ENGINEER’S<br><span>×</span> TOOLKIT</div>
      </div>
      <div class="map-controls" role="group" aria-label="Explore architectural layers">
        @for (layer of layers; track layer.id; let i = $index) {
          <button type="button" class="map-node" [attr.data-layer]="layer.id" [attr.data-label]="layer.label" [attr.data-description]="layer.description" [class.is-active]="activeLayer().id === layer.id" [attr.aria-pressed]="activeLayer().id === layer.id" (pointerenter)="previewLayer($event, layer.id)" (click)="selectLayer(layer.id)">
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
    .signal-path.active { opacity:1; stroke-dasharray:8 5; }
    .interacted .signal-path.active { animation:signal-flow 1.2s ease-out 2; }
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
    /* A focused blueprint stage rather than a grid of dashboard cards. */
    .architecture { background:radial-gradient(ellipse at var(--px) var(--py),#233e6a,transparent 70%),#0c1931; color:#e8f0ff; border-color:#38516f; --accent:#a9ceff; --line:#354d70; --text:#f4f7ff; --muted:#c5d4ed; --subtle:#b4c9ed; --surface-opaque:#13274b; --glow:#263e63; border-radius:18px; }
    .map-diagram { min-height:390px; flex:1 0 auto; aspect-ratio:400/360; }
    .map-core-label { top:75%; color:#d2e1ff; font-size:.64rem; }
    .map-controls { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1px; background:#354d70; border-block:1px solid #354d70; }
    .map-node { position:relative!important; inset:auto!important; width:auto; min-height:74px; border:0; border-radius:0; padding:10px 14px; background:#13274b; }
    .map-node:hover,.map-node:focus-visible { transform:none; background:#243e65; }
    .map-node.is-active { background:#263f66; box-shadow:inset 3px 0 #a9ceff; }
    .map-node strong { font-size:.84rem; }
    .map-node small { color:#c4d5ed; }
    .map-explainer { min-height:125px; padding:16px 20px; }
    .map-hint { margin-top:9px; }
    .plate { opacity:.82; transition:opacity .25s,transform .35s ease; transform-box:fill-box; }
    .plate.layer-focus { opacity:1; transform:translateY(-8px); }
    @media(max-width:520px) { .map-diagram { min-height:0; aspect-ratio:400/350; }.map-node { min-height:73px; }.map-explainer { min-height:118px; } }
    @media(prefers-reduced-motion:reduce) { .plate.layer-focus { transform:none; } }
    .ambient-stack { transform-box:fill-box; transform-origin:center; }
    .signal-orb { animation:signal-orbit-one 5.2s cubic-bezier(.4,0,.6,1) infinite; animation-play-state:paused; opacity:.65; }.signal-orb--two { animation-name:signal-orbit-two; animation-duration:6.8s; animation-delay:-2.2s; }.signal-orb--three { animation-name:signal-orbit-three; animation-duration:7.4s; animation-delay:-4s; }
    .architecture.is-running .signal-orb { animation-play-state:running; will-change:transform,opacity; }
    @keyframes signal-orbit-one { 0%{transform:translate(0,0);opacity:.25} 20%{opacity:1} 48%{transform:translate(58px,0);opacity:1} 82%{transform:translate(98px,48px);opacity:.9} 100%{transform:translate(98px,48px);opacity:0} }
    @keyframes signal-orbit-two { 0%{transform:translate(0,0);opacity:0} 14%{opacity:1} 43%{transform:translate(-58px,0);opacity:1} 90%,100%{transform:translate(-98px,-102px);opacity:0} }
    @keyframes signal-orbit-three { 0%{transform:translate(0,0);opacity:0} 18%{opacity:.9} 88%,100%{transform:translateY(164px);opacity:0} }
    @media(prefers-reduced-motion:reduce){.ambient-stack,.signal-orb{animation:none!important}.map-motion-signal{display:none}}
    /* Tactile precision: the private conceptual plate is a luminous inset drawing. */
    .architecture { border-color:#486386; border-radius:22px; background:radial-gradient(ellipse at var(--px) var(--py),#203b68,transparent 68%),linear-gradient(153deg,#162b4b,#0a172b 55%,#111f38); box-shadow:0 24px 58px #0003,inset 0 1px 0 #b2d1ff25; }
    .map-header { padding:15px 20px; background:linear-gradient(110deg,#1b3152,#142640); border-bottom-color:#4a618080; color:#c5d7ef; }
    .map-dot { background:#bbd9ff; box-shadow:0 0 0 3px #9ac5fa26; }
    .map-diagram { position:relative; margin:10px; min-height:360px; aspect-ratio:440/360; border:1px solid #8bb2e027; border-radius:13px; overflow:hidden; background:radial-gradient(ellipse at 50% 42%,#36598c66,transparent 69%),#0e1c34; }
    .map-diagram::before { content:''; position:absolute; pointer-events:none; inset:7px; border:1px solid #a8caed13; border-radius:8px; }
    .map-lines { inset:0; }.map-core-label { top:75.5%; }
    .map-controls { border-block:0; padding:0 10px 10px; gap:7px; background:transparent; }
    .map-node { border:1px solid #456182!important; border-radius:10px!important; background:linear-gradient(150deg,#233c61,#132746); min-height:72px; padding:10px 13px; }
    .map-node[data-layer="service"] { --node-ink:#d2caff; }.map-node[data-layer="interface"]{--node-ink:#badcff}.map-node[data-layer="data"]{--node-ink:#f0c9ae}.map-node[data-layer="delivery"]{--node-ink:#a7e6d8}
    .map-node .node-meta{color:var(--node-ink,#a9ceff)}.map-node.is-active { background:linear-gradient(130deg,#304e76,#1a3458); border-color:var(--node-ink,#a9ceff)!important; box-shadow:inset 3px 0 var(--node-ink,#a9ceff),0 4px 14px #0002; }
    .map-node:hover {border-color:var(--node-ink,#a9ceff)!important; background:#263f66}.map-explainer { border-top-color:#4b658380; background:linear-gradient(115deg,#152844,#0e1d34); padding:17px 20px 20px; min-height:120px; }
    .map-explainer .eyebrow{font-size:.74rem;color:#bbd8ff}.map-hint{font-size:.74rem;color:#bdd0ec}
    @media(max-width:520px){.map-header{padding:13px}.map-diagram{margin:7px;min-height:0;aspect-ratio:400/350}.map-controls{padding:0 7px 7px;gap:5px}.map-node{min-height:76px;padding:8px 10px}.map-explainer{padding:15px;min-height:118px}}
    @media(prefers-reduced-motion:reduce){.central-shape{transform:none}.interacted .signal-path.active{animation:none;stroke-dasharray:0}.map-node:hover{transform:none}}
  `]
})
export class ArchitectureMap {
  readonly layers = inject(PortfolioDataService).layers;
  readonly activeLayer = signal(this.layers[0]);
  readonly interacted = signal(false);
  selectLayer(id: string) {
    const layer = this.layers.find(item => item.id === id);
    if (layer) { this.interacted.set(true); this.activeLayer.set(layer); }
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
