import Link from "next/link";
import { ADMIN_WHATSAPP_NUMBER } from "@/lib/whatsapp";

const COLUMNS = [
  {
    title: "Koleksi",
    links: [
      { href: "/products?category=Baru", label: "Baru" },
      { href: "/products?category=Cincin", label: "Cincin" },
      { href: "/products?category=Kalung", label: "Kalung" },
      { href: "/products?category=Gelang", label: "Gelang" },
      { href: "/products?category=Anting", label: "Anting" },
    ],
  },
  {
    title: "Bantuan",
    links: [
      { href: "/bantuan#ukuran", label: "Panduan Ukuran" },
      { href: "/bantuan#pengiriman", label: "Pengiriman & Retur" },
      { href: "/bantuan#perawatan", label: "Perawatan Perhiasan" },
      { href: "/bantuan#faq", label: "FAQ" },
    ],
  },
  {
    title: "Calder",
    links: [
      { href: "/stores", label: "Bengkel & Showroom" },
      { href: "/profile", label: "Akun Saya" },
      { href: "/wishlist", label: "Wishlist" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="max-w-sm text-sm leading-relaxed text-background/60">
              Bengkel perhiasan kecil di Surabaya. Ada pertanyaan sebelum
              order? Langsung chat aja, yang balas orang yang ikut mengecek
              pesananmu.
            </p>
            <a
              href={`https://wa.me/${ADMIN_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block border border-background/30 px-6 py-3 text-xs uppercase tracking-[0.2em] transition-colors hover:border-background hover:bg-background hover:text-foreground"
            >
              Chat WhatsApp
            </a>
            <p className="mt-6 text-xs text-background/50">
              <a href="mailto:hello@calderjewels.id" className="hover:text-background">
                hello@calderjewels.id
              </a>
              <span className="mx-2">·</span>Surabaya, Jawa Timur
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] uppercase tracking-[0.3em] text-background/50">
                {col.title}
              </h4>
              <ul className="mt-5 flex flex-col gap-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-background/80 transition-colors hover:text-background"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          aria-hidden
          className="mt-20 select-none whitespace-nowrap font-display text-[14vw] leading-none tracking-tight text-background/[0.07] lg:text-[13rem]"
        >
          Calder Jewels
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-background/10 pt-8 text-xs text-background/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Calder Jewels.</p>
          <p>Balas WhatsApp biasanya di bawah 1 jam, jam kerja.</p>
        </div>
      </div>
    </footer>
  );
}
