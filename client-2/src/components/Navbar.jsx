import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import Logo from "../assets/images/idc_logo.png";

const navLinks = [
  { name: "Speak", href: "#speak" },
  { name: "Tickets", href: "#tickets" },
  { name: "Sponsor", href: "#sponsors" },
  { name: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0F1116]/95 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Indian Data Club home"
          className="shrink-0"
        >
          <img
            src={Logo}
            alt="Indian Data Club"
            className="w-16 sm:w-20 lg:w-24"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[#A9B0BB] transition-colors duration-200 hover:text-[#B8EF72]"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#notify"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#B8EF72] px-6 py-3 text-sm font-bold text-[#0F1116] transition-all duration-200 hover:bg-white"
          >
            Get notified
            <ArrowUpRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-white/10 text-white transition-colors hover:border-[#B8EF72] hover:text-[#B8EF72] lg:hidden"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out lg:hidden ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/10 bg-[#0F1116] px-5 py-5 sm:px-8">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-[#A9B0BB] transition-colors hover:bg-[#262B36] hover:text-[#B8EF72]"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <a
              href="#notify"
              onClick={closeMenu}
              className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#B8EF72] px-6 py-3 text-sm font-bold text-[#0F1116] transition-colors hover:bg-white"
            >
              Get notified
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
