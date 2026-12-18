# Portfólio | Jeferson Quadros

Portfólio feito com **HTML, CSS, JavaScript, React e TypeScript** (Vite), com visual futurista
e fundo animado (rede de partículas, grade em movimento, aurora e scanline).

## Como usar
```bash
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera a pasta dist/ para publicar
```

## Onde editar
- `src/data.ts` — textos, links, projetos e tecnologias
- `src/styles.css` — cores (variáveis no topo) e animações
- `src/components/Background.tsx` — fundo animado
- `public/images/` — fotos

Publicação: o workflow `.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main`
(ative em Settings → Pages → Source: GitHub Actions).
