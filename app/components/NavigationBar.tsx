"use client";
import Logo from "./Logo";
import Link from "next/link";
import Button from "./Button";
import { useState } from "react";

const navLinks = [
  { href: "#services", label: "Courses" },
  { href: "#process", label: "How It Works" },
  { href: "#team", label: "Tutors" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function NavigationBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    const dialog = document.getElementById(
      "navigation-menu-dialog",
    ) as HTMLDialogElement;
    if (dialog && typeof dialog.hidePopover === "function") {
      dialog.hidePopover();
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="flex items-center justify-between px-[100px] max-xl:px-[60px] max-sm:px-[30px] max-md:gap-[20px] py-0 relative w-full max-w-[1440px] mx-auto">
      <Link
        href="/"
        className="flex items-center gap-[12px] overflow-clip px-0 py-[10px] relative max-md:w-full"
        aria-label="Home"
      >
        <Logo className="h-[86px] relative shrink-0 w-[100px] max-md:w-[100px] max-md:h-[30px]" />
        <span className="font-medium text-[22px] leading-[normal] text-black shrink-0 max-md:text-[18px]">
          NAATI EXCELLENCE
        </span>
      </Link>
      <div className="flex gap-[40px] items-center justify-center relative shrink-0 max-xl:hidden">
        {navLinks.map(({ href, label }, index) => (
          <Link
            key={index}
            href={href}
            onClick={() => {
              if (href.startsWith("#")) {
                const element = document.querySelector(href);
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }
            }}
            className="font-normal leading-[28px] relative shrink-0 text-[20px] text-black ml-px"
          >
            {label}
          </Link>
        ))}
        <Button
          href="#contact"
          variant="secondary"
          className="py-[18px] px-[34px]"
          onClick={() => {
            const href = "#contact";
            if (href.startsWith("#")) {
              const form = document.getElementById(
                "contact-form",
              ) as HTMLFormElement;
              const inputs = form?.elements?.namedItem?.("formType");
              if (inputs && "value" in inputs) {
                inputs.value = "get-quote";
              }
              const element = document.querySelector(href);
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }
          }}
        >
          Browse courses
        </Button>
      </div>
      <Button
        variant="secondary"
        className="xl:hidden"
        onClick={() => setIsMenuOpen(true)}
        popoverTarget="navigation-menu-dialog"
        popoverTargetAction="show"
      >
        MENU
      </Button>
      <dialog
        id="navigation-menu-dialog"
        popover="auto"
        open={isMenuOpen}
        className="xl:hidden fixed top-0 left-0 w-full h-full bg-white z-50"
        onClose={() => setIsMenuOpen(false)}
      >
        <div className="flex flex-col gap-[40px] items-center justify-center relative shrink-0 p-[100px]">
          <Button
            variant="secondary"
            className="py-[18px] px-[34px]"
            onClick={closeMenu}
            popoverTarget="navigation-menu-dialog"
            popoverTargetAction="hide"
          >
            CLOSE
          </Button>
          {navLinks.map(({ href, label }, index) => (
            <Link
              key={index}
              href={href}
              onClick={(e) => {
                closeMenu();
                // For hash links or same page links, prevent default to allow menu to close
                if (href === "." || href.startsWith("#")) {
                  e.preventDefault();
                }
              }}
              className="font-normal leading-[28px] relative shrink-0 text-[20px] text-black ml-px"
              popoverTarget="navigation-menu-dialog"
              popoverTargetAction="hide"
            >
              {label}
            </Link>
          ))}
          <Button
            href="#contact"
            variant="secondary"
            className="py-[18px] px-[34px]"
            popoverTarget="navigation-menu-dialog"
            popoverTargetAction="hide"
            onClick={closeMenu}
          >
            Browse courses
          </Button>
        </div>
      </dialog>
    </div>
  );
}
