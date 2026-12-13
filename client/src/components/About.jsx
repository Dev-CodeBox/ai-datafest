const stats = [
  {
    number: "20,000+",
    label: "Members",
  },
  {
    number: "100+",
    label: "Events",
  },
  {
    number: "10+",
    label: "Cities",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="
relative
overflow-hidden
bg-[#0F1116]
py-20
sm:py-28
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
          backgroundSize: "70px 70px",
        }}
      />

      {/* Glow */}

      <div
        className="
absolute
left-1/2
top-20
h-[300px]
w-[300px]
-translate-x-1/2
rounded-full
bg-[#B8EF72]/10
blur-[120px]
sm:h-[450px]
sm:w-[450px]
"
      />

      <div
        className="
relative
mx-auto
max-w-6xl
px-5
"
      >
        {/* Heading */}

        <div
          className="
mx-auto
max-w-3xl
text-center
"
        >
          <p
            className="
mb-5
text-xs
font-semibold
uppercase
tracking-[0.3em]
text-[#B8EF72]
sm:text-sm
"
          >
            About IDC
          </p>

          <h2
            className="
text-3xl
font-extrabold
uppercase
leading-tight
tracking-tight
text-white
sm:text-5xl
"
          >
            Building India's
            <span
              className="
block
text-[#B8EF72]
"
            >
              Data Community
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
            Indian Data Club brings together data analysts, engineers, AI
            practitioners, students and leaders to learn, collaborate and build
            the future of data.
          </p>

          <p
            className="
mt-5
text-sm
font-medium
text-white/80
sm:text-base
"
          >
            For AI engineers, ML engineers, data professionals and the next
            generation of builders.
          </p>
        </div>

        {/* Stats */}

        <div
          className="
mt-14
grid
gap-5
sm:grid-cols-3
"
        >
          {stats.map((item) => (
            <div
              key={item.label}
              className="
group
rounded-3xl
border
border-white/10
bg-white/[0.04]
p-6
text-center
backdrop-blur-xl
transition-all
duration-300
hover:-translate-y-2
hover:border-[#B8EF72]/40
"
            >
              <h3
                className="
text-4xl
font-extrabold
text-[#B8EF72]
sm:text-5xl
"
              >
                {item.number}
              </h3>

              <p
                className="
mt-2
text-sm
text-white/70
sm:text-base
"
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
