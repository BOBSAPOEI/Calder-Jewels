import type { Metadata } from "next";
import { RING_SIZES, SHIPPING_POINTS, CARE_POINTS, FAQ } from "@/lib/service-info";
import { ADMIN_WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Bantuan — Calder Jewels",
  description: "Panduan ukuran cincin, pengiriman, tukar ukuran, perawatan perhiasan, dan pertanyaan yang sering ditanyakan.",
};

const SECTIONS = [
  { id: "ukuran", label: "Panduan Ukuran" },
  { id: "pengiriman", label: "Pengiriman & Retur" },
  { id: "perawatan", label: "Perawatan" },
  { id: "faq", label: "FAQ" },
];

function mm(value: number) {
  return `${value.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mm`;
}

export default function BantuanPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 lg:px-8 lg:py-28">
      <p className="text-[11px] uppercase tracking-[0.35em] text-gold-soft">Bantuan</p>
      <h1 className="mt-4 font-display text-4xl text-foreground sm:text-5xl">
        Sebelum dan sesudah pesan
      </h1>

      <nav className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b hairline pb-6">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="text-xs uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:text-foreground"
          >
            {s.label}
          </a>
        ))}
      </nav>

      <section id="ukuran" className="scroll-mt-32 pt-16">
        <h2 className="font-display text-3xl text-foreground">Panduan Ukuran Cincin</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/70">
          Lilitkan kertas tipis di pangkal jari, tandai titik pertemuannya, lalu
          ukur panjangnya pakai penggaris. Angka itu keliling jarimu — cocokkan
          dengan tabel. Kalau di antara dua ukuran, ambil yang lebih besar.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b hairline text-[11px] uppercase tracking-[0.2em] text-muted">
                <th className="py-3 pr-6 font-normal">Ukuran</th>
                <th className="py-3 pr-6 font-normal">Diameter dalam</th>
                <th className="py-3 font-normal">Keliling jari</th>
              </tr>
            </thead>
            <tbody>
              {RING_SIZES.map((r) => (
                <tr key={r.size} className="border-b hairline">
                  <td className="py-3 pr-6 text-foreground">{r.size}</td>
                  <td className="py-3 pr-6 text-foreground/70">{mm(r.diameter)}</td>
                  <td className="py-3 text-foreground/70">{mm(r.circumference)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pengiriman" className="scroll-mt-32 pt-20">
        <h2 className="font-display text-3xl text-foreground">Pengiriman & Tukar Ukuran</h2>
        <ul className="mt-6 flex max-w-xl flex-col gap-3 text-sm leading-relaxed text-foreground/70">
          {SHIPPING_POINTS.map((p) => (
            <li key={p} className="border-l-2 border-gold/40 pl-4">{p}</li>
          ))}
        </ul>
      </section>

      <section id="perawatan" className="scroll-mt-32 pt-20">
        <h2 className="font-display text-3xl text-foreground">Perawatan Perhiasan</h2>
        <ul className="mt-6 flex max-w-xl flex-col gap-3 text-sm leading-relaxed text-foreground/70">
          {CARE_POINTS.map((p) => (
            <li key={p} className="border-l-2 border-gold/40 pl-4">{p}</li>
          ))}
        </ul>
      </section>

      <section id="faq" className="scroll-mt-32 pt-20">
        <h2 className="font-display text-3xl text-foreground">Yang Sering Ditanyakan</h2>
        <dl className="mt-6 max-w-2xl divide-y divide-foreground/10 border-y hairline">
          {FAQ.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="text-sm font-medium text-foreground">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-foreground/70">{f.a}</dd>
            </div>
          ))}
        </dl>
        <a
          href={`https://wa.me/${ADMIN_WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block bg-foreground px-8 py-3.5 text-sm text-background transition-opacity hover:opacity-85"
        >
          Masih ada pertanyaan? Chat WhatsApp
        </a>
      </section>
    </div>
  );
}
