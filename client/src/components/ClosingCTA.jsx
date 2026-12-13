import { ArrowRight } from "lucide-react";

export default function ClosingCTA() {
  return (
    <section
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
        top-10
        h-72
        w-72
        -translate-x-1/2
        rounded-full
        bg-[#B8EF72]/15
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
          rounded-[32px]
          border
          border-white/10
          bg-white/[0.04]
          px-6
          py-16
          text-center
          backdrop-blur-xl
          sm:px-12
          sm:py-20
          "
        >
          <p
            className="
            text-xs
            font-semibold
            uppercase
            tracking-[0.3em]
            text-[#B8EF72]
            sm:text-sm
            "
          >
            AI & DataFest 2027
          </p>

          <h2
            className="
            mt-6
            text-3xl
            font-extrabold
            uppercase
            leading-tight
            text-white
            sm:text-4xl
            lg:text-5xl
            "
          >
            See You At
            <span
              className="
              ml-3
              text-[#B8EF72]
              sm:inline
              sm:ml-3
              "
            >
              DataFest
            </span>
          </h2>

          <p
            className="
            mx-auto
            mt-6
            max-w-xl
            text-base
            leading-relaxed
            text-[#A9B0BB]
            sm:text-lg
            "
          >
            Join the notify list and get the registration link when AI &
            DataFest 2027 goes live.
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
            Get Notified
          </button>
        </div>
      </div>
    </section>
  );
}
