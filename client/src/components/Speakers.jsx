import { FaLinkedin } from "react-icons/fa";
import spk_1 from "../assets/images/speakers/spk_1.webp";
import spk_2 from "../assets/images/speakers/spk_2.webp";
import spk_3 from "../assets/images/speakers/spk_3.webp";
import spk_4 from "../assets/images/speakers/spk_4.webp";
import spk_5 from "../assets/images/speakers/spk_5.webp";
import spk_6 from "../assets/images/speakers/spk_6.webp";
import spk_7 from "../assets/images/speakers/spk_7.webp";
import spk_8 from "../assets/images/speakers/spk_8.webp";

export default function Speakers() {
  const speakers = [
    {
      name: "Hemanand Vadivel",
      role: "Co-Founder @ Codebasics, Data Analytics Leader, Certified Supply Chain Professional",
      company: "Codebasics",
      image: spk_1,
      linkedin: "https://www.linkedin.com/in/hemvad/",
    },

    {
      name: "Bhavin Patel",
      role: "Founder @ AtliQ Technologies, Startup Consultant, AI & Data-Driven Growth Strategist",
      company: "AtliQ Technologies",
      image: spk_2,
      linkedin: "https://www.linkedin.com/in/bhawin2008/",
    },

    {
      name: "Siddhant Pandey",
      role: "AI Research Engineer @ Codebasics, Open Source Contributor, Google Developer Expert",
      company: "Codebasics",
      image: spk_3,
      linkedin: "https://www.linkedin.com/in/tnahddisttud/",
    },

    {
      name: "Sonu Kumar",
      role: "Founder @ AI Anytime",
      company: "Kodryx AI",
      image: spk_4,
      linkedin: "https://www.linkedin.com/in/sonukr0/",
    },

    {
      name: "Pavan Kumar",
      role: "Head Of AI @ Antz AI",
      company: "Antz AI",
      image: spk_5,
      linkedin: "https://www.linkedin.com/in/pavankumar/",
    },

    {
      name: "Snehith Allamraju",
      role: "Senior Director, Data Analytics Operations",
      company: "Dun & Bradstreet",
      image: spk_6,
      linkedin: "https://www.linkedin.com/in/snehithallamraju/",
    },

    {
      name: "Kalyan P",
      role: "AI & Data Science Practice Lead",
      company: "Confidential",
      image: spk_7,
      linkedin: "https://www.linkedin.com/in/itskpflow/",
    },

    {
      name: "Puspanjali Sarma",
      role: "Fractional Chief AI Officer & Founder",
      company: "Criterion AI Product Lab",
      image: spk_8,
      linkedin: "https://www.linkedin.com/in/puspanjalisarma/",
    },
  ];

  return (
    <section
      id="speakers"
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
          linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)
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
            Speakers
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
            Speakers & Panelists
            <span className="text-[#B8EF72]"> at AI & DataFest</span>
          </h2>
          <p
            className="
          mx-auto
          mt-6
          max-w-2xl
          text-lg
          leading-relaxed
          text-[#A9B0BB]
          "
          >
            Hear from the people bringing real experience, insights and
            innovation to the stage.
          </p>
        </div>
        <div
          className="
        mt-16
        grid
        gap-6
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
        "
        >
          {speakers.map((speaker) => (
            <article
              key={speaker.name}
              className="
            group
            overflow-hidden
            rounded-3xl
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
              h-60
              overflow-hidden
              bg-[#262B36]
              "
              >
                <img
                  src={speaker.image}
                  alt={speaker.name}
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
              p-5
              "
              >
                <h3
                  className="
                text-lg
                font-bold
                text-white
                "
                >
                  {speaker.name}
                </h3>

                <p
                  className="
                mt-3
                line-clamp-3
                min-h-[72px]
                text-sm
                leading-relaxed
                text-[#A9B0BB]
                "
                >
                  {speaker.role}
                </p>
                <div
                  className="
                mt-5
                flex
                items-center
                justify-between
                "
                >
                  <span
                    className="
                  text-sm
                  font-semibold
                  text-[#B8EF72]
                  "
                  >
                    {speaker.company}
                  </span>
                  <a
                    href={speaker.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  text-white
                  transition
                  hover:bg-[#B8EF72]
                  hover:text-black
                  "
                  >
                    <FaLinkedin size={18} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
