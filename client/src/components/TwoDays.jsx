import { ArrowRight } from "lucide-react";

const days = [
  {
    day: "01",
    title: "Main Day",
    date: "Saturday 3 April 2027",
    time: "8:00 AM - 6:00 PM",
    location: "Bengaluru",
    description:
      "A full day of AI talks, data sessions, networking and community connections.",
    link: "#tickets",
  },

  {
    day: "02",
    title: "Workshop Day",
    date: "Sunday 4 April 2027",
    time: "Full Day Workshops",
    location: "Bengaluru",
    description:
      "Hands-on workshops designed for learning, building and collaboration.",
    link: "#workshops",
  },
];

export default function TwoDays() {
  return (
    <section
      id="days"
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
            absolute
            left-1/2
            top-20
            h-[300px]
            w-[300px]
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
          max-w-6xl
          px-5
          "
      >
        <div
          className="
            mx-auto
            max-w-3xl
            text-center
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
            Event Format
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
                "
          >
            Two Days,
            <span
              className="
                ml-3
                text-[#B8EF72]
                "
            >
              One Community.
            </span>
          </h2>
          <p
            className="
                mx-auto
                mt-5
                max-w-xl
                text-base
                leading-relaxed
                text-[#A9B0BB]
                sm:text-lg
                "
          >
            Join us for conversations, workshops and connections around AI and
            data.
          </p>
        </div>
        <div
          className="
              mt-12
              grid
              gap-5
              md:grid-cols-2
              "
        >
          {days.map((item) => (
            <a
              href={item.link}
              key={item.day}
              className="
                      group
                      relative
                      overflow-hidden
                      rounded-[32px]
                      border
                      border-white/10
                      bg-white/[0.04]
                      p-6
                      backdrop-blur-xl
                      transition-all
                      duration-300
                      hover:-translate-y-2
                      hover:border-[#B8EF72]/40
                      "
            >
              <div
                className="
                  absolute
                  right-5
                  top-2
                  text-7xl
                  font-black
                  text-white/[0.04]
                  "
              >
                {item.day}
              </div>
              <div
                className="
                  relative
                  "
              >
                <p
                  className="
                    text-sm
                    font-semibold
                    text-[#B8EF72]
                    "
                >
                  {item.date}
                </p>
                <h3
                  className="
                    mt-4
                    text-2xl
                    font-extrabold
                    text-white
                    "
                >
                  {item.title}
                </h3>
                <div
                  className="
                        mt-3
                        flex
                        flex-col
                        gap-1
                        text-sm
                        text-white/70
                        "
                >
                  <span>{item.time}</span>
                  <span
                    className="
                    text-[#A9B0BB]
                    "
                  >
                    {item.location}
                  </span>
                </div>
                <p
                  className="
                    mt-5
                    max-w-sm
                    text-sm
                    leading-relaxed
                    text-[#A9B0BB]
                    "
                >
                  {item.description}
                </p>
                <div
                  className="
                        mt-7
                        flex
                        items-center
                        gap-3
                        font-semibold
                        text-white
                        "
                >
                  Explore
                  <span
                    className="
                        flex
                        h-9
                        w-9
                        items-center
                        justify-center
                        rounded-full
                        bg-[#B8EF72]
                        text-black
                        transition-transform
                        duration-300
                        group-hover:translate-x-2
                        "
                  >
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
