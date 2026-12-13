import { ArrowRight, Check } from "lucide-react";

const benefits = [
  "Premium brand visibility",
  "Connect with AI community",
  "Event recognition",
];

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      className="
      relative
      overflow-hidden
      bg-[#0F1116]
      py-24
      md:py-32
      "
    >
      {/* Grid */}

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

      {/* Glow */}

      <div
        className="
        absolute
        left-1/2
        top-20
        h-[350px]
        w-[350px]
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
        max-w-5xl
        px-6
        "
      >
        {/* Heading */}

        <div
          className="
          max-w-3xl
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
            Sponsors
          </p>

          <h2
            className="
            mt-6
            text-3xl
            font-extrabold
            uppercase
            leading-[0.95]
            text-white
            sm:text-4xl
            lg:text-5xl
            "
          >
            Shape The
            <span
              className="
              ml-3
              text-[#B8EF72]
              "
            >
              Future
            </span>
          </h2>
          <p
            className="
            mt-6
            max-w-2xl
            text-lg
            leading-relaxed
            text-[#A9B0BB]
            "
          >
            Partner with AI & DataFest 2027 and connect with India's growing AI
            and data community.
          </p>
        </div>
        <div
          className="
          mt-14
          rounded-[32px]
          border
          border-white/10
          bg-[#1B1B1B]/80
          p-7
          backdrop-blur-xl
          md:p-10
          "
        >
          <div
            className="
            flex
            flex-col
            justify-between
            gap-8
            md:flex-row
            md:items-center
            "
          >
            <div>
              <p
                className="
                text-sm
                uppercase
                tracking-widest
                text-[#B8EF72]
                "
              >
                Partnership Opportunity
              </p>

              <h3
                className="
                mt-4
                text-3xl
                font-bold
                text-white
                "
              >
                Become a Sponsor
              </h3>

              <p
                className="
                mt-4
                max-w-lg
                text-[#A9B0BB]
                "
              >
                Showcase your brand, connect with builders, and support India's
                AI ecosystem.
              </p>
            </div>

            {/* Benefits */}

            <div
              className="
              space-y-4
              "
            >
              {benefits.map((item) => (
                <div
                  key={item}
                  className="
                    flex
                    items-center
                    gap-3
                    text-white
                    "
                >
                  <span
                    className="
                      flex
                      h-6
                      w-6
                      items-center
                      justify-center
                      rounded-full
                      bg-[#B8EF72]
                      text-black
                      "
                  >
                    <Check size={14} />
                  </span>

                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}

        <div
          className="
          mt-8
          rounded-[28px]
          border
          border-white/10
          bg-[#262B36]
          p-8
          text-center
          "
        >
          <h3
            className="
            text-2xl
            font-bold
            text-white
            "
          >
            Interested in partnering?
          </h3>

          <p
            className="
            mx-auto
            mt-3
            max-w-xl
            text-[#A9B0BB]
            "
          >
            Get sponsorship details and partnership opportunities.
          </p>

          <button
            className="
            mx-auto
            mt-6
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
            transition-all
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
            Contact Sponsor Team
          </button>
        </div>
      </div>
    </section>
  );
}
