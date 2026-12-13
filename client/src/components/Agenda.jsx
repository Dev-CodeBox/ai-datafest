export default function Agenda() {
  const agenda = [
    {
      time: "4:30 - 5:00 PM",
      title: "Onboarding & Networking",
    },
    {
      time: "5:00 - 5:25 PM",
      title: "Welcome & Keynote",
    },
    {
      time: "5:25 - 6:00 PM",
      title: "Panel Discussion",
    },
    {
      time: "6:00 - 6:20 PM",
      title: "What We've Been Building",
    },
    {
      time: "6:20 - 6:50 PM",
      title: "Break & Networking",
    },
    {
      time: "6:50 - 7:10 PM",
      title: "Building Online Credibility in the Age of AI",
    },
    {
      time: "7:10 - 7:25 PM",
      title: "Guest Speaker Sessions",
    },
    {
      time: "7:25 - 7:45 PM",
      title: "The AI & Data Game",
    },
    {
      time: "7:45 - 8:05 PM",
      title: "Open Mic",
    },
    {
      time: "8:05 - 8:30 PM",
      title: "Networking & Refreshments",
    },
  ];
  return (
    <section
      id="agenda"
      className="
      relative
      overflow-hidden
      bg-[#0F1116]
      py-24
      lg:py-32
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
          linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),
          linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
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
        text-center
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
            Schedule
          </p>
          <h2
            className="
          mt-5
          text-3xl
          font-extrabold
          text-white
          md:text-4xl
          "
          >
            Agenda for the
            <span className="text-[#B8EF72]"> Evening</span>
          </h2>
          <p
            className="
          mt-5
          text-lg
          text-[#A9B0BB]
          "
          >
            Saturday, 5th September ·
            <span className="text-white"> NIMHANS</span>
          </p>
        </div>
        <div
          className="
        relative
        mt-16
        "
        >
          <div
            className="
          absolute
          left-[120px]
          top-0
          hidden
          h-full
          w-px
          bg-white/10
          md:block
          "
          />
          {agenda.map((item, index) => (
            <div
              key={item.time}
              className="
              relative
              mb-8
              grid
              gap-6
              md:grid-cols-[120px_1fr]
              "
            >
              <div
                className="
                relative
                text-sm
                font-semibold
                text-[#B8EF72]
                "
              >
                {item.time}
                <span
                  className="
                  absolute
                  -right-[9px]
                  top-1
                  hidden
                  h-4
                  w-4
                  rounded-full
                  border-4
                  border-[#0F1116]
                  bg-[#B8EF72]
                  md:block
                  "
                />
              </div>
              <div
                className="
                rounded-2xl
                border
                border-white/10
                bg-[#171A1F]
                px-6
                py-5
                transition
                hover:border-[#B8EF72]/40
                "
              >
                <h3
                  className="
                  text-lg
                  font-bold
                  text-white
                  "
                >
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
