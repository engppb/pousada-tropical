/* admin.html — script extraído. Sem dependências externas. */

/* ============================================================
   PAINEL ADMIN — LÓGICA
   ============================================================ */
const STORAGE_KEY = 'paraiso_tropical_data';
const SESSION_KEY = 'paraiso_admin_session';
const CREDENTIALS = { user: 'admin', pass: 'admin123' }; // demonstrativo — altere no código

/* ---------- DADOS PADRÃO (idênticos ao site público) ---------- */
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
    corPrincipal: '#F7F5F0', corSecundaria: '#EDE9E0', corDestaque: '#A58B65',
    corVerde: '#536B59', corTexto: '#252923',
    fonteTitulo: 'Cormorant Garamond', fonteCorpo: 'Inter',
    heroBtn1: 'Conheça a pousada', heroBtn2: 'Faça sua reserva',
    heroVideo: 'assets/video/hero-1080.mp4', heroVideoSd: 'assets/video/hero-720.mp4',
    heroVideoLow: 'assets/video/hero-480.mp4',
    heroPoster: 'assets/video/hero-poster-1600.jpg',
    footDesc: 'Refúgio boutique em Maragogi, Alagoas. Conforto, natureza e hospitalidade em cada detalhe.'
  },
  redes: {
    whatsapp: '5582999999999', telefone: '+55 (82) 3296-1000', email: 'reservas@paraisotropical.com.br',
    instagram: 'https://instagram.com/paraisotropical', facebook: 'https://facebook.com/paraisotropical',
    tiktok: 'https://tiktok.com/@paraisotropical',
    maps: 'https://www.google.com/maps/dir/?api=1&destination=Maragogi+Alagoas',
    endereco: 'Rua da Praia, 245 — Centro, Maragogi — AL, 57955-000'
  },
  acomodacoes: [
    { id:'a1', nome:'Suíte Standard', descricao:'Aconchegante e funcional, perfeita para casais que buscam simplicidade e conforto a poucos passos do mar.', preco:'R$ 480', capacidade:2, camas:1, metragem:24, comodidades:['Ar-condicionado','Wi-Fi','TV','Frigobar','Banheiro privativo'], imagem:'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80', galeria:['https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'], status:'disponivel' },
    { id:'a2', nome:'Suíte Luxo', descricao:'Ampla e iluminada, com varanda privativa e vista para o jardim tropical. Ideal para famílias pequenas.', preco:'R$ 690', capacidade:3, camas:2, metragem:32, comodidades:['Ar-condicionado','Wi-Fi','TV','Frigobar','Banheiro privativo','Varanda'], imagem:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80', galeria:['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80'], status:'disponivel' },
    { id:'a3', nome:'Suíte Premium com Vista para o Mar', descricao:'Nosso espaço mais nobre: ampla varanda, vista panorâmica para o oceano e acabamentos em madeira natural.', preco:'R$ 980', capacidade:4, camas:2, metragem:45, comodidades:['Ar-condicionado','Wi-Fi','TV','Frigobar','Banheiro privativo','Varanda','Vista para o mar'], imagem:'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80', galeria:['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80'], status:'disponivel' }
  ],
  comodidades: [
    { id:'c1', icone:'🏊', nome:'Piscina', descricao:'Piscina externa com deck de madeira e espreguiçadeiras.', imagem:'' },
    { id:'c2', icone:'☕', nome:'Café da manhã', descricao:'Buffet regional servido diariamente à beira da piscina.', imagem:'' },
    { id:'c3', icone:'📶', nome:'Wi-Fi gratuito', descricao:'Conexão de alta velocidade em todas as áreas.', imagem:'' },
    { id:'c4', icone:'🅿️', nome:'Estacionamento', descricao:'Estacionamento privativo gratuito para hóspedes.', imagem:'' },
    { id:'c5', icone:'❄️', nome:'Ar-condicionado', descricao:'Climatização em todos os quartos e áreas comuns.', imagem:'' },
    { id:'c6', icone:'🛎️', nome:'Recepção', descricao:'Atendimento 24 horas com concierge local.', imagem:'' },
    { id:'c7', icone:'🌴', nome:'Jardim tropical', descricao:'Área verde com plantas nativas e espaços de descanso.', imagem:'' }
  ],
  experiencias: [
    { id:'e1', nome:'Piscinas Naturais de Maragogi', descricao:'Navegue até as famosas galés, piscinas naturais de água cristalina formadas em alto-mar.', imagem:'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80', info:'Saídas diárias · duração de 2h · inclui snorkel', link:'' },
    { id:'e2', nome:'Passeio de Buggy', descricao:'Aventura pelas praias desertas e coqueirais do litoral alagoano com guias locais.', imagem:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80', info:'Meio dia · até 4 pessoas por veículo', link:'' },
    { id:'e3', nome:'Praias Paradisíacas', descricao:'Conheça as praias de areia branca e mar turquesa que fizeram Maragogi ser chamada de Caribe brasileiro.', imagem:'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80', info:'Acesso a pé · a 300m da pousada', link:'' },
    { id:'e4', nome:'Gastronomia Regional', descricao:'Saboreie frutos do mar frescos e pratos típicos alagoanos em restaurantes selecionados.', imagem:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80', info:'Reservas com concierge · jantar', link:'' }
  ],
  galeria: [
    { id:'g1', url:'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80', categoria:'Pousada', legenda:'Fachada ao entardecer', destaque:true },
    { id:'g2', url:'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80', categoria:'Piscina', legenda:'Piscina externa', destaque:false },
    { id:'g3', url:'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80', categoria:'Quartos', legenda:'Suíte Standard', destaque:false },
    { id:'g4', url:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80', categoria:'Restaurante', legenda:'Restaurante à beira-piscina', destaque:false },
    { id:'g5', url:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', categoria:'Praias', legenda:'Praia de Maragogi', destaque:true },
    { id:'g6', url:'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80', categoria:'Experiências', legenda:'Piscinas naturais', destaque:false },
    { id:'g7', url:'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80', categoria:'Pousada', legenda:'Jardim tropical', destaque:false },
    { id:'g8', url:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80', categoria:'Quartos', legenda:'Suíte Luxo', destaque:false },
    { id:'g9', url:'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80', categoria:'Experiências', legenda:'Passeio de barco', destaque:false }
  ],
  avaliacoes: [
    { id:'r1', nome:'Ana Beatriz M.', foto:'', nota:5, comentario:'Uma estadia impecável. O café da manhã é maravilhoso e a vista da suíte é de tirar o fôlego. Voltarei com certeza!', data:'2025-11-02' },
    { id:'r2', nome:'Carlos Eduardo', foto:'', nota:5, comentario:'Atendimento nota mil. A equipe nos ajudou com todos os passeios e a pousada é ainda mais bonita pessoalmente.', data:'2025-10-18' },
    { id:'r3', nome:'Juliana Prado', foto:'', nota:4, comentario:'Lugar tranquilo e acolhedor, ideal para descansar. A piscina é um espetáculo à parte.', data:'2025-09-27' },
    { id:'r4', nome:'Rafael Nogueira', foto:'', nota:5, comentario:'Cada detalhe foi pensado com carinho. Recomendo para casais que querem fugir da rotina.', data:'2025-08-14' },
    { id:'r5', nome:'Marina Costa', foto:'', nota:5, comentario:'Voltamos pela terceira vez e a experiência só melhora. O jardim e o silêncio são um presente.', data:'2025-07-05' }
  ]
};

/* ---------- UTIL ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const uid = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function mergeDeep(base, patch) {
  if (Array.isArray(patch)) return patch;
  if (!isObj(patch) || !isObj(base)) return patch === undefined ? base : patch;
  const out = { ...base };
  for (const k of Object.keys(patch)) out[k] = mergeDeep(base[k], patch[k]);
  return out;
}
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const parsed = JSON.parse(raw);
    if (!isObj(parsed)) return structuredClone(DEFAULTS);
    return mergeDeep(structuredClone(DEFAULTS), parsed);
  } catch (e) {
    console.warn('Dados inválidos, usando padrão.', e);
    return structuredClone(DEFAULTS);
  }
}

let STATE = loadData();
let currentTab = 'dashboard';
let dirty = false;

function getPath(obj, path) { return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj); }
function setPath(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) o = o[ks[i]];
  o[ks[ks.length - 1]] = val;
}

/* ---------- TOAST ---------- */
let toastTimer;
function toast(msg, type = 'ok') {
  const t = $('#toast');
  $('#toastMsg').textContent = msg;
  t.className = type;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ---------- AUTH ---------- */
function isLoggedIn() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')?.ok === true; } catch { return false; }
}
function showApp() {
  $('#loginScreen').classList.add('hidden');
  $('#app').classList.add('show');
  renderAll();
  goTab('dashboard');
}
$('#loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const u = $('#lgUser').value.trim();
  const p = $('#lgPass').value;
  if (u === CREDENTIALS.user && p === CREDENTIALS.pass) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ ok: true, user: u, at: Date.now() }));
    $('#loginErr').textContent = '';
    showApp();
  } else {
    $('#loginErr').textContent = 'Usuário ou senha incorretos.';
    $('#lgPass').value = '';
    $('#lgPass').focus();
  }
});
$('#btnLogout').addEventListener('click', () => {
  localStorage.removeItem(SESSION_KEY);
  location.reload();
});

