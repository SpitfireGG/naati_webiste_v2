"use client";

import { useState } from "react";
import { cn } from "@/app/lib/utils";
import Button from "./Button";
import {
  GlyphInterpreting,
  GlyphTestPrep,
  GlyphLanguages,
  GlyphCoding,
  GlyphDesign,
  GlyphBusiness,
} from "./CategoryGlyphs";

type CourseCategory = "all" | "test" | "lang" | "tech" | "biz" | "design";
type CoverTone = "dark" | "lime" | "grey";

type CourseItem = {
  category: CourseCategory;
  tag: string;
  title: string;
  lessons: number;
  hours: number;
  rating: number;
  price: string;
  originalPrice: string;
  tone: CoverTone;
  glyph: "interpreting" | "test" | "languages" | "coding" | "design" | "business";
};

const categories: { key: CourseCategory; label: string }[] = [
  { key: "all", label: "All courses" },
  { key: "test", label: "Test Prep" },
  { key: "lang", label: "Languages" },
  { key: "tech", label: "Technology" },
  { key: "biz", label: "Business" },
  { key: "design", label: "Creative" },
];

const courses: CourseItem[] = [
  {
    category: "lang",
    tag: "NAATI CCL",
    title: "NAATI CCL Complete Mastery",
    lessons: 42,
    hours: 18,
    rating: 4.9,
    price: "$249",
    originalPrice: "$390",
    tone: "dark",
    glyph: "interpreting",
  },
  {
    category: "test",
    tag: "PTE",
    title: "PTE Academic — 79+ Booster",
    lessons: 36,
    hours: 22,
    rating: 4.8,
    price: "$199",
    originalPrice: "$320",
    tone: "lime",
    glyph: "test",
  },
  {
    category: "tech",
    tag: "Coding",
    title: "Full-Stack Web Development",
    lessons: 88,
    hours: 64,
    rating: 4.9,
    price: "$349",
    originalPrice: "$520",
    tone: "grey",
    glyph: "coding",
  },
  {
    category: "biz",
    tag: "Finance",
    title: "Bookkeeping & Xero Essentials",
    lessons: 30,
    hours: 16,
    rating: 4.7,
    price: "$179",
    originalPrice: "$260",
    tone: "lime",
    glyph: "business",
  },
  {
    category: "lang",
    tag: "Languages",
    title: "Conversational Mandarin A1–A2",
    lessons: 48,
    hours: 26,
    rating: 4.8,
    price: "$159",
    originalPrice: "$240",
    tone: "grey",
    glyph: "languages",
  },
  {
    category: "design",
    tag: "Creative",
    title: "UI/UX Design from Scratch",
    lessons: 54,
    hours: 32,
    rating: 4.9,
    price: "$289",
    originalPrice: "$430",
    tone: "dark",
    glyph: "design",
  },
  {
    category: "test",
    tag: "IELTS",
    title: "IELTS Band 7+ Intensive",
    lessons: 40,
    hours: 24,
    rating: 4.8,
    price: "$189",
    originalPrice: "$300",
    tone: "grey",
    glyph: "test",
  },
  {
    category: "biz",
    tag: "Business",
    title: "Digital Marketing Launchpad",
    lessons: 46,
    hours: 28,
    rating: 4.7,
    price: "$229",
    originalPrice: "$340",
    tone: "dark",
    glyph: "business",
  },
];

/* Cover palette per tone — strictly the brand triad */
const tones: Record<
  CoverTone,
  { bg: string; ink: string; accent: string; tagClass: string }
> = {
  dark: {
    bg: "#0a4a29",
    ink: "#ffffff",
    accent: "#50bc7e",
    tagClass: "bg-[#50bc7e] text-[#0a4a29]",
  },
  lime: {
    bg: "#056839",
    ink: "#ffffff",
    accent: "#50bc7e",
    tagClass: "bg-[#0a4a29] text-white",
  },
  grey: {
    bg: "#e8f6ee",
    ink: "#0a4a29",
    accent: "#056839",
    tagClass: "bg-[#0a4a29] text-white",
  },
};

const glyphMap = {
  interpreting: GlyphInterpreting,
  test: GlyphTestPrep,
  languages: GlyphLanguages,
  coding: GlyphCoding,
  design: GlyphDesign,
  business: GlyphBusiness,
} as const;

