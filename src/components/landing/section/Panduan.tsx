import Link from "next/link";
import { ArrowRight, Orbit, Sparkles, Rocket } from "lucide-react";
import Container from "@/components/layouts/container";

export default function Panduan() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-20 overflow-hidden bg-[#09090b] py-24"
    >
      {/* ANIMASI BINTANG */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 12 }).map((_, index) => (
          <span
            key={index}
            className="absolute h-[3px] w-[3px] animate-pulse rounded-full bg-white shadow-[0_0_8px_#8ECAE6]"
            style={{
              top: `${(index * 37 + 12) % 95}%`,
              left: `${(index * 53 + 8) % 95}%`,
              animationDelay: `${index * 0.25}s`,
              opacity: 0.7,
            }}
          />
        ))}
      </div>

      <Container className="relative z-10">
        <div className="w-full">
          {/* JUDUL DAN GARIS */}
          <div className="flex items-center gap-6">
            <h2 className="shrink-0 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Mengenal Tata Surya
            </h2>

            <div className="h-px flex-1 bg-white/15" />
          </div>

          {/* KONTEN */}
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
            {/* BAGIAN KIRI */}
            <div className="max-w-xl">
              <p className="text-base leading-8 text-slate-400">
                Jelajahi keindahan tata surya dan kenali berbagai planet yang
                mengelilingi Matahari. Pelajari karakteristik, urutan, serta
                keunikan setiap planet melalui pengalaman pembelajaran
                interaktif.
              </p>

              {/* FITUR 1 */}
              <div className="mt-9 space-y-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#8ECAE6]/20 bg-[#8ECAE6]/10 text-[#8ECAE6]">
                    <Orbit size={25} />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Mengenal Planet
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Pelajari karakteristik unik dari setiap planet di tata
                      surya kita.
                    </p>
                  </div>
                </div>

                {/* FITUR 2 */}
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#8ECAE6]/20 bg-[#8ECAE6]/10 text-[#8ECAE6]">
                    <Sparkles size={25} />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Fakta Menarik
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Temukan berbagai fakta seru dan menakjubkan tentang benda
                      langit.
                    </p>
                  </div>
                </div>

                {/* FITUR 3 */}
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#8ECAE6]/20 bg-[#8ECAE6]/10 text-[#8ECAE6]">
                    <Rocket size={25} />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Belajar Interaktif
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Dapatkan pengalaman belajar yang seru dengan kuis, game,
                      dan materi interaktif.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* BAGIAN KANAN - ILUSTRASI */}
            <div className="relative flex items-center justify-center">
              {/* GLOW BACKGROUND */}
              <div className="absolute h-72 w-72 rounded-full bg-[#1D4ED8]/10 blur-[100px]" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
