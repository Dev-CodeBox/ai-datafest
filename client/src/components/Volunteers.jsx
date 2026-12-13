import { ArrowRight, HandHeart } from "lucide-react";

export default function Volunteers() {
  return (
    <section
      id="volunteers"
      className="
      relative
      overflow-hidden
      bg-[#0F1116]
      py-24
      sm:py-32
      "
    >
      {/* Glow */}
      <div
        className="
        absolute
        left-1/2
        top-0
        h-[350px]
        w-[350px]
        -translate-x-1/2
        rounded-full
        bg-[#B8EF72]/10
        blur-[120px]
        "
      />

      <div
        className="
        relative
        mx-auto
        max-w-5xl
        px-6
        "
      >
        <div
          className="
          relative
          overflow-hidden
          rounded-[32px]
          border
          border-white/10
          bg-[#1B1B1B]/60
          px-6
          py-14
          text-center
          backdrop-blur-xl
          sm:rounded-[40px]
          sm:px-12
          sm:py-20
          "
        >
          {/* Icon */}
          <div
            className="
            mx-auto
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-[#B8EF72]
            text-[#0F1116]
            sm:h-16
            sm:w-16
            "
          >
            <HandHeart size={30} />
          </div>

          <p
            className="
            mt-7
            text-xs
            font-semibold
            uppercase
            tracking-[0.3em]
            text-[#B8EF72]
            sm:text-sm
            "
          >
            Volunteers
          </p>

          <h2
            className="
            mt-5
            text-3xl
            font-extrabold
            uppercase
            leading-tight
            text-white
            sm:text-4xl
            lg:text-5xl
            "
          >
            Be Part Of
            <span
              className="
              ml-3
              text-[#B8EF72]
              "
            >
              The Experience
            </span>
          </h2>

          <p
            className="
            mx-auto
            mt-6
            max-w-2xl
            text-base
            leading-relaxed
            text-[#A9B0BB]
            sm:text-lg
            "
          >
            Help us create an unforgettable AI & DataFest experience. Join the
            volunteer team and contribute to building India's growing data
            community.
          </p>

          <button
            className="
            mx-auto
            mt-8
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
            duration-300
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
            Become A Volunteer
          </button>
        </div>
      </div>
    </section>
  );
}
