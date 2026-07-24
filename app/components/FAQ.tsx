"use client";

import { useState } from "react";
import { cn } from "@/app/lib/utils";
import Button from "./Button";

type QA = { q: string; a: string };

const faqs: QA[] = [
  {
    q: "Do I need any prior experience before starting a course?",
    a: "Not at all. Every program starts from the fundamentals and builds up, and each course page lists exactly what's assumed on day one. If you're unsure where to begin, a free consultation will place you on the right track.",
  },
  {
    q: "Are classes self-paced, or do I attend live sessions?",
    a: "Both. Core lessons are self-paced with lifetime access, so you learn around work and family. Live tutorials and mock tests run every week for extra guidance whenever you want it.",
  },
  {
    q: "How long will I have access to the course materials?",
    a: "Forever. Once you enroll you keep lifetime access to lessons, updates, and practice material — including any new content we add to that course later.",
  },
  {
    q: "Are your certificates recognised for PR and career goals?",
    a: "Our NAATI CCL and test-prep programs are built to the current official criteria, and our completion certificates are widely accepted by employers. For the 5 PR points, we prepare you specifically for the accredited NAATI CCL test.",
  },
  {
    q: "Can I get one-on-one help from a tutor?",
    a: "Yes. Every learner can book one-on-one sessions with certified tutors, and our community forum is monitored daily so you're never stuck for long.",
  },
  {
    q: "What if a course turns out not to be right for me?",
    a: "Your first course is on us, and if a paid program isn't the right fit within the first 7 days we'll refund it — no forms, no fuss.",
  },
];

function Toggle({ open }: { open: boolean }) {
  return (
    <span
      className={cn(
        "relative grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full transition-colors duration-300",
        open ? "bg-[#056839]" : "bg-[#e8f6ee]"
      )}
      aria-hidden
    >
      <span
        className={cn(
          "absolute h-[2.5px] w-[16px] rounded-full transition-colors duration-300",
          open ? "bg-white" : "bg-[#0a4a29]"
        )}
      />
      <span
        className={cn(
          "absolute h-[16px] w-[2.5px] rounded-full transition-all duration-300",
          open ? "rotate-90 bg-white opacity-0" : "bg-[#0a4a29]"
        )}
      />
    </span>
  );
}

export default function FAQ({ className }: { className?: string }) {
  const [open, setOpen] = useState<number>(0);

  return (
    <section
      id="faq"
      className={cn(
        "w-full max-w-[1440px] mx-auto px-[100px] max-xl:px-[60px] max-sm:px-[30px] scroll-mt-[40px]",
        className
      )}
    >
      <div className="grid grid-cols-[0.85fr_1.15fr] gap-[56px] max-lg:grid-cols-1 max-lg:gap-[36px] items-start">
        {/* Left rail — intro + support card */}
        <div className="max-lg:max-w-[560px]">
          <span className="chip text-[14px] text-[#0a4a29]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#50bc7e]" />
            Frequently asked
          </span>
          <h2 className="mt-[20px] text-[clamp(2rem,4vw,2.9rem)]/[1.08] font-medium tracking-[-0.02em] text-[#0a4a29]">
            Everything you need,{" "}
            <span className="underline-brand">before you ask</span>.
          </h2>
          <p className="text-pretty mt-[18px] text-[17px]/[1.6] text-[#566b5d] max-w-[400px]">
            Still weighing it up? These are the questions learners ask us most.
            Can&apos;t find yours — we&apos;re one message away.
          </p>

          <div className="mt-[28px] rounded-[24px] border border-[#dbe6dd] bg-[#e8f6ee] p-[28px] max-lg:max-w-[400px]">
            <p className="text-[18px] font-medium text-[#0a4a29]">
              Still have a question?
            </p>
            <p className="mt-[6px] text-[15px]/[1.5] text-[#566b5d]">
              Talk to an advisor and get a plan tailored to your goal — free.
            </p>
            <Button
              variant="tertiary"
              href="#contact"
              className="mt-[20px] py-[14px] px-[26px] text-[16px]"
            >
              Book a free consultation
            </Button>
          </div>
        </div>

        {/* Right — accordion */}
        <div className="flex flex-col gap-[14px]">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={cn(
                  "rounded-[22px] border transition-all duration-300",
                  isOpen
                    ? "border-[#cfe3d6] bg-white shadow-[var(--shadow-e2)]"
                    : "border-[#dbe6dd] bg-white/70 hover:bg-white hover:shadow-[var(--shadow-e1)]"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-[20px] px-[28px] py-[24px] max-sm:px-[22px] max-sm:py-[20px] text-left cursor-pointer"
                >
                  <span className="text-[19px] max-sm:text-[17px] font-medium text-[#0a4a29]">
                    {item.q}
                  </span>
                  <Toggle open={isOpen} />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-[28px] pb-[26px] max-sm:px-[22px] max-sm:pb-[22px] pr-[70px] max-sm:pr-[22px] text-[16px]/[1.6] text-[#566b5d]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
