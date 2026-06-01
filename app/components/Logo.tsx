import { cn } from "../lib/utils";

export default function Logo({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="img"
      aria-label="NAATI EXCELLENCE ACADEMY Logo"
      {...props}
      className={cn("relative", className)}
    >
      <img
        src="/naatiLogo.png"
        alt="NAATI EXCELLENCE ACADEMY"
        className="block max-w-none w-full h-full object-contain"
      />
    </div>
  );
}
