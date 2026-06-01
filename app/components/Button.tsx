"use client";

import Link from "next/link";
import { cn } from "@/app/lib/utils";

type ButtonVariant = "primary" | "secondary" | "tertiary";

type SharedProps = {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
};

type AnchorProps = SharedProps & {
  href: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

type ButtonProps = SharedProps & {
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  variant = "secondary",
  children,
  className,
  ...props
}: ButtonProps | AnchorProps) {
  const baseStyles =
    "group relative inline-flex items-center overflow-hidden rounded-[14px] shrink-0 font-normal text-[20px] text-center cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:scale-[1.06] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 px-[35px] py-[20px] max-xl:px-[25px] max-xl:py-[15px] max-sm:px-[20px] max-sm:py-[10px] leading-[28px]";

  const variantStyles = {
    primary: "bg-[#191a23] text-white hover:bg-[#2a2b35]",
    secondary:
      "border border-[#191a23] border-solid text-black hover:bg-[#f5f5f5]",
    tertiary: "bg-[#b9ff66] text-black hover:bg-[#a8e55a]",
  };

  const combinedClassName = cn(baseStyles, variantStyles[variant], className);

  const inner = (
    <span className="relative flex items-center justify-center w-full">
      <span className="flex items-center transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:-translate-y-full group-hover:opacity-0">
        {children}
      </span>
      <span className="absolute inset-0 flex items-center justify-center translate-y-full opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
        {children}
      </span>
    </span>
  );

  if ("href" in props) {
    return (
      <Link {...props} className={combinedClassName}>
        {inner}
      </Link>
    );
  }

  return (
    <button {...props} className={combinedClassName}>
      {inner}
    </button>
  );
}
