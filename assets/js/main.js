const painel = document.querySelector('.principal');
const relogio = document.querySelector('.relogio');
const dial = document.querySelector('.dial');
const indicador = document.querySelector('.status');
const iniciar = document.querySelector('.iniciar');
const pausar = document.querySelector('.pausar');
const zerar = document.querySelector('.zerar');

let acumulado = 0;
let inicio = null;
let timer;

function formatarTempo(total) {
  return [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60]
    .map(valor => String(valor).padStart(2, '0')).join(':');
}

function atualizar() {
  const decorrido = inicio === null ? 0 : performance.now() - inicio;
  const segundos = Math.floor((acumulado + decorrido) / 1000);
  const texto = formatarTempo(segundos);
  if (relogio.textContent === texto) return;
  relogio.textContent = texto;
  dial.style.setProperty('--progress', `${(segundos % 60) * 6}deg`);
}

function estado(valor, texto) {
  painel.dataset.state = valor;
  indicador.textContent = texto;
  iniciar.disabled = valor === 'running';
  pausar.disabled = valor !== 'running';
  zerar.disabled = valor === 'ready';
}

function parar() {
  clearInterval(timer);
  inicio = null;
}

iniciar.addEventListener('click', () => {
  if (inicio !== null) return;
  inicio = performance.now();
  estado('running', 'Running');
  timer = setInterval(atualizar, 100);
  atualizar();
});

pausar.addEventListener('click', () => {
  if (inicio === null) return;
  acumulado += performance.now() - inicio;
  parar();
  estado('paused', 'Paused');
  atualizar();
});

zerar.addEventListener('click', () => {
  parar();
  acumulado = 0;
  estado('ready', 'Ready');
  atualizar();
});
