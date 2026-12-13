import { ArrowRight } from "lucide-react";

const navLinks = [
  {
    name: "Experience",
    href: "#experience",
  },
  {
    name: "Speakers",
    href: "#speakers",
  },
  {
    name: "Agenda",
    href: "#agenda",
  },
];

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 z-50 w-[90%] max-w-7xl -translate-x-1/2">
      <div
        className="
        flex
        h-20
        items-center
        justify-between
        rounded-full
        border
        border-white/10
        bg-[#1B1B1B]/80
        px-6
        backdrop-blur-xl
        "
      >
        {/* Logo */}

        <a href="/" className="flex items-center gap-3">
          <div
            className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-[#B8EF72]
            font-black
            text-[#0F1116]
            "
          >
            IDC
          </div>

          <span
            className="
            hidden
            text-xl
            font-bold
            text-white
            sm:block
            "
          >
            Indian Data Club
          </span>
        </a>

        {/* Navigation */}

        <div
          className="
          hidden
          items-center
          gap-10
          lg:flex
          "
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="
              text-sm
              font-medium
              text-white/80
              transition
              hover:text-[#B8EF72]
              "
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA */}

        <button
          className="
          flex
          items-center
          gap-3
          rounded-full
          bg-[#B8EF72]
          py-2
          pl-3
          pr-5
          font-semibold
          text-[#0F1116]
          transition
          hover:scale-105
          "
        >
          <span
            className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-white
            "
          >
            <ArrowRight size={20} />
          </span>
          Get Notified
        </button>
      </div>
    </nav>
  );
}
