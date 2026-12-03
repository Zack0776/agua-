# ÁguaVida – Demonstração visual

Site estático (HTML/CSS/JS puro). Sem backend, sem banco, sem dependências. Todos os dados são fictícios e locais.

- Site público: `/`
- Painel demonstrativo: `/painel`

## Executar localmente
```bash
npx serve .
# abra http://localhost:3000  e  http://localhost:3000/painel
```
(ou abra `index.html` direto no navegador)

## Publicar na Vercel
```bash
npm i -g vercel
vercel        # preview
vercel --prod # produção
```
Ou arraste a pasta no painel da Vercel (Framework: "Other", sem build).
