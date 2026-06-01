import { cn } from "@/app/lib/utils";
import LearnMoreLink from "./LearnMoreLink";

type BlogPost = {
  tag: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
};

const blogPosts: BlogPost[] = [
  {
    tag: "NAATI CCL",
    date: "May 24, 2026",
    readTime: "6 min read",
    title: "Is NAATI CCL Hard? An Honest 2026 Difficulty Guide",
    excerpt:
      "What to really expect on test day — and the study habits that separate a pass from a fail.",
  },
  {
    tag: "PTE",
    date: "May 18, 2026",
    readTime: "8 min read",
    title: "PTE Exam Dates 2026: The Complete Booking Guide",
    excerpt:
      "Everything about scheduling, availability and how to lock in your ideal test window.",
  },
  {
    tag: "Study Tips",
    date: "May 11, 2026",
    readTime: "5 min read",
    title: "How to Use Free Practice Tests Effectively",
    excerpt:
      "Mock tests are gold — if you use them right. Here is the method our top learners swear by.",
  },
];

const tagColors: Record<string, string> = {
  "NAATI CCL": "bg-[#F8D9CB] text-[#C44F2A]",
  PTE: "bg-[#FAE6BE] text-[#9a6712]",
  "Study Tips": "bg-[#DFE8D6] text-[#5E7E5C]",
};

const gradients = [
  "linear-gradient(135deg, #E1633A, #EFA73A)",
  "linear-gradient(135deg, #EFA73A, #f3c97a)",
  "linear-gradient(135deg, #5E7E5C, #9bbf86)",
];

export default function BlogListing({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "px-[100px] max-xl:px-[60px] max-sm:px-[30px]",
        className
      )}
      id="blogs"
    >
      <div className="grid grid-cols-3 gap-[40px] max-xl:gap-[30px] max-lg:grid-cols-2 max-md:grid-cols-1">
        {blogPosts.map((post, index) => (
          <div
            key={index}
            className="bg-white border border-[#191a23] border-solid rounded-[45px] shadow-[0px_5px_0px_0px_#191a23] overflow-hidden flex flex-col"
          >
            {/* Image Placeholder */}
            <div
              className="h-[200px] flex items-center justify-center"
              style={{ background: gradients[index % gradients.length] }}
            >
              <span
                className={cn(
                  "px-[14px] py-[6px] rounded-[7px] font-medium text-[14px] text-white bg-black/20",
                )}
              >
                {post.tag}
              </span>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-[16px] p-[34px] max-xl:p-[25px] flex-1">
              {/* Meta */}
              <div className="flex items-center gap-[10px] text-[14px] text-[#898989]">
                <span
                  className={cn(
                    "px-[10px] py-[4px] rounded-[7px] font-medium text-[12px]",
                    tagColors[post.tag] || "bg-[#F3F3F3] text-[#191a23]"
                  )}
                >
                  {post.tag}
                </span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>

              <h3 className="font-medium text-[22px] leading-[1.27] text-black">
                {post.title}
              </h3>

              <p className="font-normal text-[16px] leading-[normal] text-[#898989]">
                {post.excerpt}
              </p>

              {/* Learn more link */}
              <div className="mt-auto">
                <LearnMoreLink variant="Black" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-[40px]">
        <a
          href="#"
          className="flex items-center gap-[10px] font-medium text-[20px] text-black no-underline hover:text-[#C44F2A] transition-colors"
        >
          View all articles
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  );
}
