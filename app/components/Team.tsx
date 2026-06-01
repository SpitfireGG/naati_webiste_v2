import { cn } from "@/app/lib/utils";
import TeamCard from "./TeamCard";
import type { StaticImageData } from "next/image";
import personImage1 from "@/app/assets/team/person-1.jpg";
import personImage2 from "@/app/assets/team/person-2.jpg";
import personImage3 from "@/app/assets/team/person-3.jpg";
import Button from "./Button";

type TeamMember = {
  name: string;
  title: string;
  description: string;
  imageSrc: StaticImageData;
};

const teamMembers: TeamMember[] = [
  {
    name: "Dr. Sarah Chen",
    title: "NAATI CCL Lead Tutor",
    description:
      "10+ years of experience in language education. Certified NAATI assessor with a 95% first-attempt pass rate among her students",
    imageSrc: personImage1,
  },
  {
    name: "James Mitchell",
    title: "PTE & IELTS Specialist",
    description:
      "7+ years of experience in English test preparation. Former IELTS examiner with expertise in speaking and writing modules",
    imageSrc: personImage3,
  },
  {
    name: "Priya Sharma",
    title: "Head of Technology Courses",
    description:
      "5+ years of experience in full-stack development. Previously led engineering teams at top Australian tech companies",
    imageSrc: personImage2,
  },
  {
    name: "Michael Torres",
    title: "Business & Finance Tutor",
    description:
      "3+ years of experience in financial education. CPA qualified with a passion for making complex topics accessible",
    imageSrc: personImage2,
  },
  {
    name: "Emma Wilson",
    title: "Design & Creative Lead",
    description:
      "4+ years of experience in UI/UX design. Award-winning designer who has worked with startups and Fortune 500 companies",
    imageSrc: personImage3,
  },
  {
    name: "Li Wei Zhang",
    title: "Mandarin Language Tutor",
    description:
      "2+ years of experience in teaching Mandarin to English speakers.\nNative speaker with a warm, patient teaching style",
    imageSrc: personImage1,
  },
];

export default function Team({ className }: { className?: string }) {
  return (
    <div
      className="max-w-[1440px] mx-auto px-[100px] max-xl:px-[60px] max-sm:px-[30px] scroll-mt-[40px]"
      id="team"
    >
      <div
        className={cn(
          "grid grid-cols-3 max-lg:grid-cols-2 max-md:grid-cols-1 gap-[40px] max-xl:gap-[30px] max-sm:gap-[20px] relative",
          className
        )}
        data-name="Group of cards"
      >
        {teamMembers.map((member, index) => (
          <TeamCard key={index} {...member} />
        ))}
      </div>
      <Button
        variant="primary"
        className="mt-[40px] block ml-auto py-[19px] px-[76px] max-sm:w-full max-sm:justify-center"
      >
        See all tutors
      </Button>
    </div>
  );
}
