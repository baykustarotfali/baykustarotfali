# Baykuş Açısı — Fal Bakma Yöntemi

Bu sürüm, uygulamanın önceki 3 kart Geçmiş/Şimdi/Gelecek mantığı yerine iki aşamalı Baykuş Açısı yöntemini kullanır.

## 1. Aşama — Büyük Arkana
- Kullanıcı önce zorunlu profil bilgilerini doldurur.
- Niyet konusu seçilir: Aşk, Kariyer, Kendim, Aile veya Genel.
- 1–12 arasında Büyük Arkana kartı seçilebilir; varsayılan 5'tir.
- Kartlar kapalı seçilir.
- Ters/düz anlam ayrımı yoktur.
- Yorum kart kart sözlük biçiminde değil, seçili kartların tamamını birbirine bağlayan ortak hikâye olarak yazılır.
- Ton konuşma dili, psikolojik farkındalık ve şiirsel sezgi karışımıdır.

## 2. Aşama — Küçük Arkana
- Kullanıcı ana açılımla ilgili tek ve açık bir soru yazar.
- Küçük Arkana destesinden tam 5 kart seçilir.
- Beş kart ana Büyük Arkana açılımının bağlamıyla birlikte okunur.
- Amaç ana yorumu tekrar etmek değil, soruya daha somut ve doğrudan cevap vermektir.

Groq kullanılamazsa aynı iki aşamalı yapı yerel TypeScript yorum motoruyla devam eder.
