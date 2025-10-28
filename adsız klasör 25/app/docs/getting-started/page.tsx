export default function GettingStartedPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-6 py-12">
      <article className="space-y-6">
        <header>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-400">Dokümantasyon</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-100">Kurulum Rehberi</h1>
          <p className="mt-3 text-base text-slate-300">
            Bu sayfa, hukuk yapay zekâ asistmanızı yerel ortamınızda çalıştırmak için gereken adımları özetler.
          </p>
        </header>
        <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
          <h2 className="text-xl font-semibold text-slate-100">1. Ortam Değişkenleri</h2>
          <p className="text-sm text-slate-300">
            Proje kök dizininde <code className="rounded bg-slate-800 px-2 py-1">.env.local</code> dosyası oluşturun ve
            OpenAI API anahtarınızı ekleyin.
          </p>
          <pre className="rounded-xl bg-slate-900 px-4 py-3 text-xs text-slate-200">
            OPENAI_API_KEY=sk-...
            {"\n"}
            OPENAI_MODEL=gpt-4o-mini
          </pre>
        </section>
        <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
          <h2 className="text-xl font-semibold text-slate-100">2. Bağımlılıkları Yükle</h2>
          <p className="text-sm text-slate-300">
            Node.js 18+ sürümü yüklü olmalı. Daha sonra aşağıdaki komutları sırayla çalıştırın:
          </p>
          <pre className="rounded-xl bg-slate-900 px-4 py-3 text-xs text-slate-200">
            pnpm install{"\n"}
            pnpm dev
          </pre>
          <p className="text-sm text-slate-400">
            dilerseniz <code>npm</code> veya <code>yarn</code> da kullanabilirsiniz.
          </p>
        </section>
        <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
          <h2 className="text-xl font-semibold text-slate-100">3. Mevzuat Verisini Genişlet</h2>
          <p className="text-sm text-slate-300">
            <code>data/</code> klasörüne mevzuat dokümanlarını ekleyin. İlk aşamada JSON formatında madde listesini
            kullanabilirsiniz. Üretim ortamında vektör veritabanı veya metin arama servisi eklemeniz önerilir.
          </p>
        </section>
      </article>
    </main>
  );
}
