"use client";

import { useState } from "react";
import { cn } from "@/app/lib/utils";
import Button from "./Button";

type CourseCategory = "all" | "test" | "lang" | "tech" | "biz" | "design";

type CourseItem = {
  category: CourseCategory;
  tag: string;
  title: string;
  lessons: number;
  hours: number;
  rating: number;
  price: string;
  originalPrice: string;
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
  },
];

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#EFA73A">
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

function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#E1633A">
      <path d="M12 21S4 14.5 4 8.8A4.8 4.8 0 0112 6a4.8 4.8 0 018 2.8C20 14.5 12 21 12 21Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

const tagColors: Record<string, string> = {
  "NAATI CCL": "bg-[#F8D9CB] text-[#C44F2A]",
  PTE: "bg-[#FAE6BE] text-[#9a6712]",
  Coding: "bg-[#DFE8D6] text-[#5E7E5C]",
  Finance: "bg-[#F8D9CB] text-[#C44F2A]",
  Languages: "bg-[#FAE6BE] text-[#9a6712]",
  Creative: "bg-[#DFE8D6] text-[#5E7E5C]",
  IELTS: "bg-[#F8D9CB] text-[#C44F2A]",
  Business: "bg-[#FAE6BE] text-[#9a6712]",
};

const gradients: Record<string, string> = {
  lang: "linear-gradient(135deg, #E1633A, #EFA73A)",
  test: "linear-gradient(135deg, #EFA73A, #f3c97a)",
  tech: "linear-gradient(135deg, #5E7E5C, #9bbf86)",
  biz: "linear-gradient(135deg, #7A6557, #caa98f)",
  design: "linear-gradient(135deg, #5E7E5C, #7fa07c)",
};

export default function CourseListing({ className }: { className?: string }) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>("all");

  const filteredCourses =
    activeCategory === "all"
      ? courses
      : courses.filter((c) => c.category === activeCategory);

  return (
    <div
      className={cn(
        "px-[100px] max-xl:px-[60px] max-sm:px-[30px] scroll-mt-[40px]",
        className
      )}
      id="courses"
    >
      {/* Tabs */}
      <div className="flex gap-[12px] items-center justify-center flex-wrap mb-[40px]">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={cn(
              "border border-[#191a23] border-solid rounded-[14px] px-[25px] py-[10px] font-medium text-[18px] text-black transition-colors cursor-pointer",
              activeCategory === cat.key
                ? "bg-[#191a23] text-white"
                : "bg-transparent hover:bg-[#f5f5f5]"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-2 gap-[40px] max-xl:gap-[30px] max-lg:grid-cols-1">
        {filteredCourses.map((course, index) => (
          <div
            key={index}
            className="bg-white border border-[#191a23] border-solid rounded-[45px] shadow-[0px_5px_0px_0px_#191a23] overflow-hidden flex flex-col"
          >
            {/* Course Image Placeholder */}
            <div
              className="relative h-[200px] flex items-center justify-center"
              style={{ background: gradients[course.category] || gradients.lang }}
            >
              <span
                className={cn(
                  "absolute top-[20px] left-[20px] px-[14px] py-[6px] rounded-[7px] font-medium text-[14px]",
                  tagColors[course.tag] || "bg-[#F8D9CB] text-[#C44F2A]"
                )}
              >
                {course.tag}
              </span>
              <span className="absolute top-[20px] right-[20px] w-[34px] h-[34px] rounded-full bg-white flex items-center justify-center shadow-[0px_2px_8px_rgba(0,0,0,0.1)]">
                <HeartIcon />
              </span>
            </div>

            {/* Course Content */}
            <div className="flex flex-col gap-[16px] p-[34px] max-xl:p-[25px] flex-1">
              <h3 className="font-medium text-[22px] leading-[1.27] text-black">
                {course.title}
              </h3>

              {/* Meta */}
              <div className="flex items-center gap-[16px] text-[14px] text-[#898989]">
                <span className="flex items-center gap-[6px]">
                  <BookIcon /> {course.lessons} lessons
                </span>
                <span className="flex items-center gap-[6px]">
                  <ClockIcon /> {course.hours}h
                </span>
                <span className="flex items-center gap-[4px] text-[#EFA73A]">
                  <StarIcon /> {course.rating}
                </span>
              </div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between mt-auto pt-[16px] border-t border-[#191a23]">
                <div className="flex items-baseline gap-[8px]">
                  <span className="font-medium text-[24px] text-black">{course.price}</span>
                  <span className="text-[16px] text-[#898989] line-through">{course.originalPrice}</span>
                </div>
                <a
                  href="#contact"
                  className="flex items-center gap-[6px] font-medium text-[16px] text-[#C44F2A] no-underline"
                >
                  Enrol <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="flex justify-center mt-[40px]">
        <Button variant="primary" className="py-[19px] px-[35px]">
          Explore all 320 courses
        </Button>
      </div>
    </div>
  );
}