function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2l2.9 6 6.6.6-5 4.4 1.5 6.4L12 16.9 5.9 19.4 7.4 13l-5-4.4 6.6-.6L12 2Z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 5a2 2 0 012-2h6v16H6a2 2 0 00-2 2V5Z" strokeLinejoin="round" />
      <path d="M20 5a2 2 0 00-2-2h-6v16h6a2 2 0 012 2V5Z" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function CourseListing({ className }: { className?: string }) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>("all");

  const filteredCourses =
    activeCategory === "all"
      ? courses
      : courses.filter((c) => c.category === activeCategory);

  return (
    <div
      className={cn(
        "w-full max-w-[1440px] mx-auto px-[100px] max-xl:px-[60px] max-sm:px-[30px] scroll-mt-[40px]",
        className
      )}
      id="courses"
    >
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Course categories"
        className="flex gap-[10px] items-center justify-center flex-wrap mb-[48px] max-sm:mb-[32px]"
      >
        {categories.map((cat) => (
          <button
            key={cat.key}
            role="tab"
            aria-selected={activeCategory === cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={cn(
              "border border-[#0a4a29] border-solid rounded-[14px] px-[22px] py-[9px] font-medium text-[16px] transition-all duration-300 cursor-pointer",
              activeCategory === cat.key
                ? "bg-[#0a4a29] text-[#50bc7e] shadow-[0px_3px_0px_0px_#0a4a29]"
                : "bg-transparent text-[#0a4a29] hover:bg-[#e8f6ee]"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Course grid */}
      <div className="grid grid-cols-2 gap-[40px] max-xl:gap-[30px] max-lg:grid-cols-1">
        {filteredCourses.map((course) => {
          const tone = tones[course.tone];
          const Glyph = glyphMap[course.glyph];
          return (
            <article
              key={course.title}
              className="lift bg-white border border-[#0a4a29] border-solid rounded-[26px] shadow-[0px_5px_0px_0px_#0a4a29] overflow-hidden flex flex-col"
            >
              {/* Cover — typographic panel in the brand triad */}
              <div
                className="relative flex h-[190px] items-center justify-end overflow-hidden pr-[36px] max-sm:pr-[20px]"
                style={{ backgroundColor: tone.bg }}
              >
                <span
                  className={cn(
                    "absolute top-[18px] left-[20px] px-[12px] py-[5px] rounded-[7px] font-medium text-[13.5px]",
                    tone.tagClass
                  )}
                >
                  {course.tag}
                </span>
                {/* Oversized short-code, editorial */}
                <span
                  className="pointer-events-none absolute -bottom-[14px] left-[16px] select-none text-[86px]/[1] font-medium tracking-[-0.04em] opacity-[0.14]"
                  style={{ color: tone.ink }}
                  aria-hidden
                >
                  {course.tag.split(" ")[0]}
                </span>
                <Glyph
                  ink={tone.ink}
                  accent={tone.accent}
                  className="h-[150px] w-auto shrink-0"
                />
              </div>

              {/* Body */}
              <div className="flex flex-col gap-[14px] p-[30px] max-xl:p-[24px] flex-1">
                <h3 className="font-medium text-[22px]/[1.25] text-[#0a4a29]">
                  {course.title}
                </h3>

                <div className="flex items-center gap-[16px] text-[14px] text-[#58645c]">
                  <span className="flex items-center gap-[6px]">
                    <BookIcon /> {course.lessons} lessons
                  </span>
                  <span className="flex items-center gap-[6px]">
                    <ClockIcon /> {course.hours}h
                  </span>
                  <span className="flex items-center gap-[5px] font-medium text-[#0a4a29]">
                    <StarIcon /> {course.rating}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-[#dde6e0] pt-[16px]">
                  <div className="flex items-baseline gap-[8px]">
                    <span className="font-medium text-[24px] text-[#0a4a29]">{course.price}</span>
                    <span className="text-[15px] text-[#58645c] line-through">
                      {course.originalPrice}
                    </span>
                  </div>
                  <a
                    href="#contact"
                    className="group/enroll flex items-center gap-[8px] rounded-[12px] border border-[#0a4a29] px-[18px] py-[8px] font-medium text-[15px] text-[#0a4a29] no-underline transition-colors duration-300 hover:bg-[#056839] hover:border-[#056839] hover:text-white"
                  >
                    Enroll <ArrowIcon />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex justify-center mt-[48px]">
        <Button variant="primary" className="py-[19px] px-[35px]">
          Explore all 320 courses
        </Button>
      </div>
    </div>
  );
}
