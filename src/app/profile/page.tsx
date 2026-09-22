"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { createClient } from "@/lib/supabase/client";
import { fadeUp } from "@/lib/motion";

function formatJoinDate(iso?: string) {
  if (!iso) return "-";
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ProfilePage() {
  const { profile, isAdmin, signOut, refreshProfile } = useAuth();
  const router = useRouter();

  const [fullName, setFullName] = useState(profile?.full_name ?? "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const supabase = createClient();
      const { error: dbError } = await supabase
        .from("profiles")
        .update({ full_name: fullName })
        .eq("id", profile.id);
      if (dbError) {
        setError(dbError.message);
      } else {
        await refreshProfile();
        setSaved(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    }
    setSaving(false);
  }

  async function handleSignOut() {
    await signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <motion.div {...fadeUp}>
      <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
        Akun Saya
      </p>
      <h1 className="mt-3 font-display text-3xl text-foreground">
        Profil Saya
      </h1>

      <form onSubmit={handleSave} className="mt-8 flex max-w-md flex-col gap-5">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">
            Nama Lengkap
          </span>
          <input
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setSaved(false);
            }}
            placeholder="Nama kamu"
            className="input-field"
          />
        </label>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">Email</span>
          <p className="text-sm text-foreground/70">{profile?.email || "-"}</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">No. HP</span>
          <p className="text-sm text-foreground/70">{profile?.phone || "-"}</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-wide text-muted">
            Bergabung Sejak
          </span>
          <p className="text-sm text-foreground/70">
            {formatJoinDate(profile?.created_at)}
          </p>
        </div>

        {isAdmin && (
          <div className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-wide text-muted">Peran</span>
            <p>
              <span className="bg-gold/15 px-2 py-0.5 text-xs uppercase tracking-wide text-gold-soft">
                Admin
              </span>
            </p>
          </div>
        )}

        {error && <p className="text-xs text-blush-deep">{error}</p>}
        {saved && <p className="text-xs text-gold-soft">Perubahan disimpan.</p>}

        <div className="mt-2 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {saving ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="border border-foreground/20 px-6 py-3 text-sm text-foreground transition-colors hover:border-foreground/50"
          >
            Keluar
          </button>
        </div>
      </form>
    </motion.div>
  );
}