/* ---------- NAVEGAÇÃO DE ABAS ---------- */
const TAB_META = {
  dashboard: ['Painel', 'Dashboard'],
  geral: ['Conteúdo', 'Informações gerais'],
  acomodacoes: ['Conteúdo', 'Acomodações'],
  estrutura: ['Conteúdo', 'Estrutura e comodidades'],
  experiencias: ['Conteúdo', 'Experiências'],
  galeria: ['Conteúdo', 'Galeria de fotos'],
  avaliacoes: ['Conteúdo', 'Avaliações'],
  contato: ['Configuração', 'Contato e redes sociais'],
  aparencia: ['Configuração', 'Aparência']
};
function goTab(tab) {
  currentTab = tab;
  $$('.sb-item[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tab));
  const meta = TAB_META[tab] || ['Painel', tab];
  $('#crumb').textContent = meta[0];
  $('#pageTitle').textContent = meta[1];
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
$('#sbNav').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]');
  if (b) goTab(b.dataset.tab);
});
$$('[data-goto]').forEach(b => b.addEventListener('click', () => goTab(b.dataset.goto)));

/* ---------- HELPERS DE FORM ---------- */
function inputField(label, path, value, type = 'text', attrs = '') {
  return `<div class="field"><label>${esc(label)}</label>
    <input type="${type}" data-path="${esc(path)}" value="${esc(value == null ? '' : value)}" ${attrs}></div>`;
}
function textareaField(label, path, value, rows = 3) {
  return `<div class="field full"><label>${esc(label)}</label>
    <textarea data-path="${esc(path)}" rows="${rows}">${esc(value || '')}</textarea></div>`;
}
function selectField(label, path, value, options) {
  const opts = options.map(o => `<option value="${esc(o)}" ${o === value ? 'selected' : ''}>${esc(o)}</option>`).join('');
  return `<div class="field"><label>${esc(label)}</label>
    <select data-path="${esc(path)}">${opts}</select></div>`;
}
function colorField(label, path, value) {
  return `<div class="field color-field">
    <div style="flex:1"><label style="display:block;margin-bottom:.4rem">${esc(label)}</label>
    <input type="text" data-path="${esc(path)}" value="${esc(value)}" style="width:100%"></div>
    <input type="color" data-color-target="${esc(path)}" value="${esc(value)}" aria-label="${esc(label)}">
  </div>`;
}

