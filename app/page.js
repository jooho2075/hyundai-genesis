<<<<<<< Updated upstream
=======
import Image from "next/image";
import { Suspense } from "react";
>>>>>>> Stashed changes
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#0b0b0b] px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_55%)]" />
      <main className="relative flex w-full max-w-6xl flex-col items-center gap-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex w-full flex-col gap-8">
          <div className="h-px w-full max-w-[620px] bg-white/70" />
          <div className="h-px w-full max-w-[620px] bg-white/70" />
        </div>

        <div className="flex w-full max-w-sm flex-col items-start gap-6">
          <h1 className="text-3xl ml-auto font-medium tracking-[0.2em] text-white/90 sm:text-4xl">
            GENESIS G80
          </h1>
          <Link
            href="/bespoke/engine"
            className="group inline-flex w-full items-center gap-3 text-lg font-semibold uppercase tracking-[0.2em] text-white/80 transition hover:text-white"
          >
            <span className="text-sm ml-auto font-medium">Create</span>

          </Link>
        </div>
        {/* 하단 예상 견적 / 이전,다음 버튼 */}        
<<<<<<< Updated upstream
=======
        {/* 하단 예상 견적 / 이전,다음 버튼 */}        
>>>>>>> Stashed changes
      </main>
    </div>
  );
}
