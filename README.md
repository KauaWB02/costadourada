# Água Mineral Costa Dourada

Site da Água Mineral Costa Dourada (Maragogi–AL).

A página conta a história da fonte ao pedido: enquanto você rola, a gota vira garrafão e a escala muda com os formatos (20 L, 1,5 L, 500 mL). WhatsApp, formulário, mapa e privacidade seguem no fim.

## Rodar localmente

```bash
npm install
npm run dev
```

Porta padrão: **4174**.

```bash
npm run build
npm run preview
```

## Publicar na Vercel

1. Importe `KauaWB02/costadourada`.
2. Framework: **Vite**.
3. Build: `npm run build`
4. Output: `dist`
5. Se a URL mudar, atualize `canonical`, `og:*` e o `sitemap.xml`.

## Contato

- WhatsApp: (82) 3296-9103
- E-mail: aguacostadourada@gmail.com
- Endereço: Rodovia AL-101 km 06, Ponta de Mangue, Maragogi–AL
- Instagram: [@agua.costadourada](https://www.instagram.com/agua.costadourada/)

## Pastas

| Caminho | Função |
| --- | --- |
| `src/scene/` | Cena Three.js |
| `src/components/Story.tsx` | Capítulos |
| `src/data/content.ts` | Textos e contatos |
| `public/assets/` | Fotos e fontes |
| `public/privacidade.html` | Privacidade |
