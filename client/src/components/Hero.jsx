import { ArrowRight, CalendarDays, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#0F1116]
        pt-28
        pb-20
        sm:pt-36
        lg:min-h-screen
        "
    >
      <div
        className="
    absolute
    inset-0
    opacity-30
  "
        style={{
          backgroundImage: `
      linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
    `,
          backgroundSize: "90px 90px",
        }}
      />
      <div
        className="
    absolute
    left-1/2
    top-[-100px]
    h-[600px]
    w-[600px]
    -translate-x-1/2
    rounded-full
    bg-[#B8EF72]/20
    blur-[180px]
    "
      />
      <div
        className="
          relative
          mx-auto
          flex
          max-w-6xl
          flex-col
          items-center
          px-5
          text-center
          "
      >
        <h1
          className="
                mt-20
                max-w-3xl
                text-xl
                font-extrabold
                uppercase
                leading-[0.95]
                tracking-tight
                text-white
                sm:text-4xl
                lg:text-5xl
                "
        >
          AI & DATAFEST
          <span
            className="
              ml-3
              text-[#B8EF72]
              "
          >
            2027
          </span>
        </h1>
        <p
          className="
            mt-6
            max-w-xl
            text-base
            leading-relaxed
            text-[#A9B0BB]
            sm:text-lg
            "
        >
          An evening of AI & Data talks with industry experts, builders and
          curious minds.
        </p>
        <div
          className="
            mt-10
            flex
            w-full
            flex-col
            justify-center
            gap-4
            sm:flex-row
            "
        >
          <div
            className="
              flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              border-white/10
              bg-white/10
              px-5
              py-3
              text-sm
              text-white
              backdrop-blur-xl
              sm:text-base
              "
          >
            <CalendarDays size={18} />
            <span>3 April 2027</span>
            <span className="text-white/40">•</span>
            <span className="text-white/70">9 AM - 6 PM IST</span>
          </div>
          <div
            className="
              flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              border-white/10
              bg-white/10
              px-5
              py-3
              text-sm
              text-white
              backdrop-blur-xl
              sm:text-base
              "
          >
            <MapPin size={18} />
            <span>Hyderabad</span>
          </div>
        </div>
        <button
          className="
            mt-8
            flex
            items-center
            gap-3
            rounded-full
            bg-[#B8EF72]
            py-2
            pl-3
            pr-6
            font-semibold
            text-[#0F1116]
            shadow-[0_15px_40px_rgba(184,239,114,.25)]
            transition-all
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
            <ArrowRight size={20} />
          </span>
          Get Your Ticket
        </button>
      </div>
    </section>
  );
}
