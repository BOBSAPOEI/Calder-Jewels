import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getCatalog } from "@/lib/catalog";

export const metadata = { title: "Admin — Calder Jewels" };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
          Admin
        </p>
        <h1 className="mt-3 font-display text-2xl text-foreground">
          Belum Dikonfigurasi
        </h1>
        <p className="mt-3 text-sm text-muted">
          Supabase belum disambungkan. Isi <code>.env.local</code> (lihat{" "}
          <code>.env.local.example</code>) lalu jalankan <code>supabase/schema.sql</code> di
          SQL Editor project kamu.
        </p>
      </div>
    );
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/admin");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name, email")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") redirect("/");

  const { data: users } = await supabase
    .from("profiles")
    .select("id, full_name, email, phone, role, created_at")
    .order("created_at", { ascending: false });

  const catalog = await getCatalog();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold-soft">
            Admin
          </p>
          <h1 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-muted">
            Masuk sebagai {profile.full_name || profile.email}.
          </p>
        </div>
        <Link
          href="/admin/products"
          className="bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Kelola Produk
        </Link>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <div className="border border-foreground/10 p-6">
          <p className="text-3xl font-display text-foreground">
            {users?.length ?? 0}
          </p>
          <p className="mt-1 text-sm text-muted">Total pengguna terdaftar</p>
        </div>
        <Link href="/admin/products" className="border border-foreground/10 p-6 transition-colors hover:border-foreground/30">
          <p className="text-3xl font-display text-foreground">
            {catalog.length}
          </p>
          <p className="mt-1 text-sm text-muted">Produk di katalog →</p>
        </Link>
        <div className="border border-foreground/10 p-6">
          <p className="text-3xl font-display text-foreground">
            {users?.filter((u) => u.role === "admin").length ?? 0}
          </p>
          <p className="mt-1 text-sm text-muted">Admin aktif</p>
        </div>
      </div>

      <h2 className="mt-14 font-display text-xl text-foreground">
        Pengguna Terdaftar
      </h2>
      <div className="mt-4 overflow-x-auto border border-foreground/10">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-foreground/10 text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-3">Nama</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">No. HP</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Bergabung</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((u) => (
              <tr key={u.id} className="border-b border-foreground/5">
                <td className="px-4 py-3">{u.full_name || "—"}</td>
                <td className="px-4 py-3">{u.email || "—"}</td>
                <td className="px-4 py-3">{u.phone || "—"}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      u.role === "admin"
                        ? "bg-foreground px-2 py-0.5 text-xs text-background"
                        : "text-muted"
                    }
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">
                  {new Date(u.created_at).toLocaleDateString("id-ID")}
                </td>
              </tr>
            ))}
            {(!users || users.length === 0) && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  Belum ada pengguna terdaftar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
