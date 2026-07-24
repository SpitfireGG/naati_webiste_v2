import { cn } from "../lib/utils";
import Button from "./Button";
import Hero3D from "./Hero3D";

const stats = [
  { value: "4.9/5", label: "Learner rating" },
  { value: "12,000+", label: "Students enrolled" },
  { value: "320+", label: "Courses available" },
  { value: "95%", label: "First-attempt pass rate" },
];

export default function Header({ className }: { className?: string }) {
  return (
    <main
      className={cn(
        "relative w-full max-w-[1440px] mx-auto px-[100px] max-xl:px-[60px] max-sm:px-[30px] overflow-x-clip",
        className
      )}
    >
      <div className="flex items-center justify-between gap-[40px] max-lg:flex-col max-lg:items-start">
        {/* ── Copy ─────────────────────────────────────────── */}
        <div className="relative z-10 flex max-w-[640px] flex-col items-start max-lg:max-w-none">
          <p className="rise-in rise-in-1 text-[15px] font-medium text-[#58645c]">
            NAATI CCL · PTE · IELTS · Tech · Business
          </p>

          <h1 className="rise-in rise-in-2 mt-[22px] text-[clamp(2.9rem,6.2vw,5.2rem)]/[1.04] font-medium tracking-[-0.02em] text-[#0a4a29]">
            Learn what <span className="marker">moves you</span> forward.
          </h1>

          <p className="rise-in rise-in-3 text-pretty mt-[28px] max-w-[480px] text-[19px]/[1.5] max-xl:text-[17px]/[1.5] text-[#58645c]">
            Bite-sized courses, certified tutors, and exam-accurate practice —
            from your first lesson to your five PR points, built to fit around
            real life.
          </p>

          <div className="rise-in rise-in-4 mt-[36px] flex items-center gap-[16px] max-sm:w-full max-sm:flex-col">
            <Button
              variant="tertiary"
              href="#contact"
              className="py-[18px] max-sm:w-full justify-center font-medium"
            >
              Book a free consultation
            </Button>
            <Button
              variant="secondary"
              href="#courses"
              className="py-[18px] max-sm:w-full justify-center"
            >
              Browse courses
            </Button>
          </div>

          {/* Stats — hairline-ruled editorial row */}
          <div className="rise-in rise-in-4 mt-[52px] max-xl:mt-[40px] w-full border-t border-[#dde6e0] pt-[26px]">
            <div className="flex items-start gap-[48px] max-xl:gap-[32px] max-md:grid max-md:grid-cols-2 max-md:gap-[24px]">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <p className="text-[30px]/[1.1] max-xl:text-[26px]/[1.1] font-medium text-[#0a4a29]">
                    {s.value}
                  </p>
                  <p className="mt-[6px] text-[14.5px] text-[#58645c]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 3D scene ─────────────────────────────────────── */}
        <div className="scene-in relative shrink-0 max-lg:mx-auto max-lg:mt-[10px]">
          <Hero3D className="h-[520px] w-[520px] max-xl:h-[440px] max-xl:w-[440px] max-lg:h-[420px] max-lg:w-[420px] max-sm:h-[340px] max-sm:w-[330px]" />
        </div>
      </div>
    </main>
  );
}
