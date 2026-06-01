import { cn } from "../lib/utils";
import Button from "./Button";
import HeaderIllustration from "@/app/assets/illustrations/header.svg";

export default function Header({ className }: { className?: string }) {
  return (
    <main
      className={cn(
        "flex items-center max-md:flex-col justify-between gap-[20px] px-[100px] max-xl:px-[60px] max-sm:px-[30px] py-0 relative w-full max-w-[1440px] mx-auto",
        className
      )}
    >
      <div className="flex flex-col gap-[35px] max-xl:gap-[25px] items-start relative shrink-0 flex-1 pb-[34px] max-md:pb-0 max-w-[531px] max-md:max-w-none">
        <h1 className="font-medium relative shrink-0 text-[60px]/[normal] max-xl:text-[48px]/[1] whitespace-pre-wrap">
          Learn the skills that shape your future
        </h1>
        <svg
          viewBox="0 0 601 515"
          className="hidden max-md:block mx-auto max-w-[480px] -mb-[25px]"
        >
          <use href="#header-illustration" />
        </svg>
        <p className="font-normal relative shrink-0 text-[20px]/[28px] max-xl:text-[16px]/[24px] max-w-[498px] max-md:max-w-none whitespace-pre-wrap">
          From NAATI CCL and English exams to coding, design and business —
          NAATI EXCELLENCE ACADEMY pairs you with expert tutors and bite-sized
          courses you can actually finish around real life.
        </p>
        <div className="flex items-center gap-[20px] max-md:flex-col max-md:w-full">
          <Button
            variant="primary"
            className="py-[19px] pr-[36px] max-md:w-full justify-center"
          >
            Book a free consultation
          </Button>
          <Button
            variant="secondary"
            href="#services"
            className="py-[19px] pr-[36px] max-md:w-full justify-center"
          >
            Browse courses
          </Button>
        </div>
        {/* Why us stats */}
        <div className="flex items-center gap-[40px] max-xl:gap-[25px] max-md:flex-wrap">
          <div className="flex flex-col items-start">
            <p className="font-medium text-[30px] leading-[normal] text-black">4.9/5</p>
            <p className="font-normal text-[16px] leading-[normal] text-[#898989]">Learner rating</p>
          </div>
          <div className="flex flex-col items-start">
            <p className="font-medium text-[30px] leading-[normal] text-black">12,000+</p>
            <p className="font-normal text-[16px] leading-[normal] text-[#898989]">Students enrolled</p>
          </div>
          <div className="flex flex-col items-start">
            <p className="font-medium text-[30px] leading-[normal] text-black">320+</p>
            <p className="font-normal text-[16px] leading-[normal] text-[#898989]">Courses available</p>
          </div>
          <div className="flex flex-col items-start">
            <p className="font-medium text-[30px] leading-[normal] text-black">95%</p>
            <p className="font-normal text-[16px] leading-[normal] text-[#898989]">First-attempt pass rate</p>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 flex-1 max-md:hidden flex flex-col items-center justify-center">
        <HeaderIllustration
          className="block max-w-full h-auto ml-auto"
          width={700}
          height={600}
          id="header-illustration"
        />
      </div>
    </main>
  );
}
