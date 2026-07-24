import { cn } from "@/app/lib/utils";
import ServiceCard, { type CardVariant } from "./ServiceCard";
import {
  GlyphInterpreting,
  GlyphTestPrep,
  GlyphLanguages,
  GlyphCoding,
  GlyphDesign,
  GlyphBusiness,
} from "./CategoryGlyphs";

/* Stroke/accent pairs per card background:
   light grey → ink strokes, teal accent
   teal       → white strokes, spark accent
   dark       → white strokes, spark accent          */
const onGrey = { ink: "#0a4a29", accent: "#056839" };
const onLime = { ink: "#ffffff", accent: "#50bc7e" };
const onDark = { ink: "#ffffff", accent: "#50bc7e" };

type ServiceItem = {
  lines: string[];
  cardVariant: CardVariant;
  glyph: React.ReactNode;
};

const services: ServiceItem[] = [
  {
    lines: ["NAATI CCL", "Preparation"],
    cardVariant: "Grey",
    glyph: <GlyphInterpreting {...onGrey} className="w-full h-auto" />,
  },
  {
    lines: ["PTE & IELTS", "Test Prep"],
    cardVariant: "Green",
    glyph: <GlyphTestPrep {...onLime} className="w-full h-auto" />,
  },
  {
    lines: ["Languages &", "Culture"],
    cardVariant: "DarkWhite",
    glyph: <GlyphLanguages {...onDark} className="w-full h-auto" />,
  },
  {
    lines: ["Technology &", "Coding"],
    cardVariant: "Grey",
    glyph: <GlyphCoding {...onGrey} className="w-full h-auto" />,
  },
  {
    lines: ["Design &", "Creative"],
    cardVariant: "Green",
    glyph: <GlyphDesign {...onLime} className="w-full h-auto" />,
  },
  {
    lines: ["Business &", "Finance"],
    cardVariant: "DarkGreen",
    glyph: <GlyphBusiness {...onDark} className="w-full h-auto" />,
  },
];

export default function Services({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-[40px] max-xl:gap-[30px] max-lg:grid-cols-1 items-start relative w-full max-w-[1440px] mx-auto px-[100px] max-xl:px-[60px] max-sm:px-[30px] scroll-mt-[40px]",
        className,
      )}
      id="services"
    >
      {services.map((service, index) => (
        <ServiceCard key={index} {...service} />
      ))}
    </div>
  );
}
