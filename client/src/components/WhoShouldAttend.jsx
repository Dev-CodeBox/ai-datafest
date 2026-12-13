import atd_1 from "../assets/images/whoshouldattend/atd_1.webp";
import atd_2 from "../assets/images/whoshouldattend/atd_2.webp";
import atd_3 from "../assets/images/whoshouldattend/atd_3.webp";

export default function WhoShouldAttend() {
  const audiences = [
    {
      title: "Aspiring AI & Data Professionals",
      description:
        "Get practical career insights, hear learner success stories and connect with people on a similar path.",
      image: atd_1,
    },
    {
      title: "Professionals in AI & Data Space",
      description:
        "Connect with the community, exchange experiences and gain fresh perspectives from fellow professionals.",
      image: atd_2,
    },
    {
      title: "Industry Experts",
      description:
        "Connect with rising talent, exchange ideas and explore potential collaborations.",
      image: atd_3,
    },
  ];
  return (
    <section
      id="attend"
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
      max-w-7xl
      px-6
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
          text-sm
          font-semibold
          uppercase
          tracking-[0.3em]
          text-[#B8EF72]
          "
          >
            Audience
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
            Who Should
            <span className="text-[#B8EF72]"> Attend</span>
          </h2>
          <p
            className="
          mx-auto
          mt-6
          max-w-2xl
          text-lg
          text-[#A9B0BB]
          "
          >
            If you're anywhere on this list, this evening was planned with you
            in mind.
          </p>
        </div>
        <div
          className="
        mt-14
        grid
        gap-6
        md:grid-cols-3
        "
        >
          {audiences.map((item) => (
            <article
              key={item.title}
              className="
            group
            overflow-hidden
            rounded-[28px]
            border
            border-white/10
            bg-[#171A1F]
            transition-all
            duration-300
            hover:-translate-y-2
            hover:border-[#B8EF72]/40
            "
            >
              <div
                className="
              h-44
              overflow-hidden
              "
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                h-full
                w-full
                object-cover
                transition
                duration-500
                group-hover:scale-105
                "
                />
              </div>
              <div
                className="
              p-6
              "
              >
                <h3
                  className="
                text-xl
                font-bold
                leading-snug
                text-white
                "
                >
                  {item.title}
                </h3>
                <p
                  className="
                mt-3
                text-sm
                leading-7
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
