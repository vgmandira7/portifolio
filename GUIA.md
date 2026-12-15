# Portfólio — Vitor Gabriel

Portfólio neo-brutalista feito com **React + TypeScript + Vite + Tailwind CSS + Framer Motion**.
Tema claro e escuro, animações que respeitam `prefers-reduced-motion`, 100% responsivo.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção (pasta dist/)
npm run preview  # testa o build localmente
```

Passo a passo completo (rodar, personalizar, publicar e subir no GitHub por partes): veja **GUIA.md**.

## Onde editar o conteúdo
| O quê | Arquivo |
|---|---|
| Nome, e-mail, links, textos da faixa | `src/data/profile.ts` |
| Stack (cards coloridos) | `src/data/stack.ts` |
| Projetos, tags, links, imagens | `src/data/projects.ts` |
| Cores e sombras (design tokens) | `tailwind.config.ts` e `src/index.css` |

## Projetos: vídeo, demo e fotos
Tudo fica em `src/data/projects.ts`. Cada projeto aceita:

| Campo | Para quê |
|---|---|
| `images` | Fotos (.webp em `public/projects`). A primeira vira a capa. |
| `videos` | Vídeos: arquivo `.mp4` em `public/projects` **ou** link do YouTube (não listado funciona). `vertical: true` para gravação de celular. |
| `demo` | Link da versão de testes. `device: "phone"` ou `"browser"`, `accounts` com logins de teste e `note` com avisos. |
| `features` | Lista "O que ele faz". |
| `context`, `team`, `role` | Ficha do projeto (TCC, em equipe, o que você fez). Só aparecem se preenchidos. |

Os exemplos já estão comentados dentro do arquivo: é só descomentar e trocar os links.
Enquanto `videos` e `demo` estiverem vazios, o site mostra "em breve".

**Dicas para a demo**
- Publique a versão de testes em outro endereço (Vercel/Netlify para sites, Render/Railway para back-end, `npx expo export -p web` ou Expo Snack para apps mobile) com dados fictícios.
- Alguns sites bloqueiam ser abertos dentro de outro site. Se a demo não aparecer na moldura, o botão "Abrir em nova aba" continua funcionando.
- Vídeo em arquivo: prefira menos de 20 MB. Acima disso, use o YouTube.
