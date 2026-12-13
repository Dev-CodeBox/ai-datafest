import exp_1 from "../assets/images/exp_1.webp";
import exp_2 from "../assets/images/exp_2.webp";
import exp_3 from "../assets/images/exp_3.webp";

export default function Experience() {
  const experiences = [
    {
      title: "Meet Your Community",
      description:
        "Connect with AI engineers, founders, students and data professionals. Build meaningful relationships beyond the event.",
      image: exp_1,
    },
    {
      title: "Learn From Industry Leaders",
      description:
        "Hear real career journeys, practical insights and sessions from experts building AI solutions.",
      image: exp_2,
    },
    {
      title: "Have Fun & Make Memories",
      description:
        "Enjoy networking, activities, conversations and moments you'll remember with the community.",
      image: exp_3,
    },
  ];

  return (
    <section
      id="experience"
      className="
      relative
      overflow-hidden
      bg-[#0F1116]
      py-24
      lg:py-28
      "
    >
      <div
        className="absolute inset-0 opacity-20"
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
        h-[350px]
        w-[350px]
        -translate-x-1/2
        rounded-full
        bg-[#B8EF72]/10
        blur-[150px]
        "
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="
            text-sm
            font-semibold
            uppercase
            tracking-[0.3em]
            text-[#B8EF72]
            "
          >
            Experience
          </p>
          <h2
            className="
            mt-5
            text-3xl
            font-extrabold
            tracking-tight
            text-white
            md:text-4xl
            "
          >
            What You'll
            <span className="ml-3 text-[#B8EF72]">Experience</span>
          </h2>
          <p
            className="
            mx-auto
            mt-5
            max-w-2xl
            text-base
            leading-7
            text-[#A9B0BB]
            md:text-lg
            "
          >
            Three reasons learners keep coming back and making this a yearly
            tradition.
          </p>
        </div>
        <div
          className="
          mt-14
          grid
          gap-6
          md:grid-cols-2
          lg:grid-cols-3
          "
        >
          {experiences.map((item) => (
            <article
              key={item.title}
              className="
              group
              overflow-hidden
              rounded-[26px]
              border
              border-white/10
              bg-[#171A1F]
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#B8EF72]/40
              "
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                  h-48
                  w-full
                  object-cover
                  transition
                  duration-500
                  group-hover:scale-105
                  "
                />
              </div>
              <div className="p-6">
                <h3
                  className="
                  text-xl
                  font-bold
                  text-white
                  "
                >
                  {item.title}
                </h3>
                <p
                  className="
                  mt-3
                  text-sm
                  leading-6
                  text-[#A9B0BB]
                  "
                >
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
