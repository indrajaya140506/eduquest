"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;

      setMessage(
        "Jika email terdaftar, tautan pemulihan password akan dikirim. Silakan periksa kotak masuk atau folder spam.",
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan. Silakan coba kembali.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Lupa Password?">
      <form onSubmit={handleReset} className="space-y-5 font-serif">
        <p className="text-center text-sm leading-relaxed text-slate-400">
          Masukkan email yang terdaftar pada akun EduQuest untuk menerima tautan
          pemulihan password.
        </p>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan email Anda"
            required
            className="h-12 w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 text-sm text-white outline-none transition-colors focus:border-[#8ECAE6]"
          />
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
          {loading ? "Mengirim..." : "Kirim Link Reset Password"}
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
    </AuthLayout>
  );
}
