import { ArrowDown, ArrowUpRight, MapPin, CalendarDays } from "lucide-react";

const schedule = [
  {
    time: "8:00 AM",
    title: "Doors open",
    description: "Breakfast & networking",
    position: "0%",
  },
  {
    time: "9:30 AM",
    title: "Sessions begin",
    description: "A full day of AI & data",
    position: "15%",
  },
  {
    time: "5:00 PM",
    title: "Closing note",
    description: "Main event concludes",
    position: "90%",
  },
  {
    time: "6:00 PM",
    title: "Networking",
    description: "Until 6 PM",
    position: "100%",
  },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0F1116] px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:px-12 lg:pb-28 lg:pt-32"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#B8EF72]/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Event Badge */}
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B8EF72]/30 bg-[#B8EF72]/10 px-4 py-2 text-xs font-semibold tracking-[0.15em] text-[#B8EF72]">
            <MapPin size={14} />
            BENGALURU
          </span>

          <span className="flex items-center gap-2 text-sm text-[#A9B0BB]">
            <CalendarDays size={16} />3 – 4 APRIL 2027
          </span>
        </div>

        {/* Main Heading */}
        <div className="max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#A9B0BB]">
            Indian Data Club presents
          </p>

          <h1 className="text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[100px] xl:text-[116px]">
            AI & DATA
            <br />
            <span className="text-[#B8EF72]">FEST 2027</span>
          </h1>

          <div className="mt-8 h-1 w-24 rounded-full bg-[#B8EF72]" />

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#A9B0BB] sm:text-lg">
            One gathering. Two days. A shared passion for AI, data and the
            people building what comes next.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#notify"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#B8EF72] px-8 py-4 text-sm font-bold text-[#0F1116] transition-colors hover:bg-white"
            >
              Get notified
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#about"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-[#B8EF72] hover:text-[#B8EF72]"
            >
              Explore the event
              <ArrowDown size={17} />
            </a>
          </div>

          {/* Registration Note */}
          <p className="mt-5 text-sm text-[#A9B0BB]">
            Registration will open soon. Join the notify list to stay updated.
          </p>
        </div>

        {/* Event Timeline */}
        <div className="mt-24 border-t border-white/10 pt-10 sm:mt-32">
          <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8EF72]">
                Saturday · 3 April 2027
              </p>
              <h2 className="text-2xl font-bold uppercase text-white sm:text-3xl">
                A day at <span className="text-[#B8EF72]">DataFest</span>
              </h2>
            </div>

            <span className="text-sm text-[#A9B0BB]">8:00 AM — 6:00 PM</span>
          </div>

          {/* Timeline Track */}
          <div className="relative mb-10 hidden h-3 rounded-full bg-[#2F3543] sm:block">
            <div className="absolute inset-y-0 left-0 w-full rounded-full bg-[#B8EF72]" />

            {schedule.map((item, index) => (
              <div
                key={item.time}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ left: item.position }}
              >
                <div className="h-5 w-5 rounded-full border-[4px] border-[#0F1116] bg-[#B8EF72]" />
              </div>
            ))}
          </div>

          {/* Timeline Details */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-4 sm:gap-4">
            {schedule.map((item, index) => (
              <div
                key={item.time}
                className="relative border-l-2 border-[#B8EF72] pl-5 sm:border-l-0 sm:pl-0"
              >
                <div className="absolute -left-[6px] top-1 h-3 w-3 rounded-full bg-[#B8EF72] sm:hidden" />

                <p className="text-sm font-bold text-[#B8EF72]">{item.time}</p>

                <h3 className="mt-2 text-lg font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-[#A9B0BB]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Dinner Note */}
          <div className="mt-12 flex flex-col gap-2 rounded-xl border border-white/10 bg-[#262B36]/60 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-white">
              The day doesn't have to end here.
            </p>

            <p className="text-sm text-[#A9B0BB]">
              Optional dinner details will be announced soon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
