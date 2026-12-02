/* index.html — script extraído.
   GSAP agora vem do node_modules (bundle Vite), exposto em window para o
   código legado abaixo continuar funcionando sem alterações. */
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
window.gsap = gsap;
window.ScrollTrigger = ScrollTrigger;

/* ============================================================
   POUSADA PARAÍSO TROPICAL — SITE PÚBLICO
   Todo o conteúdo é carregado do localStorage (chave abaixo).
   Dados ausentes caem nos DEFAULTS — o site nunca fica em branco.
   ============================================================ */

const STORAGE_KEY = 'paraiso_tropical_data';

/* ---------- DADOS PADRÃO ---------- */
const DEFAULTS = {
  geral: {
    nome: 'Pousada Paraíso Tropical',
    slogan: 'Onde o paraíso encontra o conforto.',
    descricaoCurta: 'Uma experiência única de hospedagem em meio às belezas naturais do litoral alagoano. Aproveite momentos inesquecíveis com conforto, tranquilidade e hospitalidade.',
    historia: 'Nascemos do desejo de oferecer mais do que uma estadia: um refúgio onde o tempo desacelera. Há mais de uma década, a Pousada Paraíso Tropical recebe viajantes de todo o mundo em Maragogi, unindo o charme da arquitetura litorânea à hospitalidade calorosa do povo alagoano. Cada detalhe — dos jardins tropicais ao café da manhã servido à beira da piscina — foi pensado para que você se sinta em casa, cercado pelo paraíso.',
    historia2: 'A poucos metros do mar, nossa pousada combina conforto contemporâneo com a simplicidade acolhedora do interior. Aqui, o dia começa com o som dos pássaros e termina com o pôr do sol dourado sobre as águas cristalinas de Maragogi.',
    logo: '',
    heroImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80',
    sobreImg: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
    sobreImg2: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80',
    endereco: 'Rua da Praia, 245 — Centro',
    cidade: 'Maragogi',
    estado: 'Alagoas',
    cep: '57955-000',
    telefone: '+55 (82) 3296-1000',
    whatsapp: '5582999999999',
    email: 'reservas@paraisotropical.com.br',
    mapsLink: 'https://www.google.com/maps/dir/?api=1&destination=Maragogi+Alagoas',
    mapsEmbed: 'https://www.openstreetmap.org/export/embed.html?bbox=-35.2560%2C-9.0300%2C-35.1900%2C-8.9900&layer=mapnik&marker=-9.0122%2C-35.2225',
    anosExperiencia: 12,
    hospedes: 8500,
    avaliacao: 4.9
  },
  aparencia: {
    corPrincipal: '#F7F5F0',
    corSecundaria: '#EDE9E0',
    corDestaque: '#A58B65',
    corVerde: '#536B59',
    corTexto: '#252923',
    fonteTitulo: 'Cormorant Garamond',
    fonteCorpo: 'Inter',
    heroBtn1: 'Conheça a pousada',
    heroBtn2: 'Faça sua reserva',
    heroVideo: 'assets/video/hero-1080.mp4',
    heroVideoSd: 'assets/video/hero-720.mp4',
    heroVideoLow: 'assets/video/hero-480.mp4',
    heroPoster: 'assets/video/hero-poster-1600.jpg',
    footDesc: 'Refúgio boutique em Maragogi, Alagoas. Conforto, natureza e hospitalidade em cada detalhe.'
  },
  redes: {
    whatsapp: '5582999999999',
    telefone: '+55 (82) 3296-1000',
    email: 'reservas@paraisotropical.com.br',
    instagram: 'https://instagram.com/paraisotropical',
    facebook: 'https://facebook.com/paraisotropical',
    tiktok: 'https://tiktok.com/@paraisotropical',
    maps: 'https://www.google.com/maps/dir/?api=1&destination=Maragogi+Alagoas',
    endereco: 'Rua da Praia, 245 — Centro, Maragogi — AL, 57955-000'
  },
  acomodacoes: [
    {
      id: 'a1',
      nome: 'Suíte Standard',
      descricao: 'Aconchegante e funcional, perfeita para casais que buscam simplicidade e conforto a poucos passos do mar.',
      preco: 'R$ 480',
      capacidade: 2,
      camas: 1,
      metragem: 24,
      comodidades: ['Ar-condicionado', 'Wi-Fi', 'TV', 'Frigobar', 'Banheiro privativo'],
      imagem: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
      galeria: [
        'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
      ],
      status: 'disponivel'
    },
    {
      id: 'a2',
      nome: 'Suíte Luxo',
      descricao: 'Ampla e iluminada, com varanda privativa e vista para o jardim tropical. Ideal para famílias pequenas.',
      preco: 'R$ 690',
      capacidade: 3,
      camas: 2,
      metragem: 32,
      comodidades: ['Ar-condicionado', 'Wi-Fi', 'TV', 'Frigobar', 'Banheiro privativo', 'Varanda'],
      imagem: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      galeria: [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80'
      ],
      status: 'disponivel'
    },
    {
      id: 'a3',
      nome: 'Suíte Premium com Vista para o Mar',
      descricao: 'Nosso espaço mais nobre: ampla varanda, vista panorâmica para o oceano e acabamentos em madeira natural.',
      preco: 'R$ 980',
      capacidade: 4,
      camas: 2,
      metragem: 45,
      comodidades: ['Ar-condicionado', 'Wi-Fi', 'TV', 'Frigobar', 'Banheiro privativo', 'Varanda', 'Vista para o mar'],
      imagem: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      galeria: [
        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80'
      ],
      status: 'disponivel'
    }
  ],
  comodidades: [
    { id: 'c1', icone: '🏊', nome: 'Piscina', descricao: 'Piscina externa com deck de madeira e espreguiçadeiras.', imagem: '' },
    { id: 'c2', icone: '☕', nome: 'Café da manhã', descricao: 'Buffet regional servido diariamente à beira da piscina.', imagem: '' },
    { id: 'c3', icone: '📶', nome: 'Wi-Fi gratuito', descricao: 'Conexão de alta velocidade em todas as áreas.', imagem: '' },
    { id: 'c4', icone: '🅿️', nome: 'Estacionamento', descricao: 'Estacionamento privativo gratuito para hóspedes.', imagem: '' },
    { id: 'c5', icone: '❄️', nome: 'Ar-condicionado', descricao: 'Climatização em todos os quartos e áreas comuns.', imagem: '' },
    { id: 'c6', icone: '🛎️', nome: 'Recepção', descricao: 'Atendimento 24 horas com concierge local.', imagem: '' },
    { id: 'c7', icone: '🌴', nome: 'Jardim tropical', descricao: 'Área verde com plantas nativas e espaços de descanso.', imagem: '' }
  ],
  experiencias: [
    {
      id: 'e1',
      nome: 'Piscinas Naturais de Maragogi',
      descricao: 'Navegue até as famosas galés, piscinas naturais de água cristalina formadas em alto-mar.',
      imagem: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80',
      info: 'Saídas diárias · duração de 2h · inclui snorkel',
      link: ''
    },
    {
      id: 'e2',
      nome: 'Passeio de Buggy',
      descricao: 'Aventura pelas praias desertas e coqueirais do litoral alagoano com guias locais.',
      imagem: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80',
      info: 'Meio dia · até 4 pessoas por veículo',
      link: ''
    },
    {
      id: 'e3',
      nome: 'Praias Paradisíacas',
      descricao: 'Conheça as praias de areia branca e mar turquesa que fizeram Maragogi ser chamada de Caribe brasileiro.',
      imagem: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
      info: 'Acesso a pé · a 300m da pousada',
      link: ''
    },
    {
      id: 'e4',
      nome: 'Gastronomia Regional',
      descricao: 'Saboreie frutos do mar frescos e pratos típicos alagoanos em restaurantes selecionados.',
      imagem: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
      info: 'Reservas com concierge · jantar',
      link: ''
    }
  ],
  galeria: [
    { id: 'g1', url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80', categoria: 'Pousada', legenda: 'Fachada ao entardecer', destaque: true },
    { id: 'g2', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80', categoria: 'Piscina', legenda: 'Piscina externa', destaque: false },
    { id: 'g3', url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80', categoria: 'Quartos', legenda: 'Suíte Standard', destaque: false },
    { id: 'g4', url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80', categoria: 'Restaurante', legenda: 'Restaurante à beira-piscina', destaque: false },
    { id: 'g5', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', categoria: 'Praias', legenda: 'Praia de Maragogi', destaque: true },
    { id: 'g6', url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80', categoria: 'Experiências', legenda: 'Piscinas naturais', destaque: false },
    { id: 'g7', url: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80', categoria: 'Pousada', legenda: 'Jardim tropical', destaque: false },
    { id: 'g8', url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80', categoria: 'Quartos', legenda: 'Suíte Luxo', destaque: false },
    { id: 'g9', url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80', categoria: 'Experiências', legenda: 'Passeio de barco', destaque: false }
  ],
  avaliacoes: [
    { id: 'r1', nome: 'Ana Beatriz M.', foto: '', nota: 5, comentario: 'Uma estadia impecável. O café da manhã é maravilhoso e a vista da suíte é de tirar o fôlego. Voltarei com certeza!', data: '2025-11-02' },
    { id: 'r2', nome: 'Carlos Eduardo', foto: '', nota: 5, comentario: 'Atendimento nota mil. A equipe nos ajudou com todos os passeios e a pousada é ainda mais bonita pessoalmente.', data: '2025-10-18' },
    { id: 'r3', nome: 'Juliana Prado', foto: '', nota: 4, comentario: 'Lugar tranquilo e acolhedor, ideal para descansar. A piscina é um espetáculo à parte.', data: '2025-09-27' },
    { id: 'r4', nome: 'Rafael Nogueira', foto: '', nota: 5, comentario: 'Cada detalhe foi pensado com carinho. Recomendo para casais que querem fugir da rotina.', data: '2025-08-14' },
    { id: 'r5', nome: 'Marina Costa', foto: '', nota: 5, comentario: 'Voltamos pela terceira vez e a experiência só melhora. O jardim e o silêncio são um presente.', data: '2025-07-05' }
  ]
};

/* ---------- UTILITÁRIOS ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);

/* Deep merge: base recebe dados salvos sem perder chaves padrão */
function mergeDeep(base, patch) {
  if (Array.isArray(patch)) return patch;
  if (!isObj(patch) || !isObj(base)) return patch === undefined ? base : patch;
  const out = { ...base };
  for (const k of Object.keys(patch)) {
    out[k] = mergeDeep(base[k], patch[k]);
  }
  return out;
}

/* Carrega dados: localStorage -> merge com DEFAULTS */
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const parsed = JSON.parse(raw);
    if (!isObj(parsed)) return structuredClone(DEFAULTS);
    return mergeDeep(structuredClone(DEFAULTS), parsed);
  } catch (e) {
    console.warn('Dados inválidos no localStorage, usando padrão.', e);
    return structuredClone(DEFAULTS);
  }
}

let DATA = loadData();

/* Fallback de imagem: se a URL falhar, aplica placeholder com gradiente */
const FALLBACK_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EDE9E0"/><stop offset="1" stop-color="#A58B65"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="50%" y="50%" font-family="Georgia" font-size="26" fill="#fff" text-anchor="middle">Imagem indisponível</text></svg>`
);
function imgWithFallback(url, alt = '', attrs = '') {
  return `<img src="${esc(url || FALLBACK_IMG)}" alt="${esc(alt)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'" ${attrs}>`;
}

/* ---------- TEMA ---------- */
function applyTheme() {
  const a = DATA.aparencia || {};
  const root = document.documentElement.style;
  if (a.corPrincipal) root.setProperty('--bg', a.corPrincipal);
  if (a.corSecundaria) root.setProperty('--bg2', a.corSecundaria);
  if (a.corDestaque) root.setProperty('--gold', a.corDestaque);
  if (a.corVerde) root.setProperty('--green', a.corVerde);
  if (a.corTexto) root.setProperty('--ink', a.corTexto);
  if (a.fonteTitulo) root.setProperty('--font-title', `'${a.fonteTitulo}', Georgia, serif`);
  if (a.fonteCorpo) root.setProperty('--font-body', `'${a.fonteCorpo}', system-ui, sans-serif`);
}

/* ---------- RENDER ---------- */
function renderNav() {
  const g = DATA.geral;
  const brandHtml = g.logo
    ? `<img src="${esc(g.logo)}" alt="${esc(g.nome)}" onerror="this.style.display='none'">`
    : `<span class="brand-mark">${esc((g.nome || 'P').trim().charAt(0).toUpperCase())}</span>`;
  const brandText = `<span class="brand-text">${esc(g.nome)}</span>`;
  const navBrand = $('#navBrand'); navBrand.innerHTML = brandHtml + brandText;
  const footBrand = $('#footBrand'); if (footBrand) footBrand.innerHTML = brandHtml + brandText;
  document.title = g.nome + ' — ' + (g.cidade || '') + ', ' + (g.estado || '');
}

/* ---------- VÍDEO DE FUNDO DO HERO ----------
   Regras: nunca compete com o carregamento inicial, nunca renderiza fora da
   viewport, nunca em save-data / prefers-reduced-motion. Falhou? Fica a imagem
   com Ken Burns. */
function initHeroVideo() {
  const v = $('#heroVideo'), media = $('#heroMedia');
  if (!v || !media || v.dataset.init === '1') return;
  v.dataset.init = '1';

  const a = DATA.aparencia || {};
  const hd = (a.heroVideo || '').trim();
  const poster = (a.heroPoster || '').trim();
  if (poster) v.setAttribute('poster', poster);
  if (!hd) return; // sem vídeo configurado: mantém apenas a imagem

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const conn = navigator.connection || {};
  const lowNet = conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || '');
  const small = window.matchMedia('(max-width: 900px), (pointer: coarse)').matches;
  const sd = (a.heroVideoSd || '').trim();
  const low = (a.heroVideoLow || '').trim();
  // Rung mais alto que a rede/tela aceita sem travar. Padrão: 1080p.
  const url = lowNet ? (low || sd || hd) : (small ? (sd || hd) : hd);

  let inView = true, started = false, dead = false;

  const die = () => {
    dead = true;
    media.classList.remove('video-on');
    try { v.pause(); } catch (e) {}
    v.removeAttribute('src');
    try { v.load(); } catch (e) {}
    v.style.display = 'none';
  };

  const play = () => {
    if (dead || document.hidden || !inView) return;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  };

  const start = () => {
    if (started || dead) return;
    if (reduce.matches) return;
    started = true;
    v.src = url;
    v.load();
  };

  v.addEventListener('loadeddata', () => {
    media.classList.add('video-on');
    play();
    // Rede de segurança: se a transição CSS não progredir (aba em segundo plano,
    // compositor parado), força a opacidade — o vídeo nunca fica invisível.
    setTimeout(() => {
      if (!dead && getComputedStyle(v).opacity === '0') v.style.opacity = '1';
    }, 2200);
  }, { once: true });
  v.addEventListener('playing', () => media.classList.add('video-on'));
  v.addEventListener('error', die, { once: true });
  v.addEventListener('stalled', () => { if (!v.readyState) die(); }, { once: true });

  // Só pausa/retoma por viewport e por visibilidade da aba.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(en => {
      inView = en[0].isIntersecting;
      if (inView) play(); else { try { v.pause(); } catch (e) {} }
    }, { threshold: 0.01 }).observe(media);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { try { v.pause(); } catch (e) {} } else play();
  });
  const onMotionPref = () => { if (reduce.matches) die(); };
  if (reduce.addEventListener) reduce.addEventListener('change', onMotionPref);

  // Dispara depois do load, num idle slot: o vídeo não rouba banda do LCP.
  const gate = () => {
    if (window.requestIdleCallback) requestIdleCallback(start, { timeout: 1500 });
    else setTimeout(start, 400);
  };
  if (document.readyState === 'complete') gate();
  else window.addEventListener('load', gate, { once: true });
}

function renderHero() {
  const g = DATA.geral, a = DATA.aparencia;
  $('#heroImg').src = g.heroImg || DEFAULTS.geral.heroImg;
  $('#heroImg').onerror = function () { this.onerror = null; this.src = DEFAULTS.geral.heroImg; };
  $('#heroCity').textContent = `${g.cidade || ''} · ${g.estado || ''} · Brasil`.replace(/^ · /, '');
  $('#heroTagline').textContent = g.slogan || '';
  $('#heroDesc').textContent = g.descricaoCurta || '';
  $('#heroBtn1').textContent = a.heroBtn1 || 'Conheça a pousada';
  $('#heroBtn2').textContent = a.heroBtn2 || 'Faça sua reserva';
  initHeroVideo();
  // Título letra por letra
  const title = g.nome || '';
  const el = $('#heroTitle');
  el.innerHTML = '';
  title.split('').forEach(ch => {
    const span = document.createElement('span');
    span.className = 'ch';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(span);
  });
  // Preloader com o nome
  const pre = $('#preName');
  pre.innerHTML = '';
  'PARAÍSO'.split('').forEach(ch => {
    const s = document.createElement('span'); s.textContent = ch; pre.appendChild(s);
  });
}

function renderAbout() {
  const g = DATA.geral;
  $('#aboutImgMain').src = g.sobreImg || DEFAULTS.geral.sobreImg;
  $('#aboutImgMain').onerror = function () { this.onerror = null; this.src = FALLBACK_IMG; };
  $('#aboutImgFloat').src = g.sobreImg2 || DEFAULTS.geral.sobreImg2;
  $('#aboutImgFloat').onerror = function () { this.onerror = null; this.src = FALLBACK_IMG; };
  $('#badgeYears').textContent = g.anosExperiencia || 12;
  $('#aboutText1').textContent = g.historia || '';
  $('#aboutText2').textContent = g.historia2 || '';
  const feats = [
    'Localização privilegiada a poucos metros do mar',
    'Hospitalidade alagoana autêntica',
    'Arquitetura integrada à natureza',
    'Experiências personalizadas para cada hóspede'
  ];
  $('#aboutFeats').innerHTML = feats.map(f => `<li>${esc(f)}</li>`).join('');
  // Stats
  const stats = $$('#aboutStats b');
  const vals = [g.anosExperiencia || 12, (DATA.acomodacoes || []).length || 24, g.hospedes || 8500, g.avaliacao || 4.9];
  stats.forEach((b, i) => {
    b.dataset.count = vals[i];
    if (i === 3) { b.dataset.decimals = '1'; b.dataset.suffix = '★'; }
    else if (i === 2) { b.dataset.suffix = '+'; }
  });
}

function renderRooms() {
  const grid = $('#roomsGrid');
  const rooms = DATA.acomodacoes || [];
  if (!rooms.length) {
    grid.innerHTML = `<p style="color:var(--muted)">Nenhuma acomodação cadastrada.</p>`;
    return;
  }
  grid.innerHTML = rooms.map((r, i) => {
    const available = (r.status || 'disponivel') !== 'indisponivel';
    const amen = (r.comodidades || []).slice(0, 5).map(a => `<span>${esc(a)}</span>`).join('');
    const hasGal = (r.galeria || []).length > 1;
    return `
      <article class="room-card reveal" data-id="${esc(r.id)}">
        <div class="room-media">
          ${imgWithFallback(r.imagem, r.nome)}
          <span class="room-tag ${available ? '' : 'unavailable'}">${available ? 'Disponível' : 'Indisponível'}</span>
          ${hasGal ? `<button class="room-gallery-btn" data-gal="${i}">Ver galeria (${r.galeria.length})</button>` : ''}
        </div>
        <div class="room-body">
          <h3>${esc(r.nome)}</h3>
          <p class="room-desc">${esc(r.descricao)}</p>
          <div class="room-specs">
            <span><svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>${esc(r.capacidade)} hóspedes</span>
            <span><svg viewBox="0 0 24 24"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20"/></svg>${esc(r.camas)} cama(s)</span>
            <span><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M9 21V9"/></svg>${esc(r.metragem)} m²</span>
          </div>
          <div class="room-amenities">${amen}</div>
          <div class="room-foot">
            <div class="room-price">${esc(r.preco || '—')}<small>por noite</small></div>
            <button class="btn btn-dark magnetic room-book" data-room="${esc(r.nome)}">Reservar agora</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

function renderFacilities() {
  const grid = $('#facGrid');
  const items = DATA.comodidades || [];
  grid.innerHTML = items.map(c => `
    <div class="fac-item reveal">
      <span class="fac-icon">${esc(c.icone || '✦')}</span>
      <h3>${esc(c.nome)}</h3>
      <p>${esc(c.descricao || '')}</p>
      ${c.imagem ? `<div class="fac-img">${imgWithFallback(c.imagem, c.nome)}</div>` : ''}
    </div>`).join('');
}

function renderExperiences() {
  const grid = $('#expGrid');
  const items = DATA.experiencias || [];
  grid.innerHTML = items.map((e, i) => `
    <article class="exp-card reveal" data-link="${esc(e.link || '')}">
      ${imgWithFallback(e.imagem, e.nome)}
      <div class="exp-body">
        <span class="exp-num">0${i + 1} — Experiência</span>
        <h3>${esc(e.nome)}</h3>
        <p>${esc(e.descricao)} ${e.info ? '· ' + esc(e.info) : ''}</p>
        <span class="exp-more">${e.link ? 'Saiba mais' : 'Descobrir'} <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
      </div>
    </article>`).join('');
  // Clique: se houver link, abre
  $$('#expGrid .exp-card').forEach(card => {
    card.addEventListener('click', () => {
      const link = card.dataset.link;
      if (link) window.open(link, '_blank', 'noopener');
    });
  });
}

/* Estado da galeria */
let galleryFilter = 'Todas';
function renderGalleryFilters() {
  const cats = ['Todas', ...Array.from(new Set((DATA.galeria || []).map(g => g.categoria).filter(Boolean)))];
  $('#galleryFilters').innerHTML = cats.map(c =>
    `<button class="filter-btn ${c === galleryFilter ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`
  ).join('');
  $$('#galleryFilters .filter-btn').forEach(b => {
    b.addEventListener('click', () => {
      galleryFilter = b.dataset.cat;
      renderGalleryFilters();
      renderGalleryGrid();
      animateGalleryItems();
      setupLightboxHandlers();
    });
  });
}
function currentGallery() {
  const all = DATA.galeria || [];
  return galleryFilter === 'Todas' ? all : all.filter(g => g.categoria === galleryFilter);
}
function renderGalleryGrid() {
  const grid = $('#galleryGrid');
  const items = currentGallery();
  if (!items.length) {
    grid.innerHTML = `<p style="color:var(--muted);text-align:center;grid-column:1/-1">Sem fotos nesta categoria.</p>`;
    return;
  }
  grid.innerHTML = items.map((g, i) => `
    <figure class="g-item reveal" data-index="${i}">
      ${imgWithFallback(g.url, g.legenda || g.categoria)}
      <figcaption class="g-cap"><span>${esc(g.legenda || '')}</span><small>${esc(g.categoria || '')}</small></figcaption>
    </figure>`).join('');
  $$('#galleryGrid .g-item').forEach(fig => {
    fig.addEventListener('click', () => openLightbox(parseInt(fig.dataset.index, 10)));
  });
}
function animateGalleryItems() {
  if (!window.gsap || reducedMotion()) return;
  gsap.fromTo('#galleryGrid .g-item',
    { opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' },
    { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 1, stagger: .07, ease: 'power3.out', overwrite: true });
}

/* Lightbox */
let lbIndex = 0;
function openLightbox(i) {
  tempGallery = null;
  const items = currentGallery();
  if (!items.length) return;
  lbIndex = (i + items.length) % items.length;
  const g = items[lbIndex];
  $('#lbImg').src = g.url;
  $('#lbImg').onerror = function () { this.onerror = null; this.src = FALLBACK_IMG; };
  $('#lbImg').alt = g.legenda || '';
  $('#lbCap').textContent = [g.legenda, g.categoria].filter(Boolean).join(' — ');
  $('#lbCount').textContent = `${lbIndex + 1} / ${items.length}`;
  $('#lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function setupLightboxHandlers() {
  $('#lbClose').onclick = closeLightbox;
  $('#lbPrev').onclick = () => lbStep(-1);
  $('#lbNext').onclick = () => lbStep(1);
}
$('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!$('#lightbox').classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbStep(-1);
  if (e.key === 'ArrowRight') lbStep(1);
});

function renderReviews() {
  const track = $('#revTrack');
  const items = DATA.avaliacoes || [];
  if (!items.length) {
    track.innerHTML = `<p style="color:var(--muted)">Sem depoimentos cadastrados.</p>`;
    return;
  }
  track.innerHTML = items.map(r => {
    const stars = '★'.repeat(Math.max(1, Math.min(5, parseInt(r.nota, 10) || 5))) + '☆'.repeat(5 - Math.max(1, Math.min(5, parseInt(r.nota, 10) || 5)));
    const inicial = esc((r.nome || '?').trim().charAt(0).toUpperCase());
    const avatar = r.foto
      ? imgWithFallback(r.foto, r.nome, 'class="rev-avatar"')
      : `<div class="rev-avatar">${inicial}</div>`;
    const dt = r.data ? new Date(r.data + 'T00:00:00').toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }) : '';
    return `
      <article class="rev-card">
        <div class="rev-stars">${stars}</div>
        <p class="rev-quote">${esc(r.comentario)}</p>
        <div class="rev-person">
          ${avatar}
          <div><b>${esc(r.nome)}</b><small>${esc(dt)}</small></div>
        </div>
      </article>`;
  }).join('');
  // seta navegação
  const scrollAmt = () => {
    const card = track.firstElementChild;
    return card ? card.getBoundingClientRect().width + 26 : 360;
  };
  $('#revPrev').onclick = () => track.scrollBy({ left: -scrollAmt(), behavior: 'smooth' });
  $('#revNext').onclick = () => track.scrollBy({ left: scrollAmt(), behavior: 'smooth' });
}

function renderLocation() {
  const g = DATA.geral;
  const addr = [g.endereco, g.cidade, g.estado, g.cep].filter(Boolean);
  $('#locAddress').innerHTML = `${esc(g.endereco || '')}<br>${esc(g.cidade || '')} — ${esc(g.estado || '')}${g.cep ? ', ' + esc(g.cep) : ''}<br>Brasil`;
  const refs = [
    { ic: '🏖️', t: 'Praia de Maragogi', d: '300 m · a pé' },
    { ic: '✈️', t: 'Aeroporto de Maceió (MCZ)', d: '125 km · ~2h de carro' },
    { ic: '🐠', t: 'Piscinas Naturais', d: '5 km · acesso por barco' },
    { ic: '🏙️', t: 'Centro de Maragogi', d: '800 m · caminhável' }
  ];
  $('#locList').innerHTML = refs.map(r => `<li><span class="ic">${r.ic}</span><div><b>${esc(r.t)}</b><small>${esc(r.d)}</small></div></li>`).join('');
  const route = g.mapsLink || 'https://www.google.com/maps/dir/?api=1&destination=Maragogi+Alagoas';
  $('#locRoute').href = route;
  $('#locMapBtn').href = route;
  $('#locMap').src = g.mapsEmbed || DEFAULTS.geral.mapsEmbed;
}

function renderBooking() {
  const g = DATA.geral, r = DATA.redes;
  const wa = (r.whatsapp || g.whatsapp || '').replace(/\D/g, '');
  $('#bookingContact').innerHTML = `
    <a class="bc-item" href="tel:${esc((r.telefone || '').replace(/\s/g, ''))}"><span class="ic">📞</span>${esc(r.telefone || g.telefone)}</a>
    <a class="bc-item" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener"><span class="ic">💬</span>WhatsApp · resposta rápida</a>
    <a class="bc-item" href="mailto:${esc(r.email || g.email)}"><span class="ic">✉️</span>${esc(r.email || g.email)}</a>
  `;
  // Select de acomodações
  const sel = $('#bkRoom');
  const prev = sel.value;
  sel.innerHTML = (DATA.acomodacoes || []).map(a => `<option value="${esc(a.nome)}">${esc(a.nome)}${a.preco ? ' — ' + esc(a.preco) + '/noite' : ''}</option>`).join('') || '<option value="">A combinar</option>';
  if (prev) sel.value = prev;
}

function renderFooter() {
  const g = DATA.geral, r = DATA.redes, a = DATA.aparencia;
  $('#footDesc').textContent = a.footDesc || g.descricaoCurta || '';
  // Sociais
  const socials = [
    { k: 'instagram', label: 'Instagram', svg: '<path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.4-.6.7-.8 1.2-.2.4-.3 1-.4 2.1C2.7 9.8 2.7 10.2 2.7 12s0 2.2.1 3.4c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.4.4.7.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.4.6-.7.8-1.2.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-3.4s0-2.2-.1-3.4c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 8.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zm6.3-8.3a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z"/>' },
    { k: 'facebook', label: 'Facebook', svg: '<path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/>' },
    { k: 'tiktok', label: 'TikTok', svg: '<path d="M16.6 5.8a4.7 4.7 0 0 1-1.1-3H13v11.3a2.7 2.7 0 1 1-1.9-2.6V8.4a5.7 5.7 0 1 0 4.9 5.7V9.3a7.5 7.5 0 0 0 4 1.2V7.6a4.6 4.6 0 0 1-3.4-1.8z"/>' }
  ];
  $('#footSocials').innerHTML = socials
    .filter(s => r[s.k])
    .map(s => `<a href="${esc(r[s.k])}" target="_blank" rel="noopener" aria-label="${s.label}"><svg viewBox="0 0 24 24">${s.svg}</svg></a>`)
    .join('');
  // Contato footer
  $('#footContact').innerHTML = `
    <li><span>📍</span><span>${esc(r.endereco || [g.endereco, g.cidade, g.estado].filter(Boolean).join(', '))}</span></li>
    <li><span>📞</span><a href="tel:${esc((r.telefone || '').replace(/\s/g, ''))}" class="link-line">${esc(r.telefone || g.telefone)}</a></li>
    <li><span>✉️</span><a href="mailto:${esc(r.email || g.email)}" class="link-line">${esc(r.email || g.email)}</a></li>
  `;
  $('#footCopy').textContent = `© ${new Date().getFullYear()} ${g.nome}. Todos os direitos reservados.`;
}

function renderWhatsAppFloat() {
  const wa = (DATA.redes.whatsapp || DATA.geral.whatsapp || '').replace(/\D/g, '');
  const a = $('#waFloat');
  a.href = wa ? `https://wa.me/${wa}` : '#reservas';
  if (!wa) a.target = '_self';
}

function renderAll() {
  applyTheme();
  renderNav();
  renderHero();
  renderAbout();
  renderRooms();
  renderFacilities();
  renderExperiences();
  renderGalleryFilters();
  renderGalleryGrid();
  renderReviews();
  renderLocation();
  renderBooking();
  renderFooter();
  renderWhatsAppFloat();
  setupLightboxHandlers();
  setupRoomButtons();
  injectBookingRoomFromCard();
}

/* ---------- INTERAÇÕES ---------- */
function setupRoomButtons() {
  $$('.room-card').forEach(card => {
    const img = card.querySelector('.room-media img');
    if (img) img.style.cursor = 'pointer';
  });
  $$('.room-gallery-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.gal, 10);
      openRoomGallery(idx);
    });
  });
  $$('.room-book').forEach(btn => {
    btn.addEventListener('click', () => {
      prefillRoom(btn.dataset.room);
    });
  });
}
function prefillRoom(name) {
  const sel = $('#bkRoom');
  if (sel) {
    const opt = Array.from(sel.options).find(o => o.value === name);
    if (opt) sel.value = name;
  }
  document.getElementById('reservas').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('#bkName').focus({ preventScroll: true }), 800);
}
/* Galeria da acomodação usa o mesmo lightbox com lista temporária */
let tempGallery = null;
function openRoomGallery(idx) {
  const room = (DATA.acomodacoes || [])[idx];
  if (!room || !(room.galeria || []).length) return;
  tempGallery = room.galeria.map((url, i) => ({ url, legenda: `${room.nome} — foto ${i + 1}`, categoria: 'Acomodação' }));
  lbIndex = 0;
  showTempLightbox(0);
}
function showTempLightbox(i) {
  if (!tempGallery) return;
  lbIndex = (i + tempGallery.length) % tempGallery.length;
  const g = tempGallery[lbIndex];
  $('#lbImg').src = g.url;
  $('#lbImg').onerror = function () { this.onerror = null; this.src = FALLBACK_IMG; };
  $('#lbCap').textContent = g.legenda;
  $('#lbCount').textContent = `${lbIndex + 1} / ${tempGallery.length}`;
  $('#lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
/* Substitui handlers para suportar galeria temporária */
function lbStep(d) {
  if (tempGallery) { showTempLightbox(lbIndex + d); return; }
  openLightbox(lbIndex + d);
}
function closeLightbox() {
  $('#lightbox').classList.remove('open');
  document.body.style.overflow = '';
  tempGallery = null;
}

/* Fallback se o clique na imagem do card abrir o lightbox */
function injectBookingRoomFromCard() {
  $$('.room-card').forEach(card => {
    const img = card.querySelector('.room-media img');
    const galBtn = card.querySelector('.room-gallery-btn');
    if (img && galBtn) {
      img.addEventListener('click', () => galBtn.click());
    }
  });
}

/* Menu mobile */
const mobileMenu = $('#mobileMenu');
$('#menuToggle').addEventListener('click', () => {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
  $$('#mobileMenu a').forEach((a, i) => a.style.transitionDelay = (i * 60) + 'ms');
});
function closeMobile() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
  $$('#mobileMenu a').forEach(a => a.style.transitionDelay = '0ms');
}
$('#mobileClose').addEventListener('click', closeMobile);
$$('#mobileMenu a').forEach(a => a.addEventListener('click', closeMobile));

/* Navbar scroll */
const nav = $('#nav');
function onScroll() {
  if (window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Form de reserva -> WhatsApp */
function validateBooking() {
  let ok = true;
  const fields = [
    { el: $('#bkName'), test: v => v.trim().length >= 2 },
    { el: $('#bkPhone'), test: v => v.replace(/\D/g, '').length >= 10 },
    { el: $('#bkEmail'), test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { el: $('#bkCheckin'), test: v => !!v },
    { el: $('#bkCheckout'), test: v => !!v }
  ];
  fields.forEach(f => {
    const wrap = f.el.closest('.form-field');
    if (f.test(f.el.value)) wrap.classList.remove('err');
    else { wrap.classList.add('err'); ok = false; }
  });
  // check-out > check-in
  const ci = $('#bkCheckin').value, co = $('#bkCheckout').value;
  if (ci && co && new Date(co) <= new Date(ci)) {
    $('#bkCheckout').closest('.form-field').classList.add('err');
    ok = false;
  }
  return ok;
}
$('#bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateBooking()) {
    const firstErr = $('.form-field.err input, .form-field.err select, .form-field.err textarea');
    if (firstErr) firstErr.focus();
    return;
  }
  const g = DATA.geral, r = DATA.redes;
  const wa = (r.whatsapp || g.whatsapp || '').replace(/\D/g, '');
  const fmt = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('pt-BR') : '—';
  const msg =
`*Solicitação de Reserva — ${g.nome}*

*Nome:* ${$('#bkName').value.trim()}
*Telefone:* ${$('#bkPhone').value.trim()}
*E-mail:* ${$('#bkEmail').value.trim()}
*Check-in:* ${fmt($('#bkCheckin').value)}
*Check-out:* ${fmt($('#bkCheckout').value)}
*Adultos:* ${$('#bkAdults').value}
*Crianças:* ${$('#bkKids').value}
*Acomodação:* ${$('#bkRoom').value || 'A combinar'}
${$('#bkMsg').value.trim() ? '*Mensagem:* ' + $('#bkMsg').value.trim() : ''}`;
  if (wa) {
    const url = `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');
    $('#formOk').classList.add('show');
  } else {
    // Sem número configurado: oferece e-mail
    window.location.href = `mailto:${r.email || g.email}?subject=${encodeURIComponent('Solicitação de reserva')}&body=${encodeURIComponent(msg)}`;
  }
});
/* Limpa erro ao digitar */
$$('#bookingForm input, #bookingForm select, #bookingForm textarea').forEach(el => {
  el.addEventListener('input', () => el.closest('.form-field')?.classList.remove('err'));
});

/* ---------- ANIMAÇÕES GSAP ---------- */
function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* Exibe todo o conteúdo sem animação. Também é o fallback de segurança
   quando rAF não dispara (aba em segundo plano, economia de energia,
   CDN bloqueada ou prefers-reduced-motion). */
function showAllFallback() {
  const pre = $('#preloader');
  if (pre) { pre.classList.add('done'); pre.style.display = 'none'; }
  $$('#heroTitle .ch').forEach(c => { c.style.transform = 'none'; c.style.opacity = '1'; });
  $$('.reveal').forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
  $$('#galleryGrid .g-item').forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
  // Resets da camada cinematográfica
  $$('.word-inner').forEach(w => { w.style.transform = 'none'; });
  $$('.pre-curtain, .pre-center').forEach(el => { el.style.transform = 'none'; el.style.opacity = '1'; });
  const heroContent = $('.hero-content'); if (heroContent) { heroContent.style.opacity = '1'; heroContent.style.transform = 'none'; }
  const heroMedia = $('.hero-media'); if (heroMedia) heroMedia.style.transform = 'none';
  const hv = $('#heroVideo');
  if (hv && hv.readyState > 0 && heroMedia) heroMedia.classList.add('video-on');
  const expSec = $('#experiencias'); if (expSec) expSec.classList.remove('horizontal-on');
  const expTrack = $('#expGrid'); if (expTrack) expTrack.style.transform = 'none';
  document.body.classList.remove('cur-on');
  $$('#aboutStats b').forEach(b => {
    const t = parseFloat(b.dataset.count) || 0;
    const dec = parseInt(b.dataset.decimals || '0', 10);
    const suf = b.dataset.suffix || '';
    b.textContent = (dec ? t.toFixed(dec) : Math.round(t).toLocaleString('pt-BR')) + suf;
  });
}

/* ---------- SPLIT DE TÍTULOS EM PALAVRAS MASCARADAS ---------- */
function splitWords(node) {
  Array.from(node.childNodes).forEach(child => {
    if (child.nodeType === 3) {
      if (!child.textContent.trim()) return;
      const frag = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach(part => {
        if (part === '') return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const mask = document.createElement('span');
        mask.className = 'word-mask';
        const inner = document.createElement('span');
        inner.className = 'word-inner';
        inner.textContent = part;
        mask.appendChild(inner);
        frag.appendChild(mask);
      });
      node.replaceChild(frag, child);
    } else if (child.nodeType === 1 && !child.classList.contains('word-mask')) {
      splitWords(child);
    }
  });
}
function splitTitles() {
  $$('.section-title').forEach(h => {
    if (h.dataset.split) return;
    splitWords(h);
    h.dataset.split = '1';
  });
}

/* ---------- CURSOR CUSTOMIZADO ---------- */
function initCursor() {
  if (!window.matchMedia('(pointer:fine)').matches) return;
  const dot = $('#cursorDot'), ring = $('#cursorRing');
  if (!dot || !ring) return;
  document.body.classList.add('cur-on');
  const rx = gsap.quickTo(ring, 'x', { duration: .4, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: .4, ease: 'power3' });
  const dx = gsap.quickTo(dot, 'x', { duration: .1, ease: 'power2' });
  const dy = gsap.quickTo(dot, 'y', { duration: .1, ease: 'power2' });
  window.addEventListener('mousemove', e => {
    rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
    gsap.to([dot, ring], { opacity: 1, duration: .3, overwrite: 'auto' });
  }, { passive: true });
  document.addEventListener('mouseover', e => {
    ring.classList.toggle('hover', !!e.target.closest('a,button,[data-cursor]'));
  });
  document.addEventListener('mouseleave', () => {
    gsap.to([dot, ring], { opacity: 0, duration: .2, overwrite: 'auto' });
  });
}

/* ---------- EXPERIÊNCIAS EM PIN HORIZONTAL ---------- */
function initHorizontalExperiences() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const sec = $('#experiencias');
    const track = $('#expGrid');
    if (!sec || !track) return;
    sec.classList.add('horizontal-on');
    void track.offsetWidth; // força reflow para medir a largura já em modo horizontal
    const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 60);
    gsap.to(track, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: sec,
        start: 'top top',
        end: () => '+=' + getDistance(),
        pin: true,
        scrub: .8,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });
    return () => {
      sec.classList.remove('horizontal-on');
      gsap.set(track, { clearProps: 'transform' });
    };
  });
}

/* ---------- REVEALS DE IMAGEM (CLIP) ---------- */
function initImageReveals() {
  $$('.room-media img, .exp-card img, .about-media .frame-main img, .fac-img img').forEach(img => {
    gsap.fromTo(img,
      { clipPath: 'inset(0 0 100% 0)' },
      {
        clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power4.out',
        scrollTrigger: { trigger: img, start: 'top 90%', once: true }
      });
  });
}

function initAnimations() {
  if (reducedMotion()) { showAllFallback(); return; }
  if (!window.gsap || !window.ScrollTrigger) { showAllFallback(); return; }
  gsap.registerPlugin(ScrollTrigger);

  splitTitles();
  initCursor();

  // ---- Preloader: letras + contador + cortina ----
  const counter = { v: 0 };
  const tl = gsap.timeline({ delay: .15 });
  tl.to('#preName span', { y: 0, opacity: 1, duration: .8, stagger: .055, ease: 'power3.out' }, 0)
    .to(counter, {
      v: 100, duration: 1.7, ease: 'power2.inOut',
      onUpdate: () => { const c = $('#preCount'); if (c) c.textContent = Math.round(counter.v); }
    }, 0)
    .to('.pre-center', { opacity: 0, y: -24, duration: .5, ease: 'power2.in' }, 1.75)
    .to('.pre-left', { xPercent: -101, duration: 1.05, ease: 'power4.inOut' }, 1.85)
    .to('.pre-right', { xPercent: 101, duration: 1.05, ease: 'power4.inOut' }, 1.85)
    .set('#preloader', { display: 'none' })
    // ---- Entrada do hero ----
    .to('#heroTitle .ch', { y: 0, opacity: 1, duration: 1, stagger: .04, ease: 'power4.out' }, '-=0.65')
    .from('.hero-eyebrow', { opacity: 0, y: 20, duration: .8 }, '-=0.55')
    .from('.hero-tagline', { opacity: 0, y: 24, duration: .8 }, '-=0.65')
    .from('.hero-desc', { opacity: 0, y: 24, duration: .8 }, '-=0.65')
    .from('.hero-actions .btn', { opacity: 0, y: 24, duration: .7, stagger: .12 }, '-=0.55')
    .from('.scroll-indicator', { opacity: 0, duration: .8 }, '-=0.4');

  // ---- Parallax do hero no scroll ----
  gsap.to('.hero-media', {
    yPercent: 20, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero-content', {
    y: -110, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.scroll-indicator', {
    opacity: 0, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: '25% top', scrub: true }
  });

  // ---- Reveal genérico ----
  $$('.reveal').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      });
  });

  // ---- Títulos palavra por palavra ----
  $$('.section-title .word-inner').forEach(w => {
    gsap.fromTo(w,
      { yPercent: 115 },
      {
        yPercent: 0, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: w.closest('.section-title'), start: 'top 88%', once: true }
      });
  });

  // ---- Reveals de imagem ----
  initImageReveals();

  // ---- Parallax editorial ----
  gsap.to('.about-media .frame-main img', {
    yPercent: -8, ease: 'none',
    scrollTrigger: { trigger: '#sobre', start: 'top bottom', end: 'bottom top', scrub: true }
  });
  gsap.to('.about-media .frame-float', {
    yPercent: 10, ease: 'none',
    scrollTrigger: { trigger: '#sobre', start: 'top bottom', end: 'bottom top', scrub: true }
  });
  gsap.to('.about-badge', {
    yPercent: -14, ease: 'none',
    scrollTrigger: { trigger: '#sobre', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // ---- Contadores ----
  $$('#aboutStats b').forEach(b => {
    const target = parseFloat(b.dataset.count) || 0;
    const dec = parseInt(b.dataset.decimals || '0', 10);
    const suffix = b.dataset.suffix || '';
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: b, start: 'top 90%', once: true,
      onEnter: () => {
        gsap.to(obj, {
          v: target, duration: 2.2, ease: 'power2.out',
          onUpdate: () => {
            b.textContent = (dec ? obj.v.toFixed(dec) : Math.round(obj.v).toLocaleString('pt-BR')) + suffix;
          }
        });
      }
    });
  });

  // ---- Galeria ----
  if ($$('#galleryGrid .g-item').length) {
    gsap.fromTo('#galleryGrid .g-item',
      { opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' },
      {
        opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.1, stagger: .07, ease: 'power3.out',
        scrollTrigger: { trigger: '#galleryGrid', start: 'top 85%' }
      });
  }

  // ---- Experiências em scroll horizontal ----
  initHorizontalExperiences();

  ScrollTrigger.refresh();
  // Recalcula quando as imagens/fontes terminam de carregar
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
}

/* Botões magnéticos (desktop) */
function initMagnetic() {
  if (reducedMotion() || window.innerWidth < 900) return;
  $$('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * .18}px, ${y * .28}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform .6s cubic-bezier(.22,.61,.36,1)';
    });
  });
}

/* ---------- PROGRESSO DE LEITURA ---------- */
function initProgress() {
  const bar = $('#progress');
  if (!bar) return;
  const update = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
    bar.style.transform = 'scaleX(' + p + ')';
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---------- LINK ATIVO NA NAVEGAÇÃO ---------- */
function initNavActive() {
  const links = $$('.nav-links a');
  const map = {};
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) map[href.slice(1)] = a;
  });
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(l => l.classList.remove('active'));
      const a = map[en.target.id];
      if (a) a.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach(id => {
    const sec = document.getElementById(id);
    if (sec) obs.observe(sec);
  });
}

/* ---------- BOOT ---------- */
window.addEventListener('DOMContentLoaded', () => {
  renderAll();
  initMagnetic();
  initProgress();
  initNavActive();

  // Sonda de rAF: se o navegador não estiver renderizando quadros,
  // aplica o fallback e evita que o preloader/h hero fiquem ocultos.
  let rafAlive = false;
  requestAnimationFrame(() => { rafAlive = true; });
  setTimeout(() => {
    if (!rafAlive) showAllFallback();
    else initAnimations();
  }, 200);

  // Watchdog final: nunca deixa o preloader preso na tela.
  setTimeout(() => {
    const p = $('#preloader');
    if (p && getComputedStyle(p).opacity !== '0') showAllFallback();
  }, 6500);

  // datas mínimas no form
  const today = new Date().toISOString().split('T')[0];
  $('#bkCheckin').min = today;
  $('#bkCheckout').min = today;
});

/* Recarrega o site quando os dados mudam em outra aba (admin) */
window.addEventListener('storage', e => {
  if (e.key === STORAGE_KEY) {
    // Recarrega para reconstruir o conteúdo e todas as animações sem duplicar ScrollTriggers.
    location.reload();
  }
});
