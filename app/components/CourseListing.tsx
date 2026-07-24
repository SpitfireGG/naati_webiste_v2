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
type Level = "Beginner" | "Intermediate" | "All Levels";

type CourseItem = {
  category: CourseCategory;
  tag: string;
  title: string;
  author: string;
  level: Level;
  lessons: number;
  duration: string;
  students: string;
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
    author: "naati faculty",
    level: "All Levels",
    lessons: 42,
    duration: "18h 00m",
    students: "3.2k+",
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
    author: "pte experts",
    level: "Intermediate",
    lessons: 36,
    duration: "22h 10m",
    students: "2.1k+",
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
    author: "codecraft",
    level: "Beginner",
    lessons: 88,
    duration: "64h 00m",
    students: "1.4k+",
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
    author: "ledgerpro",
    level: "Beginner",
    lessons: 30,
    duration: "16h 00m",
    students: "900+",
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
    author: "linguaflow",
    level: "Beginner",
    lessons: 48,
    duration: "26h 00m",
    students: "1.1k+",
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
    author: "purepearl studio",
    level: "All Levels",
    lessons: 54,
    duration: "32h 00m",
    students: "850+",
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
    author: "ielts pros",
    level: "Intermediate",
    lessons: 40,
    duration: "24h 00m",
    students: "1.6k+",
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
    author: "market360",
    level: "All Levels",
    lessons: 46,
    duration: "28h 00m",
    students: "900+",
    rating: 4.7,
    price: "$229",
    originalPrice: "$340",
    tone: "dark",
    glyph: "business",
  },
  {
    category: "tech",
    tag: "Coding",
    title: "Python for Data Analysis",
    author: "codecraft",
    level: "Intermediate",
    lessons: 52,
    duration: "30h 00m",
    students: "780+",
    rating: 4.8,
    price: "$269",
    originalPrice: "$400",
    tone: "grey",
    glyph: "coding",
  },
];

const tones: Record<
  CoverTone,
  { bg: string; ink: string; accent: string }
> = {
  dark: { bg: "#0a4a29", ink: "#ffffff", accent: "#50bc7e" },
  lime: { bg: "#056839", ink: "#ffffff", accent: "#50bc7e" },
  grey: { bg: "#e8f6ee", ink: "#0a4a29", accent: "#056839" },
};

const levelDot: Record<Level, string> = {
  Beginner: "#50bc7e",
  Intermediate: "#f5a623",
  "All Levels": "#056839",
};

const glyphMap = {
  interpreting: GlyphInterpreting,
  test: GlyphTestPrep,
  languages: GlyphLanguages,
  coding: GlyphCoding,
  design: GlyphDesign,
  business: GlyphBusiness,
} as const;

const PAGE_SIZE = 6;

function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className={className}>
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
function UsersIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}

