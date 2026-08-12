# Baykuş Açısı Tarot — Cloudflare Pages sürümü

React + Vite + TypeScript tabanlı tarot uygulaması. Groq AI ana yorum motorudur; API hatasında local fallback motoru devreye girer.

## Cloudflare mimarisi

- Frontend endpoint: `/api/tarot-reading`
- Pages Function: `functions/api/tarot-reading.ts`
- Secret: `GROQ_API_KEY`
- Opsiyonel model: `GROQ_MODEL`
- Build: `npm run build`
- Output: `dist`

## Görseller

81 görsel `public/tarot/` altında optimize edilmiş WebP biçimindedir. Kod içindeki 81 görsel referansı bu dosyalarla eşleşir.

## Local frontend

```bash
npm install
npm run dev
```

## Cloudflare Pages Functions ile local test

`.dev.vars.example` dosyasını `.dev.vars` olarak kopyalayın ve kendi `GROQ_API_KEY` değerinizi yazın. `.dev.vars` Git'e gönderilmez.

```bash
npm install
npm run cf:dev
```

## GitHub + Cloudflare deploy

Ayrıntılı Türkçe talimat için `CLOUDFLARE_DEPLOY_TR.md` dosyasını okuyun.

## Güvenlik

`GROQ_API_KEY` frontend koduna yazılmaz. Cloudflare'da **Workers & Pages → proje → Settings → Variables and Secrets** bölümünden secret olarak eklenir.
