import { Mail, ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0F1116] py-20"
    >
      {/* Glow */}
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#B8EF72]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-4xl px-6">
        <div
          className="
          rounded-[32px]
          border
          border-white/10
          bg-[#1B1B1B]/70
          p-8
          text-center
          backdrop-blur-xl
          md:p-12
        "
        >
          {/* Icon */}
          <div
            className="
            mx-auto
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-[#B8EF72]
            text-[#0F1116]
          "
          >
            <Mail size={22} />
          </div>

          <h2
            className="
            mt-6
            text-2xl
            font-extrabold
            text-white
            md:text-3xl
          "
          >
            Have Any
            <span
              className="
              ml-3
              text-[#B8EF72]
              "
            >
              Questions?
            </span>
          </h2>

          <p
            className="
            mx-auto
            mt-4
            max-w-xl
            text-[#A9B0BB]
            leading-relaxed
          "
          >
            Questions about tickets, partnerships, or the event? Contact us at
            Hello@indiandataclub.com.
          </p>

          <a
            href="Hello@indiandataclub.com"
            className="
            mx-auto
            mt-8
            flex
            w-fit
            items-center
            gap-3
            rounded-full
            bg-[#B8EF72]
            py-2
            pl-3
            pr-6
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
              <ArrowRight size={18} />
            </span>
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
