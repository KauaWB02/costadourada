# Água Mineral Costa Dourada

Site institucional da Água Mineral Costa Dourada (Maragogi–AL), reestruturado como **scrollytelling** com cena 3D.

Enquanto a página rola, uma gota se transforma em garrafão, a câmera desce “até a fonte” e a escala do produto muda com a linha (20 L → 1,5 L → 500 mL). O conteúdo comercial da landing anterior permanece: história, jornada, produtos, WhatsApp, formulário e privacidade.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra a URL que o Vite mostrar (porta **4174**).

```bash
npm run build
npm run preview
```

## Publicar na Vercel

1. Importe o repositório `KauaWB02/costadourada`.
2. Framework preset: **Vite** (ou deixe o `vercel.json` cuidar do build).
3. Build command: `npm run build`
4. Output: `dist`
5. Depois do deploy, se a URL mudar, atualize `canonical`, `og:*` e o `sitemap.xml`.

## Contato da empresa

- WhatsApp: (82) 3296-9103
- E-mail: aguacostadourada@gmail.com
- Endereço: Rodovia AL-101 km 06, Ponta de Mangue, Maragogi–AL
- Instagram: [@agua.costadourada](https://www.instagram.com/agua.costadourada/)

## Estrutura

| Pasta / arquivo | Função |
| --- | --- |
| `src/scene/` | Cena Three.js (garrafão, gota, câmera) |
| `src/components/Story.tsx` | Capítulos do scrollytelling |
| `src/data/content.ts` | Textos, produtos, contatos |
| `public/assets/` | Fotos, fontes e cookies estáticos |
| `public/privacidade.html` | Política de privacidade |
