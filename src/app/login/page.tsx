"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Method = "email" | "phone";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";

  const [method, setMethod] = useState<Method>("email");
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"input" | "otp">("input");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notConfigured, setNotConfigured] = useState(
    !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  function getSupabaseOrFlag() {
    try {
      return createClient();
    } catch {
      setNotConfigured(true);
      return null;
    }
  }

  async function handleGoogle() {
    setError(null);
    const supabase = getSupabaseOrFlag();
    if (!supabase) return;
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) setError(error.message);
    setLoading(false);
  }

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const supabase = getSupabaseOrFlag();
    if (!supabase) return;
    setLoading(true);

    const { error } =
      method === "email"
        ? await supabase.auth.signInWithOtp({ email: identifier })
        : await supabase.auth.signInWithOtp({ phone: identifier });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    setStep("otp");
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const supabase = getSupabaseOrFlag();
    if (!supabase) return;
    setLoading(true);

    const { error } =
      method === "email"
        ? await supabase.auth.verifyOtp({ email: identifier, token: otp, type: "email" })
        : await supabase.auth.verifyOtp({ phone: identifier, token: otp, type: "sms" });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-6 py-16">
      <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
        Calder Jewels
      </p>
      <h1 className="mt-3 font-display text-3xl text-foreground">
        Masuk ke Akun
      </h1>
      <p className="mt-2 text-sm text-muted">
        Simpan wishlist, lacak pesanan, dan checkout lebih cepat.
      </p>

      {notConfigured && (
        <p className="mt-6 border border-foreground/15 bg-surface p-4 text-xs leading-relaxed text-muted">
          Login belum aktif — Supabase belum dikonfigurasi di project ini.
          Lihat <code className="text-foreground">.env.local.example</code>{" "}
          untuk setup.
        </p>
      )}

      <button
        onClick={handleGoogle}
        disabled={loading || notConfigured}
        className="mt-8 flex items-center justify-center gap-3 border border-foreground/20 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground disabled:opacity-50"
      >
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 0 1 5.48 12c0-.73.13-1.43.36-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.93l3.66-2.84z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
        </svg>
        Lanjutkan dengan Google
      </button>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-foreground/10" />
        <span className="text-xs text-muted">atau</span>
        <div className="h-px flex-1 bg-foreground/10" />
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => {
            setMethod("email");
            setStep("input");
            setError(null);
          }}
          className={`flex-1 px-4 py-2 text-xs font-medium transition-colors ${
            method === "email"
              ? "bg-foreground text-background"
              : "border border-foreground/15 text-foreground/70"
          }`}
        >
          Email
        </button>
        <button
          onClick={() => {
            setMethod("phone");
            setStep("input");
            setError(null);
          }}
          className={`flex-1 px-4 py-2 text-xs font-medium transition-colors ${
            method === "phone"
              ? "bg-foreground text-background"
              : "border border-foreground/15 text-foreground/70"
          }`}
        >
          No. HP
        </button>
      </div>

      {step === "input" ? (
        <form onSubmit={handleSendOtp} className="mt-4 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-wide text-muted">
              {method === "email" ? "Alamat Email" : "Nomor WhatsApp"}
            </span>
            <input
              required
              type={method === "email" ? "email" : "tel"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={method === "email" ? "nama@email.com" : "+62812xxxxxxx"}
              className="input-field"
            />
          </label>
          {error && <p className="text-xs text-blush-deep">{error}</p>}
          <button
            type="submit"
            disabled={loading || notConfigured}
            className="bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {loading ? "Mengirim..." : "Kirim Kode"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="mt-4 flex flex-col gap-4">
          <p className="text-xs text-muted">
            Kode dikirim ke <span className="text-foreground">{identifier}</span>.
          </p>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs uppercase tracking-wide text-muted">
              Kode Verifikasi
            </span>
            <input
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              className="input-field tracking-[0.3em]"
              maxLength={6}
            />
          </label>
          {error && <p className="text-xs text-blush-deep">{error}</p>}
          <button
            type="submit"
            disabled={loading || notConfigured}
            className="bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {loading ? "Memverifikasi..." : "Verifikasi & Masuk"}
          </button>
          <button
            type="button"
            onClick={() => setStep("input")}
            className="text-xs text-muted underline-offset-4 hover:underline"
          >
            Ganti {method === "email" ? "email" : "nomor HP"}
          </button>
        </form>
      )}

      <p className="mt-8 text-center text-xs text-muted">
        <Link href="/" className="underline-offset-4 hover:underline">
          Kembali ke beranda
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
