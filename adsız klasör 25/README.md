# Hukuk Yapay Zekâ Asistanı

Türk mevzuatına dayalı soru-cevap ve dava çalışma alanı sunan web tabanlı yapay zekâ asistanı. Next.js (App Router) ve OpenAI Chat Completions API kullanır.

## Başlarken

1. **Depoyu klonlayın ve bağımlılıkları kurun**

   ```bash
   pnpm install
   pnpm dev
   ```

   `npm` veya `yarn` kullanmak da mümkündür.

2. **Ortam değişkenlerini ayarlayın**

   Proje kök dizininde `.env.local` dosyası oluşturun ve aşağıdakileri ekleyin:

   ```bash
   OPENAI_API_KEY=sk-...
   OPENAI_MODEL=gpt-4o-mini
   ```

3. **Geliştirme sunucusunu çalıştırın**

   ```bash
   pnpm dev
   ```

   Uygulama varsayılan olarak `http://localhost:3000` adresinde açılır.

## Proje Yapısı

- `app/` – Next.js sayfaları ve API route'ları.
- `components/` – Chat arayüzünde kullanılan yeniden kullanılabilir bileşenler.
- `lib/` – OpenAI istemcisi, talep şeması ve basit mevzuat arama yardımcıları.
- `data/mevzuat-sample.json` – Örnek mevzuat maddeleri.

## Mevzuat Araması

Varsayılan olarak basit anahtar kelime eşleştirme kullanılır. Daha doğru sonuçlar için şu seçenekleri değerlendir:

- OpenAI Embeddings ile vektör arama (ör. PostgreSQL + pgvector, Pinecone).
- ElasticSearch veya OpenSearch gibi tam metin arama altyapıları.

Mevzuat verilerini JSON formatında `data/` klasörüne ekleyebilir veya dış veri kaynağına bağlanabilirsin.

## Yanıt Güvenilirliği

Bu uygulama sadece destekleyici bir araçtır. Üretilen içerik resmî bir hukuk görüşü değildir. Yanıtları her zaman resmî mevzuat ve içtihatlar ile doğrulayın.

## Geliştirme Notları

- API anahtarı sunucu tarafında saklanır, istemciyle paylaşılmaz.
- `app/api/chat/route.ts` dosyasında OpenAI modeli ve iletim ayarlarını değiştirebilirsiniz.
- Kullanıcı oturumu / dava geçmişi depolaması dahil edilmemiştir; ihtiyaç durumunda veritabanı entegrasyonu eklenmelidir.

