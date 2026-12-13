import { ArrowRight, Check } from "lucide-react";

const topics = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Engineering",
  "Analytics",
  "Real-world AI applications",
];

const benefits = [
  "Share your knowledge with the community",
  "Connect with AI and data professionals",
  "Be part of IDC's flagship event",
];

export default function CallForProposals() {
  return (
    <section
      id="speaker"
      className="
        relative
        overflow-hidden
        bg-[#0F1116]
        py-20
        sm:py-28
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
          backgroundSize: "70px 70px",
        }}
      />
      <div
        className="
            relative
            mx-auto
            max-w-6xl
            px-5
            "
      >
        <div
          className="
          max-w-3xl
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
            Call For Proposals
          </p>
          <h2
            className="
              mt-5
              text-3xl
              font-extrabold
              uppercase
              leading-[0.95]
              text-white
              sm:text-5xl
              "
          >
            Share Your
            <span
              className="
                ml-3
                text-[#B8EF72]
                "
            >
              Ideas.
            </span>
          </h2>
        </div>

        {/* Cards */}

        <div
          className="
mt-12
grid
gap-5
lg:grid-cols-2
"
        >
          {/* Left Card */}

          <div
            className="
rounded-[32px]
border
border-white/10
bg-white/[0.04]
p-6
backdrop-blur-xl
sm:p-8
"
          >
            <h3
              className="
text-2xl
font-bold
text-white
"
            >
              What can you propose?
            </h3>

            <p
              className="
mt-4
text-sm
leading-relaxed
text-[#A9B0BB]
sm:text-base
"
            >
              Submit talks, sessions and workshops around AI, data and
              technology that help the community learn and grow.
            </p>

            <div
              className="
mt-7
space-y-3
"
            >
              {topics.map((topic) => (
                <div
                  key={topic}
                  className="
flex
items-center
gap-3
text-sm
text-white
sm:text-base
"
                >
                  <span
                    className="
flex
h-6
w-6
shrink-0
items-center
justify-center
rounded-full
bg-[#B8EF72]
text-black
"
                  >
                    <Check size={14} />
                  </span>

                  {topic}
                </div>
              ))}
            </div>
          </div>

          {/* Right Card */}

          <div
            className="
rounded-[32px]
border
border-white/10
bg-[#1B1B1B]
p-6
sm:p-8
"
          >
            <h3
              className="
text-2xl
font-bold
text-white
"
            >
              Become a Speaker
            </h3>

            <p
              className="
mt-4
text-sm
leading-relaxed
text-[#A9B0BB]
sm:text-base
"
            >
              Tell us about your session idea, your experience and how it can
              create value for the AI & DataFest community.
            </p>

            <div
              className="
mt-7
space-y-3
"
            >
              {benefits.map((item) => (
                <div
                  key={item}
                  className="
rounded-xl
border
border-white/10
bg-white/[0.03]
px-4
py-3
text-sm
text-white/80
"
                >
                  {item}
                </div>
              ))}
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
                <ArrowRight size={18} />
              </span>
              Submit Proposal
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
