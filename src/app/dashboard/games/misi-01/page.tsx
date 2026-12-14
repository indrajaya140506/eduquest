import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DashboardContainer from "@/components/layouts/dashboard/DashboardContainer";
import Diagnostik from "@/components/games/misi-01/Diagnostik";

async function DiagnostikContent() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: aktivitas, error: aktivitasError } = await supabase
    .from("aktivitas_belajar")
    .select("id, nama, slug")
    .eq("slug", "diagnostik")
    .single();

  if (aktivitasError || !aktivitas) {
    return <p>Aktivitas Diagnostik tidak ditemukan.</p>;
  }

  const { data: questions, error: questionsError } = await supabase
    .from("bank_soal")
    .select(
      `
      id,
      materi_id,
      pertanyaan,
      materi (judul, urutan),
      pilihan_jawaban (id, label, teks_jawaban)
    `,
    )
    .eq("aktivitas_id", aktivitas.id)
    .eq("aktif", true)
    .order("id", { ascending: true });

  if (questionsError) {
    return <p>Gagal memuat soal Diagnostik.</p>;
  }

  if (!questions?.length) {
    return <p>Soal Diagnostik belum tersedia.</p>;
  }

  return <Diagnostik questions={questions as any} aktivitasId={aktivitas.id} />;
}

export default function DiagnostikPage() {
  return (
    <DashboardContainer>
      <Suspense fallback={<p>Memuat Diagnostik...</p>}>
        <DiagnostikContent />
      </Suspense>
    </DashboardContainer>
  );
}
