:root {
  color-scheme: dark;
  --ink: #edf1e7;
  --muted: #a6b3a5;
  --accent: #e7ce78;
  --green: #b7d99b;
  --rim: #405044;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 16px;
  background-color: #0b1510;
  background-image: radial-gradient(ellipse at 50% 35%, #263c2a99, transparent 66%), linear-gradient(#8baf8d0a 1px, transparent 1px), linear-gradient(90deg, #8baf8d0a 1px, transparent 1px);
  background-size: 100% 100%, 40px 40px, 40px 40px;
  color: var(--ink);
  font-family: system-ui, sans-serif;
}
.principal {
  width: min(100%, 510px);
  padding: clamp(20px, 5vw, 36px);
  border: 1px solid var(--rim);
  border-radius: 26px;
  background: linear-gradient(150deg, #25382bd9, #101c17f5 70%);
  box-shadow: inset 0 1px 0 #e6f3cc19, 0 24px 70px #0006;
}
header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
h1 { margin: 0; font-size: clamp(.95rem, 4vw, 1.2rem); font-weight: 600; letter-spacing: -.035em; }
.status { display: flex; align-items: center; gap: 7px; margin: 0; color: var(--muted); font-size: .78rem; white-space: nowrap; }
.status::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
[data-state="running"] .status { color: var(--green); }
[data-state="paused"] .status { color: var(--accent); }
.dial {
  --progress: 0deg;
  --dial-color: var(--green);
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  width: min(100%, 346px);
  aspect-ratio: 1;
  margin: 34px auto;
  border: 1px solid #536554;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 25%, #2b4030, #101b16 68%);
  box-shadow: inset 0 0 28px #0004, 0 0 0 7px #09150e44;
}
.dial::before, .dial::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: -1;
}
.dial::before {
  inset: 10px;
  background: repeating-conic-gradient(from -1deg, #8ba28b 0deg 1.2deg, transparent 1.2deg 6deg);
  mask: radial-gradient(farthest-side, transparent calc(100% - 10px), #000 calc(100% - 9px));
  opacity: .65;
}
.dial::after {
  inset: 25px;
  background: conic-gradient(var(--dial-color) 0deg var(--progress), #63776642 var(--progress) 360deg);
  mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px));
}
[data-state="paused"] .dial { --dial-color: var(--accent); }
.display { width: 100%; text-align: center; padding: 28px; }
.relogio {
  margin: 0;
  color: var(--ink);
  font: 500 clamp(1.7rem, 6.8vw, 3.5rem)/1.15 ui-monospace, Consolas, monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: -.07em;
  overflow-wrap: anywhere;
}
[data-state="paused"] .relogio { color: var(--accent); }
.units { margin: 10px 0 0; color: var(--muted); font: .68rem ui-monospace, Consolas, monospace; letter-spacing: .18em; }
.botoes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
button {
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 5px;
  border: 1px solid #536454;
  border-radius: 12px;
  background: linear-gradient(#2e4434, #1b2b22);
  color: var(--ink);
  box-shadow: inset 0 1px 0 #f0f9d316, 0 4px 9px #0002;
  font: 600 .88rem system-ui, sans-serif;
  cursor: pointer;
  transition: filter 160ms, transform 160ms;
}
button svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.iniciar:enabled { background: linear-gradient(#c9e0ae, #a7c88e); border-color: #d4e8c1; color: #142719; }
.pausar:enabled { color: var(--accent); }
button:enabled:hover { filter: brightness(1.18); }
button:enabled:active { transform: scale(.97); }
button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
button:disabled { opacity: .46; cursor: default; }
@media (max-width: 360px) {
  button { gap: 3px; font-size: .78rem; }
  button svg { width: 14px; height: 14px; }
  .display { padding: 24px; }
}
@media (prefers-reduced-motion: reduce) { button { transition: none; } }
