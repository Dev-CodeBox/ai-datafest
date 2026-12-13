import { ArrowRight, Check } from "lucide-react";

const phases = [
  {
    name: "Early Bird",
    status: "Opens soon",
    active: true,
    description:
      "Be among the first to secure your place when registration opens.",
  },
  {
    name: "Exclusive",
    status: "Opens later",
    active: false,
    description:
      "Special access opportunities and premium experiences will be announced.",
  },
];

export default function Tickets() {
  return (
    <section
      id="tickets"
      className="
      relative
      overflow-hidden
      bg-[#0F1116]
      py-24
      md:py-32
      "
    >
      <div
        className="
        absolute
        inset-0
        opacity-20
        "
        style={{
          backgroundImage: `
          linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />
      <div
        className="
        absolute
        left-1/2
        top-20
        h-[400px]
        w-[400px]
        -translate-x-1/2
        rounded-full
        bg-[#B8EF72]/10
        blur-[150px]
        "
      />
      <div
        className="
        relative
        mx-auto
        max-w-6xl
        px-5
        sm:px-6
        "
      >
        <div
          className="
          max-w-4xl
          "
        >
          <p
            className="
            text-sm
            font-semibold
            uppercase
            tracking-[0.3em]
            text-[#B8EF72]
            "
          >
            Tickets
          </p>
          <h2
            className="
            mt-3
            text-3xl
            font-extrabold
            uppercase
            leading-[0.95]
            tracking-tight
            text-white
            sm:text-4xl
            lg:text-5xl
            "
          >
            Choose Your
            <span
              className="
              ml-2
              text-[#B8EF72]
              "
            >
              Experience
            </span>
          </h2>
          <p
            className="
            mt-3
            max-w-2xl
            text-base
            leading-relaxed
            text-[#A9B0BB]
            sm:text-lg
            "
          >
            Registration opens soon. Choose the phase that works best for you
            once registrations go live.
          </p>
        </div>
        {/* Ticket Phase Cards */}
        <div
          className="
          mt-14
          grid
          gap-5
          md:mt-14
          md:grid-cols-2
          "
        >
          {phases.map((phase, index) => (
            <div
              key={phase.name}
              className={`
              group
              rounded-[28px]
              border
              p-6
              transition-all
              duration-300
              hover:-translate-y-2
              md:p-8

              ${
                phase.active
                  ? "border-[#B8EF72]/50 bg-[#262B36]"
                  : "border-white/10 bg-[#1B1B1B]/70"
              }

              `}
            >
              <div
                className="
                flex
                items-start
                justify-between
                gap-4
                "
              >
                <div>
                  <p
                    className="
                    text-sm
                    text-[#A9B0BB]
                    "
                  >
                    Phase {index + 1}
                  </p>

                  <h3
                    className="
                    mt-2
                    text-xl
                    font-bold
                    text-white
                    sm:text-2xl
                    "
                  >
                    {phase.name}
                  </h3>
                </div>

                <span
                  className={`
                  whitespace-nowrap
                  rounded-full
                  px-3
                  py-1
                  text-xs
                  font-semibold
                  
                  ${
                    phase.active
                      ? "bg-[#B8EF72] text-black"
                      : "bg-white/10 text-white"
                  }

                  `}
                >
                  {phase.status}
                </span>
              </div>

              <p
                className="
                mt-4
                leading-relaxed
                text-[#A9B0BB]
                "
              >
                {phase.description}
              </p>

              <div
                className="
                mt-4
                flex
                items-center
                gap-2
                text-sm
                text-white
                "
              >
                <Check size={18} className="text-[#B8EF72]" />
                Registration updates will be shared
              </div>
            </div>
          ))}
        </div>{" "}
        <div
          className="
          mt-3
          grid
          gap-5
          md:grid-cols-2
          "
        >
          <div
            className="
            rounded-[28px]
            border
            border-white/10
            bg-[#262B36]
            p-6
            transition-all
            duration-300
            hover:-translate-y-1
            md:p-8
            "
          >
            <h3
              className="
              text-xl
              font-bold
              text-white
              sm:text-2xl
              "
            >
              Workshop Day
            </h3>

            <p
              className="
              mt-3
              leading-relaxed
              text-[#A9B0BB]
              "
            >
              Workshop details will be shared separately. Join hands-on sessions
              with the community and learn directly from experts.
            </p>

            <div
              className="
              mt-5
              flex
              items-center
              gap-3
              text-white
              "
            >
              <Check size={18} className="text-[#B8EF72]" />
              Hands-on learning experience
            </div>
          </div>

          {/* Approval Card */}

          <div
            className="
            rounded-[28px]
            border
            border-white/10
            bg-[#262B36]
            p-6
            transition-all
            duration-300
            hover:-translate-y-1
            md:p-8
            "
          >
            <h3
              className="
              text-xl
              font-bold
              text-white
              sm:text-2xl
              "
            >
              Need approval?
            </h3>

            <p
              className="
              mt-3
              leading-relaxed
              text-[#A9B0BB]
              "
            >
              Corporate and special registrations may require manager approval.
              Contact our team for assistance.
            </p>

            <button
              className="
              mt-6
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
              Email Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
