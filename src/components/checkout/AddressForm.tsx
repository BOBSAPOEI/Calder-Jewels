"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export type Address = {
  name: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

export default function AddressForm({
  value,
  onChange,
  onNext,
}: {
  value: Address;
  onChange: (address: Address) => void;
  onNext: () => void;
}) {
  function set<K extends keyof Address>(key: K, val: Address[K]) {
    onChange({ ...value, [key]: val });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onNext();
  }

  return (
    <motion.form {...fadeUp} onSubmit={handleSubmit} className="flex flex-col gap-5">
      <h2 className="font-display text-2xl text-foreground">Alamat Pengiriman</h2>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs uppercase tracking-wide text-muted">Nama Penerima</span>
        <input
          required
          value={value.name}
          onChange={(e) => set("name", e.target.value)}
          className="input-field"
          placeholder="Nama lengkap"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs uppercase tracking-wide text-muted">No. WhatsApp</span>
        <input
          required
          type="tel"
          value={value.phone}
          onChange={(e) => set("phone", e.target.value)}
          className="input-field"
          placeholder="08xx xxxx xxxx"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs uppercase tracking-wide text-muted">Alamat Lengkap</span>
        <textarea
          required
          rows={3}
          value={value.address}
          onChange={(e) => set("address", e.target.value)}
          className="input-field resize-none"
          placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan"
        />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">Kota</span>
          <input
            required
            value={value.city}
            onChange={(e) => set("city", e.target.value)}
            className="input-field"
            placeholder="Surabaya"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">Kode Pos</span>
          <input
            required
            value={value.postalCode}
            onChange={(e) => set("postalCode", e.target.value)}
            className="input-field"
            placeholder="60241"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-2 self-start bg-foreground px-8 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
      >
        Lanjut ke Pengiriman
      </button>
    </motion.form>
  );
}
