import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t hairline bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-display text-xl text-foreground">
              Calder <span className="text-gradient-gold">Jewels</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Bengkel perhiasan kecil di Surabaya. Ada pertanyaan sebelum
              order? Langsung chat aja, bukan admin bot.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-foreground">Koleksi</h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted">
              <li><Link href="/products?category=Cincin" className="hover:text-gold-soft">Cincin</Link></li>
              <li><Link href="/products?category=Kalung" className="hover:text-gold-soft">Kalung</Link></li>
              <li><Link href="/products?category=Gelang" className="hover:text-gold-soft">Gelang</Link></li>
              <li><Link href="/products?category=Anting" className="hover:text-gold-soft">Anting</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-foreground">Bantuan</h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted">
              <li><Link href="/stores" className="hover:text-gold-soft">Toko Kami</Link></li>
              <li>Panduan Ukuran</li>
              <li>Pengiriman & Retur</li>
              <li>Perawatan Perhiasan</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium text-foreground">Hubungi Kami</h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted">
              <li>WhatsApp: +62 812-3456-7890</li>
              <li>hello@calderjewels.id</li>
              <li>Surabaya, Jawa Timur</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t hairline pt-8 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Calder Jewels.</p>
          <p>Balas WhatsApp biasanya di bawah 1 jam, jam kerja.</p>
        </div>
      </div>
    </footer>
  );
}
