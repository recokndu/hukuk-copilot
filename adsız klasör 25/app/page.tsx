import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-12 px-6 text-center">
      <section className="flex flex-col gap-6">
        <span className="mx-auto rounded-full bg-emerald-500/10 px-4 py-1 text-sm font-semibold text-emerald-400">
          Hukuk Asistanı · Beta
        </span>
        <h1 className="text-5xl font-bold leading-tight text-slate-100 sm:text-6xl">
          Türk mevzuatını anlamak için yapay zekâ destekli yeni çalışma alanınız.
        </h1>
        <p className="max-w-2xl text-lg text-slate-300">
          Davalarınızı ve görüşlerinizi hazırlarken ChatGPT gücüyle mevzuat kaynaklarını bir araya getirin.
          İlgili kanun maddelerini bulun, sorular sorun ve notlar oluşturun.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/workspace"
            className="rounded-lg bg-emerald-500 px-6 py-3 text-base font-semibold text-emerald-950 transition hover:bg-emerald-400"
          >
            Çalışma Alanına Gir
          </Link>
          <Link
            href="/docs/getting-started"
            className="rounded-lg border border-slate-700 px-6 py-3 text-base font-semibold text-slate-100 transition hover:border-slate-500 hover:text-slate-50"
          >
            Kurulum rehberi
          </Link>
        </div>
      </section>
      <section className="grid w-full gap-6 rounded-3xl border border-slate-800 bg-slate-900/50 p-8 sm:grid-cols-3">
        <Feature title="Mevzuat Araması" description="Türk mevzuatındaki en ilgili maddeleri saniyeler içinde bulun." />
        <Feature title="Dava Çalışma Alanı" description="Oturum bazlı notlar ve çalışma alanıyla davaları organize edin." />
        <Feature title="Güvenilir Yanıtlar" description="ChatGPT yanıtları, sunulan maddeler ile birlikte kaynaklı gelir." />
      </section>
    </main>
  );
}

function Feature({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-2 text-left">
      <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
    </div>
  );
}