/* ---------- RENDER DASHBOARD ---------- */
function renderDashboard() {
  const g = STATE.geral;
  const stats = [
    { ic: '🛏', n: (STATE.acomodacoes || []).length, l: 'Acomodações' },
    { ic: '▣', n: (STATE.galeria || []).length, l: 'Fotos na galeria' },
    { ic: '★', n: (STATE.avaliacoes || []).length, l: 'Avaliações' },
    { ic: '🧭', n: (STATE.experiencias || []).length, l: 'Experiências' },
    { ic: '✦', n: (STATE.comodidades || []).length, l: 'Comodidades' }
  ];
  $('#dashStats').innerHTML = stats.map(s =>
    `<div class="stat-card"><span class="ic">${s.ic}</span><b>${s.n}</b><span>${s.l}</span></div>`).join('');
  $('#dashInfo').innerHTML = [
    ['Nome', g.nome], ['Cidade / Estado', `${g.cidade} — ${g.estado}`],
    ['Telefone', g.telefone], ['WhatsApp', g.whatsapp],
    ['E-mail', g.email], ['Slogan', g.slogan],
    ['Anos de experiência', g.anosExperiencia], ['Avaliação média', g.avaliacao + ' ★']
  ].map(([k, v]) => `<div class="info-cell"><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('');
}

/* ---------- RENDER GERAL ---------- */
function renderGeral() {
  const g = STATE.geral;
  $('#panel-geral').innerHTML = `
    <div class="card">
      <div class="card-head"><div><h3>Identidade</h3><p>Nome, slogan e apresentação da pousada.</p></div></div>
      <div class="grid-2">
        ${inputField('Nome da pousada', 'geral.nome', g.nome)}
        ${inputField('Slogan', 'geral.slogan', g.slogan)}
        ${textareaField('Descrição curta (hero e rodapé)', 'geral.descricaoCurta', g.descricaoCurta, 3)}
        ${textareaField('História da pousada (parágrafo 1)', 'geral.historia', g.historia, 4)}
        ${textareaField('História — parágrafo 2', 'geral.historia2', g.historia2, 3)}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div><h3>Imagens</h3><p>URLs de logo e fotografias principais.</p></div></div>
      <div class="grid-2">
        ${inputField('Logo (URL)', 'geral.logo', g.logo)}
        ${inputField('Imagem principal do Hero (URL)', 'geral.heroImg', g.heroImg)}
        ${inputField('Imagem secundária — Sobre (URL)', 'geral.sobreImg', g.sobreImg)}
        ${inputField('Imagem flutuante — Sobre (URL)', 'geral.sobreImg2', g.sobreImg2)}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div><h3>Localização e contato</h3><p>Endereço e dados exibidos no site.</p></div></div>
      <div class="grid-2">
        ${inputField('Endereço', 'geral.endereco', g.endereco)}
        ${inputField('Cidade', 'geral.cidade', g.cidade)}
        ${inputField('Estado', 'geral.estado', g.estado)}
        ${inputField('CEP', 'geral.cep', g.cep)}
        ${inputField('Telefone', 'geral.telefone', g.telefone)}
        ${inputField('WhatsApp (só números com DDI)', 'geral.whatsapp', g.whatsapp)}
        ${inputField('E-mail', 'geral.email', g.email)}
        ${inputField('Link do Google Maps', 'geral.mapsLink', g.mapsLink)}
        ${inputField('Link embed do mapa', 'geral.mapsEmbed', g.mapsEmbed)}
        ${inputField('Anos de experiência', 'geral.anosExperiencia', g.anosExperiencia, 'number')}
        ${inputField('Hóspedes recebidos', 'geral.hospedes', g.hospedes, 'number')}
        ${inputField('Avaliação média', 'geral.avaliacao', g.avaliacao, 'number', 'step="0.1" min="0" max="5"')}
      </div>
    </div>
    ${saveBar()}`;
  bindPanel('#panel-geral');
}

/* ---------- RENDER ACOMODAÇÕES ---------- */
function renderAcomodacoes() {
  const list = STATE.acomodacoes || [];
  const cards = list.map((a, i) => `
    <div class="item-card" data-item="acomodacoes" data-index="${i}">
      <div class="item-head">
        <div class="it-title"><img class="thumb" src="${esc(a.imagem)}" alt="" onerror="this.style.visibility='hidden'"><span>${esc(a.nome || 'Sem nome')}</span></div>
        <div class="it-actions">
          <button class="btn btn-danger btn-sm" data-remove="acomodacoes" data-index="${i}">Remover</button>
          <span class="chev">▼</span>
        </div>
      </div>
      <div class="item-body">
        <div class="grid-2">
          ${inputField('Nome da acomodação', `acomodacoes.${i}.nome`, a.nome)}
          ${inputField('Preço da diária', `acomodacoes.${i}.preco`, a.preco)}
          ${inputField('Capacidade máxima (hóspedes)', `acomodacoes.${i}.capacidade`, a.capacidade, 'number', 'min="1"')}
          ${inputField('Quantidade de camas', `acomodacoes.${i}.camas`, a.camas, 'number', 'min="1"')}
          ${inputField('Metragem (m²)', `acomodacoes.${i}.metragem`, a.metragem, 'number', 'min="1"')}
          ${selectField('Status', `acomodacoes.${i}.status`, a.status, ['disponivel', 'indisponivel'])}
          ${textareaField('Descrição', `acomodacoes.${i}.descricao`, a.descricao, 3)}
          ${inputField('Imagem principal (URL)', `acomodacoes.${i}.imagem`, a.imagem)}
          <div class="field full"><label>Galeria de imagens (uma URL por linha)</label>
            <textarea data-path="acomodacoes.${i}.galeria" data-type="lines" rows="3">${esc((a.galeria || []).join('\n'))}</textarea></div>
          <div class="field full"><label>Comodidades (separadas por vírgula)</label>
            <input type="text" data-path="acomodacoes.${i}.comodidades" data-type="list" value="${esc((a.comodidades || []).join(', '))}"></div>
        </div>
      </div>
    </div>`).join('');

  $('#panel-acomodacoes').innerHTML = `
    <div class="card">
      <div class="card-head"><div><h3>Acomodações</h3><p>${list.length} cadastrada(s). Clique no cabeçalho para expandir e editar.</p></div>
        <button class="btn btn-gold" data-add="acomodacoes">+ Adicionar acomodação</button></div>
      ${cards || '<p class="empty">Nenhuma acomodação cadastrada.</p>'}
    </div>
    ${saveBar()}`;
  bindPanel('#panel-acomodacoes');
}

/* ---------- RENDER ESTRUTURA ---------- */
function renderEstrutura() {
  const list = STATE.comodidades || [];
  const cards = list.map((c, i) => `
    <div class="item-card" data-item="comodidades" data-index="${i}">
      <div class="item-head">
        <div class="it-title"><span style="font-size:1.2rem">${esc(c.icone || '✦')}</span><span>${esc(c.nome || 'Sem nome')}</span></div>
        <div class="it-actions">
          <button class="btn btn-danger btn-sm" data-remove="comodidades" data-index="${i}">Remover</button>
          <span class="chev">▼</span>
        </div>
      </div>
      <div class="item-body">
        <div class="grid-2">
          ${inputField('Nome da comodidade', `comodidades.${i}.nome`, c.nome)}
          ${inputField('Ícone (emoji)', `comodidades.${i}.icone`, c.icone, 'text', 'maxlength="4"')}
          ${textareaField('Descrição', `comodidades.${i}.descricao`, c.descricao, 2)}
          ${inputField('Imagem opcional (URL)', `comodidades.${i}.imagem`, c.imagem)}
        </div>
      </div>
    </div>`).join('');
  $('#panel-estrutura').innerHTML = `
    <div class="card">
      <div class="card-head"><div><h3>Estrutura e comodidades</h3><p>${list.length} item(ns) exibidos no site.</p></div>
        <button class="btn btn-gold" data-add="comodidades">+ Adicionar comodidade</button></div>
      ${cards || '<p class="empty">Nenhuma comodidade cadastrada.</p>'}
    </div>
    ${saveBar()}`;
  bindPanel('#panel-estrutura');
}

/* ---------- RENDER EXPERIÊNCIAS ---------- */
function renderExperiencias() {
  const list = STATE.experiencias || [];
  const cards = list.map((e, i) => `
    <div class="item-card" data-item="experiencias" data-index="${i}">
      <div class="item-head">
        <div class="it-title"><img class="thumb" src="${esc(e.imagem)}" alt="" onerror="this.style.visibility='hidden'"><span>${esc(e.nome || 'Sem nome')}</span></div>
        <div class="it-actions">
          <button class="btn btn-danger btn-sm" data-remove="experiencias" data-index="${i}">Remover</button>
          <span class="chev">▼</span>
        </div>
      </div>
      <div class="item-body">
        <div class="grid-2">
          ${inputField('Nome da experiência', `experiencias.${i}.nome`, e.nome)}
          ${inputField('Imagem (URL)', `experiencias.${i}.imagem`, e.imagem)}
          ${textareaField('Descrição', `experiencias.${i}.descricao`, e.descricao, 3)}
          ${inputField('Informações adicionais', `experiencias.${i}.info`, e.info)}
          ${inputField('Link externo (opcional)', `experiencias.${i}.link`, e.link)}
        </div>
      </div>
    </div>`).join('');
  $('#panel-experiencias').innerHTML = `
    <div class="card">
      <div class="card-head"><div><h3>Experiências</h3><p>${list.length} experiência(s) cadastrada(s).</p></div>
        <button class="btn btn-gold" data-add="experiencias">+ Adicionar experiência</button></div>
      ${cards || '<p class="empty">Nenhuma experiência cadastrada.</p>'}
    </div>
    ${saveBar()}`;
  bindPanel('#panel-experiencias');
}

/* ---------- RENDER GALERIA ---------- */
function renderGaleria() {
  const list = STATE.galeria || [];
  const cats = ['Pousada', 'Quartos', 'Piscina', 'Restaurante', 'Praias', 'Experiências'];
  const cards = list.map((g, i) => `
    <div class="item-card" data-item="galeria" data-index="${i}">
      <div class="item-head">
        <div class="it-title"><img class="thumb" src="${esc(g.url)}" alt="" onerror="this.style.visibility='hidden'"><span>${esc(g.legenda || g.categoria || 'Foto')}</span></div>
        <div class="it-actions">
          <button class="btn btn-danger btn-sm" data-remove="galeria" data-index="${i}">Remover</button>
          <span class="chev">▼</span>
        </div>
      </div>
      <div class="item-body">
        <div class="grid-2">
          ${inputField('Legenda', `galeria.${i}.legenda`, g.legenda)}
          ${selectField('Categoria', `galeria.${i}.categoria`, g.categoria, cats)}
          ${inputField('URL da imagem', `galeria.${i}.url`, g.url)}
          <div class="field"><label>Imagem de destaque</label>
            <label class="switch"><input type="checkbox" data-path="galeria.${i}.destaque" data-type="bool" ${g.destaque ? 'checked' : ''}><span class="track"></span><span>Destacar</span></label>
          </div>
        </div>
      </div>
    </div>`).join('');
  $('#panel-galeria').innerHTML = `
    <div class="card">
      <div class="card-head"><div><h3>Galeria de fotos</h3><p>${list.length} foto(s). Adicione por URL.</p></div>
        <button class="btn btn-gold" data-add="galeria">+ Adicionar foto</button></div>
      ${cards || '<p class="empty">Nenhuma foto cadastrada.</p>'}
    </div>
    ${saveBar()}`;
  bindPanel('#panel-galeria');
}

/* ---------- RENDER AVALIAÇÕES ---------- */
function renderAvaliacoes() {
  const list = STATE.avaliacoes || [];
  const cards = list.map((r, i) => `
    <div class="item-card" data-item="avaliacoes" data-index="${i}">
      <div class="item-head">
        <div class="it-title"><span style="color:var(--gold)">${'★'.repeat(parseInt(r.nota) || 5)}</span><span>${esc(r.nome || 'Hóspede')}</span></div>
        <div class="it-actions">
          <button class="btn btn-danger btn-sm" data-remove="avaliacoes" data-index="${i}">Remover</button>
          <span class="chev">▼</span>
        </div>
      </div>
      <div class="item-body">
        <div class="grid-2">
          ${inputField('Nome do hóspede', `avaliacoes.${i}.nome`, r.nome)}
          ${selectField('Nota', `avaliacoes.${i}.nota`, String(r.nota), ['5', '4', '3', '2', '1'])}
          ${inputField('Data', `avaliacoes.${i}.data`, r.data, 'date')}
          ${inputField('Foto (URL opcional)', `avaliacoes.${i}.foto`, r.foto)}
          ${textareaField('Comentário', `avaliacoes.${i}.comentario`, r.comentario, 3)}
        </div>
      </div>
    </div>`).join('');
  $('#panel-avaliacoes').innerHTML = `
    <div class="card">
      <div class="card-head"><div><h3>Avaliações</h3><p>${list.length} depoimento(s). Conteúdo demonstrativo.</p></div>
        <button class="btn btn-gold" data-add="avaliacoes">+ Adicionar avaliação</button></div>
      ${cards || '<p class="empty">Nenhuma avaliação cadastrada.</p>'}
    </div>
    ${saveBar()}`;
  bindPanel('#panel-avaliacoes');
}

/* ---------- RENDER CONTATO ---------- */
function renderContato() {
  const r = STATE.redes;
  $('#panel-contato').innerHTML = `
    <div class="card">
      <div class="card-head"><div><h3>Contato e redes sociais</h3><p>Dados usados no rodapé, botão flutuante e formulário.</p></div></div>
      <div class="grid-2">
        ${inputField('WhatsApp (só números com DDI)', 'redes.whatsapp', r.whatsapp)}
        ${inputField('Telefone', 'redes.telefone', r.telefone)}
        ${inputField('E-mail', 'redes.email', r.email)}
        ${inputField('Instagram (URL)', 'redes.instagram', r.instagram)}
        ${inputField('Facebook (URL)', 'redes.facebook', r.facebook)}
        ${inputField('TikTok (URL)', 'redes.tiktok', r.tiktok)}
        ${inputField('Google Maps (URL)', 'redes.maps', r.maps)}
        ${textareaField('Endereço completo (rodapé)', 'redes.endereco', r.endereco, 2)}
      </div>
    </div>
    ${saveBar()}`;
  bindPanel('#panel-contato');
}

/* ---------- RENDER APARÊNCIA ---------- */
function renderAparencia() {
  const a = STATE.aparencia;
  $('#panel-aparencia').innerHTML = `
    <div class="card">
      <div class="card-head"><div><h3>Cores</h3><p>Paleta aplicada em todo o site público.</p></div></div>
      <div class="grid-2">
        ${colorField('Cor principal (fundo)', 'aparencia.corPrincipal', a.corPrincipal)}
        ${colorField('Cor secundária', 'aparencia.corSecundaria', a.corSecundaria)}
        ${colorField('Cor de destaque', 'aparencia.corDestaque', a.corDestaque)}
        ${colorField('Verde complementar', 'aparencia.corVerde', a.corVerde)}
        ${colorField('Cor do texto', 'aparencia.corTexto', a.corTexto)}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div><h3>Tipografia</h3><p>Fontes de título e corpo.</p></div></div>
      <div class="grid-2">
        ${selectField('Fonte dos títulos', 'aparencia.fonteTitulo', a.fonteTitulo, ['Cormorant Garamond', 'Playfair Display', 'Marcellus'])}
        ${selectField('Fonte do corpo', 'aparencia.fonteCorpo', a.fonteCorpo, ['Inter', 'Lato', 'Manrope'])}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><div><h3>Vídeo do Hero</h3><p>Arquivo local ou URL direta de MP4 (H.264). Deixe o primeiro em branco para usar apenas a imagem com Ken Burns.</p></div></div>
      <div class="grid-2">
        ${inputField('Vídeo 1080p (desktop)', 'aparencia.heroVideo', a.heroVideo)}
        ${inputField('Vídeo 720p (tablet / mobile)', 'aparencia.heroVideoSd', a.heroVideoSd)}
      </div>
      ${inputField('Vídeo 480p (save-data / 2G)', 'aparencia.heroVideoLow', a.heroVideoLow)}
      ${inputField('Poster do vídeo (imagem de capa)', 'aparencia.heroPoster', a.heroPoster)}
      <p style="font-size:.78rem;color:#8A8F86;margin-top:.6rem">Ladder padrão: 1080p no desktop, 720p em tela pequena, 480p só em <code>save-data</code> / 2G. O vídeo carrega após o <em>load</em> e pausa fora da tela.</p>
    </div>
    <div class="card">
      <div class="card-head"><div><h3>Textos e rodapé</h3><p>Rótulos dos botões e descrição do rodapé.</p></div></div>
      <div class="grid-2">
        ${inputField('Botão do hero 1', 'aparencia.heroBtn1', a.heroBtn1)}
        ${inputField('Botão do hero 2', 'aparencia.heroBtn2', a.heroBtn2)}
        ${textareaField('Descrição do rodapé', 'aparencia.footDesc', a.footDesc, 2)}
      </div>
    </div>
    ${saveBar()}`;
  bindPanel('#panel-aparencia');
}

function saveBar() {
  return `<div class="save-bar"><button class="btn btn-primary" data-save>Salvar alterações</button></div>`;
}

/* ---------- RENDER ALL ---------- */
function renderAll() {
  renderDashboard();
  renderGeral();
  renderAcomodacoes();
  renderEstrutura();
  renderExperiencias();
  renderGaleria();
  renderAvaliacoes();
  renderContato();
  renderAparencia();
}

/* ---------- ADD / REMOVE ITENS ---------- */
const NEW_ITEM = {
  acomodacoes: () => ({ id: uid(), nome: 'Nova Acomodação', descricao: '', preco: '', capacidade: 2, camas: 1, metragem: 20, comodidades: [], imagem: '', galeria: [], status: 'disponivel' }),
  comodidades: () => ({ id: uid(), icone: '✦', nome: 'Nova comodidade', descricao: '', imagem: '' }),
  experiencias: () => ({ id: uid(), nome: 'Nova experiência', descricao: '', imagem: '', info: '', link: '' }),
  galeria: () => ({ id: uid(), url: '', categoria: 'Pousada', legenda: '', destaque: false }),
  avaliacoes: () => ({ id: uid(), nome: 'Hóspede', foto: '', nota: 5, comentario: '', data: new Date().toISOString().split('T')[0] })
};

document.addEventListener('click', e => {
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    const key = addBtn.dataset.add;
    STATE[key] = STATE[key] || [];
    STATE[key].push(NEW_ITEM[key]());
    dirty = true;
    renderAll();
    goTab(currentTab);
    const cards = $$(`#panel-${currentTab === 'estrutura' ? 'estrutura' : currentTab} .item-card`);
    if (cards.length) cards[cards.length - 1].classList.add('open');
    toast('Item adicionado. Não esqueça de salvar.', 'ok');
    return;
  }
  const rmBtn = e.target.closest('[data-remove]');
  if (rmBtn) {
    e.stopPropagation();
    const key = rmBtn.dataset.remove;
    const idx = parseInt(rmBtn.dataset.index, 10);
    if (confirm('Remover este item? A ação será aplicada ao salvar.')) {
      STATE[key].splice(idx, 1);
      dirty = true;
      renderAll();
      goTab(currentTab);
      toast('Item removido. Salve para confirmar.', 'ok');
    }
    return;
  }
  const head = e.target.closest('.item-head');
  if (head && !e.target.closest('[data-remove]')) {
    head.closest('.item-card').classList.toggle('open');
  }
  const saveBtn = e.target.closest('[data-save]');
  if (saveBtn) persist();
});

