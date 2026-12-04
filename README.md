# Água Mineral Costa Dourada

Site da Água Mineral Costa Dourada (Maragogi–AL).

Scrollytelling com fundo 3D fixo: uma gota cai do céu e aterrissa na indústria de água enquanto as seções (fonte, história, jornada, produtos, contato) ocupam a página normalmente. WhatsApp, formulário, mapa e privacidade ficam no fim.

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

## Créditos 3D

- Gota: [CC0 – Drops](https://opengameart.org/content/drops) por [plaggy](https://sketchfab.com/plaggy) (também no Sketchfab)
- Splash: [Rain splash ring](https://3dassets.dev/assets/vfx-mesh-library-rain-splash-ring-370934d8) (CC0)

## Pastas

| Caminho | Função |
| --- | --- |
| `src/scene/` | Cena Three.js |
| `public/models/` | Modelos GLB (gota, splash) |
| `src/components/Story.tsx` | Capítulos |
| `src/data/content.ts` | Textos e contatos |
| `public/assets/` | Fotos e fontes |
| `public/privacidade.html` | Privacidade |
