"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [recoveryReady, setRecoveryReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    const verifyRecovery = async () => {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");

      if (!code) {
        if (active) {
          setError(
            "Tautan pemulihan tidak valid atau sudah kedaluwarsa. Silakan minta tautan baru.",
          );
          setChecking(false);
        }
        return;
      }

      const { error } = await supabase.auth.exchangeCodeForSession(code);

      if (!active) return;

      if (error) {
        setError(
          "Tautan pemulihan tidak valid atau sudah kedaluwarsa. Silakan minta tautan baru.",
        );
      } else {
        setRecoveryReady(true);
        window.history.replaceState({}, "", "/reset-password");
      }

      setChecking(false);
    };

    verifyRecovery();

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (password.length < 8) {
      setError("Password minimal harus 8 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak sama.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) throw error;

      setMessage("Password berhasil diperbarui. Silakan login kembali.");

      setTimeout(() => {
        router.push("/login");
        router.refresh();
      }, 2000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal memperbarui password. Silakan coba kembali.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Buat Password Baru">
      {checking ? (
        <p className="py-6 text-center text-sm text-slate-400">
          Memverifikasi tautan pemulihan...
        </p>
      ) : !recoveryReady ? (
        <div className="space-y-5 font-serif">
          <p className="text-center text-sm leading-relaxed text-red-400">
            {error}
          </p>

          <Link
            href="/forgot-password"
            className="flex h-12 w-full items-center justify-center rounded-lg bg-[#8ECAE6] text-sm font-semibold text-[#09090b] hover:bg-[#a8d9ed]"
          >
            Minta Link Pemulihan Baru
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 font-serif">
          <p className="text-center text-sm leading-relaxed text-slate-400">
            Silakan buat password baru untuk akun EduQuest Anda. Pastikan
            password mudah diingat dan tetap aman.
          </p>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Password Baru
            </label>

            <div className="flex h-12 items-center rounded-lg border border-white/10 bg-white/[0.04] px-4 transition-colors focus-within:border-[#8ECAE6]">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                placeholder="Masukkan password baru"
                required
                minLength={8}
                className="h-full w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="ml-2 text-slate-500 hover:text-[#8ECAE6]"
                aria-label={
                  showPassword ? "Sembunyikan password" : "Tampilkan password"
                }
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Konfirmasi Password Baru
            </label>

            <div className="flex h-12 items-center rounded-lg border border-white/10 bg-white/[0.04] px-4 transition-colors focus-within:border-[#8ECAE6]">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                placeholder="Ulangi password baru"
                required
                minLength={8}
                className="h-full w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="ml-2 text-slate-500 hover:text-[#8ECAE6]"
                aria-label={
                  showConfirmPassword
                    ? "Sembunyikan password"
                    : "Tampilkan password"
                }
              >
                {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {message && (
            <p className="rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-400">
              {message}
            </p>
          )}

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-lg bg-[#8ECAE6] text-sm font-semibold text-[#09090b] transition-colors hover:bg-[#a8d9ed] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Menyimpan..." : "Simpan Password Baru"}
          </button>

          <p className="pt-2 text-center text-sm text-slate-400">
            Ingat password Anda?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#8ECAE6] hover:text-white"
            >
              Login
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}