/* ---------- BIND DE INPUTS ---------- */
let bindAttached = false;
function bindPanel(selector) { /* delegação global já cobre; mantido por clareza */ }

document.addEventListener('input', e => {
  const el = e.target.closest('[data-path]');
  if (el) {
    let val = el.value;
    const type = el.dataset.type;
    if (type === 'number') val = parseFloat(val) || 0;
    else if (type === 'list') val = val.split(',').map(s => s.trim()).filter(Boolean);
    else if (type === 'lines') val = val.split('\n').map(s => s.trim()).filter(Boolean);
    else if (type === 'bool') val = el.checked;
    setPath(STATE, el.dataset.path, val);
    dirty = true;
    // Atualiza título do item card em tempo real (nome)
    const path = el.dataset.path;
    if (path.endsWith('.nome') || path.endsWith('.legenda')) {
      const card = el.closest('.item-card');
      if (card) {
        const t = card.querySelector('.it-title span:last-child');
        if (t) t.textContent = val || 'Sem nome';
        const thumb = card.querySelector('.thumb');
        if (thumb && path.endsWith('.nome')) {
          const imgPath = path.replace(/\.nome$/, '.imagem').replace(/\.nome$/, '.url');
          const img = getPath(STATE, imgPath);
          if (img) { thumb.src = img; thumb.style.visibility = 'visible'; }
        }
      }
    }
    return;
  }
  const col = e.target.closest('[data-color-target]');
  if (col) {
    setPath(STATE, col.dataset.colorTarget, col.value);
    dirty = true;
    const txt = document.querySelector(`[data-path="${col.dataset.colorTarget}"]`);
    if (txt) txt.value = col.value;
  }
});

