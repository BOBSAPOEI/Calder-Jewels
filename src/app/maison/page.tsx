import Image from "next/image";
import Link from "next/link";
import { STEPS } from "@/lib/maison";

export const metadata = {
  title: "Maison",
  description: "Kisah Calder Jewels — maison perhiasan kecil di Surabaya yang mengerjakan setiap karya dengan tangan sejak 2019.",
};

const TIMELINE = [
  { year: "2019", title: "Bengkel pertama", body: "Dimulai dari meja kerja kecil di belakang rumah di Darmo, Surabaya, dengan satu pesanan cincin lamaran." },
  { year: "2021", title: "Showroom dibuka", body: "Pelanggan ingin melihat langsung. Kami membuka showroom kecil di depan bengkel — dan pintunya selalu terbuka." },
  { year: "2023", title: "Koleksi bermakna", body: "Lahirnya Eternal, Cascade, Lumière, Heritage, dan Brilliance — perhiasan yang dikelompokkan berdasarkan cerita." },
  { year: "2026", title: "1.200+ karya", body: "Lebih dari seribu perhiasan dikirim ke seluruh Indonesia, masing-masing difoto sebelum berangkat." },
];

const PROMISES = [
  { title: "Material asli & bersertifikat", body: "Emas 18K, emas putih, rose gold, dan perak sterling 925. Setiap karya disertai sertifikat keaslian." },
  { title: "Transparan sebelum dikirim", body: "Kami memotret perhiasanmu sebelum dikemas, sehingga kamu tahu persis apa yang datang." },
  { title: "Dirawat seumur hidup", body: "Poles ulang gratis di tahun pertama, dan servis berbayar terjangkau setelahnya." },
  { title: "Bertanggung jawab", body: "Kami bekerja dengan pemasok lokal yang kami kenal langsung, dan mendaur ulang sisa logam di bengkel." },
];

export default function MaisonPage() {
  return (
    <div>
      <section className="relative flex h-[85vh] min-h-[560px] items-center justify-center overflow-hidden bg-foreground text-center">
        <Image src="/images/products/necklace-halo-velvet.jpeg" alt="" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="relative px-6 text-white">
          <p className="text-[11px] uppercase tracking-[0.45em] text-white/75">Maison Calder · Sejak 2019</p>
          <h1 className="mt-6 font-display text-6xl font-light leading-[1.02] sm:text-8xl">
            Dibuat dengan tangan,
            <br />
            <em className="italic">dikenakan dengan hati</em>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-24 text-center lg:py-32">
        <p className="eyebrow">Kisah kami</p>
        <p className="mt-6 font-display text-3xl font-light leading-relaxed text-foreground sm:text-4xl">
          “Kami percaya perhiasan terbaik bukan yang paling mahal, tapi yang paling sering dipakai — dan paling lama
          dikenang.”
        </p>
        <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-muted">Pendiri, Calder Jewels</p>
      </section>

      <section id="savoir-faire" className="scroll-mt-32 bg-surface py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 max-w-xl">
            <p className="eyebrow">Savoir-faire</p>
            <h2 className="mt-3 font-display text-5xl font-light text-foreground">Empat tahap, dua pasang tangan</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.no} className="bg-background">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={[
                      "/images/products/necklace-pear-pendant-silver.jpeg",
                      "/images/products/bracelet-turquoise-beaded.jpeg",
                      "/images/products/ring-sapphire-cushion-white.jpeg",
                      "/images/products/earrings-pave-hoop-small.jpeg",
                    ][i]}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[10px] tracking-[0.3em] text-muted">{s.no}</p>
                  <p className="mt-2 font-display text-2xl">{s.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:py-28">
        <div className="mb-14 text-center">
          <p className="eyebrow">Perjalanan</p>
          <h2 className="mt-3 font-display text-5xl font-light">Dari meja kecil di Darmo</h2>
        </div>
        <ol className="border-t hairline">
          {TIMELINE.map((t) => (
            <li key={t.year} className="grid gap-3 border-b hairline py-10 sm:grid-cols-[200px_1fr] sm:gap-10">
              <p className="font-display text-5xl font-light text-gold-soft">{t.year}</p>
              <div>
                <p className="font-display text-2xl text-foreground">{t.title}</p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">{t.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="janji" className="scroll-mt-32 bg-foreground py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.35em] text-white/60">Janji kami</p>
            <h2 className="mt-3 font-display text-5xl font-light">Yang selalu kami jaga</h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map((p) => (
              <div key={p.title} className="border-t border-white/20 pt-6">
                <p className="font-display text-2xl">{p.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto">
          <Image src="/images/stores/flagship-storefront.png" alt="Butik Calder di Surabaya" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center px-6 py-20 lg:px-20">
          <p className="eyebrow">Kunjungi kami</p>
          <h2 className="mt-3 font-display text-5xl font-light">Butik & bengkel Surabaya</h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            Lihat perhiasan secara langsung, coba ukuran, atau intip proses pengerjaannya. Buat janji temu agar penasihat
            kami bisa menyambutmu secara pribadi.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/stores" className="btn-primary">Buat Janji Temu</Link>
            <Link href="/collections" className="btn-outline">Lihat Koleksi</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