function Pill({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-[6px] rounded-[10px] border border-[#dbe6dd] bg-white px-[11px] py-[6px] text-[13px] text-[#566b5d]">
      <span className="text-[#056839]">{icon}</span>
      {children}
    </span>
  );
}

function CourseCard({ c }: { c: CourseItem }) {
  const tone = tones[c.tone];
  const Glyph = glyphMap[c.glyph];
  return (
    <article className="lift flex flex-col overflow-hidden rounded-[24px] border border-[#dbe6dd] bg-white shadow-[var(--shadow-e2)]">
      {/* Cover — brand illustration */}
      <div
        className="relative flex h-[196px] items-center justify-center overflow-hidden"
        style={{ backgroundColor: tone.bg }}
      >
        {/* rating — top left */}
        <span className="absolute left-[16px] top-[16px] z-10 flex items-center gap-[5px] rounded-full bg-white px-[10px] py-[5px] text-[13px] font-semibold text-[#0a4a29] shadow-[var(--shadow-e1)]">
          <StarIcon className="text-[#f5a623]" /> {c.rating}
        </span>
        {/* level — top right */}
        <span className="absolute right-[16px] top-[16px] z-10 flex items-center gap-[6px] rounded-full bg-white px-[11px] py-[5px] text-[12.5px] font-medium text-[#0a4a29] shadow-[var(--shadow-e1)]">
          <span className="h-[7px] w-[7px] rounded-full" style={{ background: levelDot[c.level] }} />
          {c.level}
        </span>
        {/* watermark short-code */}
        <span
          className="pointer-events-none absolute -bottom-[16px] left-[14px] select-none text-[92px]/[1] font-medium tracking-[-0.04em] opacity-[0.13]"
          style={{ color: tone.ink }}
          aria-hidden
        >
          {c.tag.split(" ")[0]}
        </span>
        <Glyph ink={tone.ink} accent={tone.accent} className="h-[140px] w-auto" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-[14px] p-[24px] max-xl:p-[20px]">
        <div>
          <h3 className="font-medium text-[19px]/[1.28] text-[#0a4a29]">{c.title}</h3>
          <p className="mt-[4px] text-[14px] text-[#566b5d]">
            by <span className="font-medium text-[#056839]">{c.author}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-[8px]">
          <Pill icon={<BookIcon />}>{c.lessons} Lessons</Pill>
          <Pill icon={<ClockIcon />}>{c.duration}</Pill>
          <Pill icon={<UsersIcon />}>{c.students} Students</Pill>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-[#e6efe8] pt-[18px]">
          <div className="flex items-baseline gap-[3px]">
            <span className="font-semibold text-[22px] text-[#0a4a29]">{c.price}</span>
            <span className="text-[13px] text-[#566b5d]">/lifetime</span>
          </div>
          <a
            href="#contact"
            className="rounded-[12px] bg-[#0a4a29] px-[18px] py-[10px] font-medium text-[14px] text-white no-underline transition-colors duration-300 hover:bg-[#056839]"
          >
            Enroll Now
          </a>
        </div>
      </div>
    </article>
  );
}

function ArrowBtn({
  dir,
  disabled,
  onClick,
}: {
  dir: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous page" : "Next page"}
      className={cn(
        "grid h-[46px] w-[46px] place-items-center rounded-[14px] border transition-all duration-300",
        disabled
          ? "border-[#dbe6dd] text-[#b6c7ba] cursor-not-allowed"
          : dir === "next"
            ? "border-[#0a4a29] bg-[#0a4a29] text-white hover:bg-[#056839] cursor-pointer"
            : "border-[#cfe3d6] bg-white text-[#0a4a29] hover:bg-[#e8f6ee] cursor-pointer"
      )}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {dir === "prev" ? <path d="M19 12H5M12 19l-7-7 7-7" /> : <path d="M5 12h14M12 5l7 7-7 7" />}
      </svg>
    </button>
  );
}

export default function CourseListing({ className }: { className?: string }) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>("all");
  const [page, setPage] = useState(0);

  const filtered =
    activeCategory === "all"
      ? courses
      : courses.filter((c) => c.category === activeCategory);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const safePage = Math.min(page, Math.max(0, pageCount - 1));
  const visible = filtered.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const selectCategory = (key: CourseCategory) => {
    setActiveCategory(key);
    setPage(0);
  };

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
        className="flex gap-[10px] items-center justify-center flex-wrap mb-[44px] max-sm:mb-[30px]"
      >
        {categories.map((cat) => (
          <button
            key={cat.key}
            role="tab"
            aria-selected={activeCategory === cat.key}
            onClick={() => selectCategory(cat.key)}
            className={cn(
              "rounded-full px-[20px] py-[10px] font-medium text-[15px] transition-all duration-300 cursor-pointer border",
              activeCategory === cat.key
                ? "bg-[#0a4a29] text-white border-[#0a4a29] shadow-[var(--shadow-e1)]"
                : "bg-white text-[#0a4a29] border-[#cfe3d6] hover:bg-[#e8f6ee]"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Course grid */}
      <div className="grid grid-cols-3 gap-[28px] max-xl:gap-[24px] max-lg:grid-cols-2 max-sm:grid-cols-1">
        {visible.map((course) => (
          <CourseCard key={course.title} c={course} />
        ))}
      </div>

      {/* Pagination */}
      {pageCount > 1 && (
        <div className="mt-[40px] flex items-center justify-center gap-[24px]">
          <div className="flex items-center gap-[8px]">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={`Page ${i + 1}`}
                aria-current={i === safePage}
                className={cn(
                  "h-[8px] rounded-full transition-all duration-300 cursor-pointer",
                  i === safePage ? "w-[28px] bg-[#0a4a29]" : "w-[8px] bg-[#cfe3d6] hover:bg-[#9ec7ac]"
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-[10px]">
            <ArrowBtn dir="prev" disabled={safePage === 0} onClick={() => setPage((p) => Math.max(0, p - 1))} />
            <ArrowBtn dir="next" disabled={safePage >= pageCount - 1} onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))} />
          </div>
        </div>
      )}

      <div className="flex justify-center mt-[44px]">
        <Button variant="primary" className="py-[19px] px-[35px]">
          Explore all 320 courses
        </Button>
      </div>
    </div>
  );
}
