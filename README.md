# Pousada Paraíso Tropical — site + painel

Projeto Vite multi-página. `index.html` é o site público, `admin.html` é o painel que edita todo o conteúdo via `localStorage`. HTML/CSS/JS vanilla, GSAP via bundle (sem CDN).

## Requisitos

- Node 18+ (`node -v`)
- VS Code com as extensões recomendadas (`.vscode/extensions.json`)
- Opcional: `ffmpeg` no PATH para regerar o vídeo do hero

## Comandos

```bash
npm install       # uma vez
npm run dev       # http://localhost:5173 — hot reload
npm run build     # gera dist/ minificado e hasheado
npm run preview   # serve dist/ em http://localhost:4173
npm run reencode  # regera o ladder do vídeo (precisa de src-video/hero-source.mp4)
```

No VS Code: `Ctrl+Shift+B` roda o build (task padrão). `F5` abre o Chrome já apontando para o dev server — suba o `npm run dev` antes. As tasks `dev`, `build` e `preview` estão em `.vscode/tasks.json`.

## Estrutura

```
pousada-tropical/
├─ index.html              site público (markup puro)
├─ admin.html              painel (markup puro)
├─ src/
│  ├─ styles/site.css      estilos do site
│  ├─ styles/admin.css     estilos do painel
│  ├─ js/site.js           render + GSAP/ScrollTrigger + lightbox + formulário
│  └─ js/admin.js          auth, abas, CRUD, import/export
├─ public/
│  └─ assets/video/        hero-1080.mp4, hero-720.mp4, hero-480.mp4, posters
├─ scripts/encode-hero.ps1 reencode do vídeo (ffmpeg)
├─ vite.config.js          multi-página, base './', assetsDir 'bundle'
└─ dist/                   saída do build
```

`public/` é copiado cru para `dist/`. O Vite escreve JS/CSS hasheados em `dist/bundle/`, então `dist/assets/video/` fica livre para a mídia. `base: './'` permite publicar em subpasta, S3, GitHub Pages ou Netlify sem ajuste.

## Vídeo do hero

Ladder por tela e rede, decidido em `initHeroVideo()` (`src/js/site.js`):

| Condição | Arquivo | Peso |
|---|---|---|
| Desktop, conexão normal | `hero-1080.mp4` (1920×1080) | 4,12 MB |
| `≤900px` ou `pointer:coarse` | `hero-720.mp4` (1280×720) | 1,78 MB |
| `save-data` ou 2G | `hero-480.mp4` (854×480) | 0,92 MB |
| `prefers-reduced-motion` | nenhum — só poster + Ken Burns | — |

O vídeo só é baixado depois do `load`, em `requestIdleCallback`. Pausa fora da viewport e com aba oculta. `error`/`stalled` remove o `<video>` e a imagem assume.

Os três caminhos são editáveis no painel: **Aparência → Vídeo do Hero**. Vazio no 1080p desliga o vídeo.

Regerar a partir de outro clipe:

```powershell
# coloque o original em src-video/hero-source.mp4
npm run reencode
```

Loop perfeito por concatenação normal+reversa. O script usa `hqdn3d` antes do x264 (aerial com água granular comprime mal sem denoise) e `-movflags +faststart` para o moov ficar no início.

## Conteúdo e dados

- Chave de conteúdo: `paraiso_tropical_data`
- Chave de sessão: `paraiso_admin_session`
- Credenciais padrão: `admin` / `admin123` — troque em `CREDENTIALS`, no topo de `src/js/admin.js`
- `DEFAULTS` existe em `src/js/site.js` e `src/js/admin.js`; `mergeDeep` cobre JSON parcial, então um backup antigo não quebra o site

Autenticação em `localStorage` é cosmética, como o projeto pede. Não é barreira de segurança: qualquer pessoa com DevTools edita a chave. Para produção, troque por backend com sessão assinada.

## Build e publicação

```bash
npm run build
# publique o conteúdo de dist/ (index.html, admin.html, bundle/, assets/)
```

Netlify/Vercel: build `npm run build`, publish `dist`. GitHub Pages: suba `dist/` na branch `gh-pages` — `base: './'` já cobre o subdiretório do repositório.

## Pendências conhecidas

- Fotos e vídeo são placeholders (Unsplash/Pexels). Troque pelos arquivos reais antes de publicar.
- `admin.html` não tem proteção server-side. Se o painel for público, é um editor aberto.
