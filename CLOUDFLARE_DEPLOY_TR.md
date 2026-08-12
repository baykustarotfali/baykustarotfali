# Baykuş Açısı — GitHub + Cloudflare Pages Kurulumu

Bu sürüm Cloudflare Pages için hazırlanmıştır.

## Önemli bilgiler

- Görseller `public/tarot/` altında WebP formatındadır.
- 81 görselin tamamı korunmuştur.
- Groq endpoint'i: `/api/tarot-reading`
- Cloudflare Pages Function: `functions/api/tarot-reading.ts`
- Gizli anahtar: `GROQ_API_KEY`
- İsteğe bağlı model değişkeni: `GROQ_MODEL`
- Build komutu: `npm run build`
- Build output directory: `dist`

## 1. GitHub'a web üzerinden yükleme

GitHub'da yeni bir repository oluşturun. Örnek isim: `baykus-acisi-tarot`.

ZIP dosyasını doğrudan GitHub'a yüklemeyin. ZIP'i bilgisayarda açın ve içindeki `baykus_acisi_cloudflare` klasörünün İÇERİĞİNİ repository'ye yükleyin.

GitHub web arayüzünde tek yüklemede dosya sayısı sınırına takılmamak için iki tur kullanın:

### İlk yükleme
Aşağıdakileri yükleyin:
- `src/`
- `functions/`
- `index.html`
- `package.json`
- TypeScript/Vite config dosyaları
- `.gitignore`
- `.env.example`
- `.dev.vars.example`
- README ve diğer küçük dosyalar

### İkinci yükleme
`public/` klasörünü, özellikle `public/tarot/` içindeki 81 WebP görselini yükleyin.

`node_modules/` ve `dist/` klasörlerini GitHub'a yüklemeyin.

## 2. Cloudflare Pages projesi oluşturma

Cloudflare Dashboard'a girin.

Workers & Pages bölümünden yeni Pages projesi oluşturun ve GitHub repository'nizi bağlayın.

Build ayarları:

- Framework preset: Vite (varsa seçin)
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: boş bırakın / repository kökü

Deploy başlatın.

## 3. Groq API anahtarını ekleme

Cloudflare Dashboard:

Workers & Pages → projeniz → Settings → Variables and Secrets

Secret ekleyin:

- Name: `GROQ_API_KEY`
- Value: Groq API anahtarınız

İsteğe bağlı variable:

- Name: `GROQ_MODEL`
- Value: `llama-3.3-70b-versatile`

Anahtarı kaynak koduna veya GitHub'a yazmayın.

Secret'ı ekledikten sonra yeni deploy başlatın.

## 4. Kontrol

Canlı sitede bir fal başlatın. Frontend `/api/tarot-reading` adresine istek yapar. Groq başarılıysa AI yorumu gelir. Groq kullanılamazsa uygulamanın local fallback motoru falı üretmeye devam eder.

## 5. Lokal Cloudflare testi (isteğe bağlı)

`.dev.vars.example` dosyasını `.dev.vars` olarak kopyalayın ve gerçek Groq anahtarınızı yalnızca kendi bilgisayarınızda yazın.

Ardından:

```bash
npm install
npm run build
npx wrangler@latest pages dev dist
```

Wrangler, `functions/` klasöründeki Pages Function'ı da yerelde çalıştırır.
