
const $ = selector => document.querySelector(selector);

const panel = $('.tempo');
const status = $('.status');

const start = $('#start');
const pause = $('#pause');
const reset = $('#reset');

const h = $('#h');
const m = $('#m');
const s = $('#s');

const fraction = $('.fraction');
const digits = $('.digits');
const arc = $('.arc');
const needle = $('.needle');
const ticks = $('#ticks');

const pad = n => String(n).padStart(2, '0');

let accumulated = 0;
let started = null;
let frame = 0;
let previousSecond = -1;

// Generate the 60 dial marks

for (let i = 0; i < 60; i++) {

    const angle = i * Math.PI / 30;
    const major = i % 5 === 0;
    const radius = major ? 184 : 190;

    const line = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'line'
    );

    const attributes = {
        x1: 220 + Math.sin(angle) * radius,
        y1: 220 - Math.cos(angle) * radius,
        x2: 220 + Math.sin(angle) * 199,
        y2: 220 - Math.cos(angle) * 199,
        stroke: major ? '#9aa98c' : '#53604b',
        'stroke-width': major ? 2 : 1,
        'stroke-linecap': 'round'
    };

    Object.entries(attributes).forEach(([key, value]) => {
        line.setAttribute(key, value);
    });

    ticks.append(line);
}

// Render the stopwatch

function render() {

    const elapsed = accumulated + (
        started === null
            ? 0
            : performance.now() - started
    );

    const total = Math.floor(elapsed / 1000);
    const progress = (elapsed / 1000) % 60;

    // Update the main display only when seconds change

    if (total !== previousSecond) {

        h.textContent = pad(Math.floor(total / 3600));
        m.textContent = pad(Math.floor(total / 60) % 60);
        s.textContent = pad(total % 60);

        digits.setAttribute(
            'aria-label',
            `${h.textContent} hours ` +
            `${m.textContent} minutes ` +
            `${s.textContent} seconds`
        );

        digits.style.fontSize = h.textContent.length > 2
            ? 'clamp(23px, 7vw, 48px)'
            : '';

        previousSecond = total;
    }

    // Hundredths of a second

    fraction.textContent =
        '.' + pad(Math.floor(elapsed / 10) % 100);

    // Smooth circular progress

    arc.setAttribute(
        'stroke-dasharray',
        `${progress} 60`
    );

    needle.setAttribute(
        'transform',
        `rotate(${progress * 6} 220 220)`
    );

    if (started !== null) {
        frame = requestAnimationFrame(render);
    }
}

// Interface state

function setState(state) {

    panel.dataset.state = state;

    status.textContent = {
        ready: 'Ready',
        running: 'Running',
        paused: 'Paused'
    }[state];

    start.disabled = state === 'running';
    pause.disabled = state !== 'running';
    reset.disabled = state === 'ready';

    start.querySelector('span').textContent =
        state === 'paused' ? 'Resume' : 'Start';
}

// Start or resume

function begin() {

    if (started !== null) return;

    started = performance.now();

    setState('running');
    render();
}

// Pause

function stop() {

    if (started === null) return;

    accumulated += performance.now() - started;
    started = null;

    cancelAnimationFrame(frame);

    setState('paused');
    render();
}

// Reset

function clear() {

    started = null;
    accumulated = 0;

    cancelAnimationFrame(frame);

    setState('ready');
    render();
}

// Button events

start.addEventListener('click', begin);
pause.addEventListener('click', stop);
reset.addEventListener('click', clear);

// Keyboard shortcuts

document.addEventListener('keydown', event => {

    if (
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.target.closest(
            'button, input, textarea, [contenteditable]'
        )
    ) return;

    if (event.code === 'Space') {

        event.preventDefault();

        started === null ? begin() : stop();

    } else if (event.key.toLowerCase() === 'r') {

        clear();
    }
});

// Initial render

render();