/* Sincroniza color <-> text quando o texto muda */
document.addEventListener('input', e => {
  const el = e.target.closest('input[type=text][data-path]');
  if (!el) return;
  if (/cor[A-Z]/.test(el.dataset.path)) {
    const pick = document.querySelector(`[data-color-target="${el.dataset.path}"]`);
    if (pick && /^#[0-9a-fA-F]{6}$/.test(el.value)) pick.value = el.value;
  }
});

/* ---------- PERSISTÊNCIA ---------- */
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
    dirty = false;
    toast('Alterações salvas com sucesso!', 'ok');
  } catch (err) {
    console.error(err);
    toast('Erro ao salvar. Verifique o espaço do navegador.', 'err');
  }
}
$('#btnSaveTop').addEventListener('click', persist);

/* ---------- EXPORTAR / IMPORTAR / RESTAURAR ---------- */
$('#btnExport').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(STATE, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `paraiso-dados-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  toast('Backup exportado.', 'ok');
});
$('#btnImport').addEventListener('click', () => $('#importFile').click());
$('#importFile').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!isObj(parsed)) throw new Error('JSON inválido');
      if (!confirm('Importar dados? O conteúdo atual será substituído ao salvar.')) return;
      STATE = mergeDeep(structuredClone(DEFAULTS), parsed);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
      renderAll();
      toast('Dados importados com sucesso!', 'ok');
    } catch (err) {
      toast('Arquivo JSON inválido.', 'err');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});
$('#btnRestore').addEventListener('click', () => {
  if (!confirm('Restaurar todos os dados padrão? As alterações atuais serão perdidas.')) return;
  localStorage.removeItem(STORAGE_KEY);
  STATE = structuredClone(DEFAULTS);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
  renderAll();
  goTab('dashboard');
  toast('Dados padrão restaurados.', 'ok');
});
$('#btnPreview').addEventListener('click', () => window.open('index.html', '_blank', 'noopener'));

/* Aviso ao sair com alterações não salvas */
window.addEventListener('beforeunload', e => {
  if (dirty) { e.preventDefault(); e.returnValue = ''; }
});

/* ---------- BOOT ---------- */
if (isLoggedIn()) {
  showApp();
} else {
  $('#loginScreen').classList.remove('hidden');
  $('#lgUser').focus();
}
