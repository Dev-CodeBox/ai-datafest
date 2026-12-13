const exploreLinks = [
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Speakers",
    link: "#speakers",
  },
  {
    name: "Agenda",
    link: "#agenda",
  },
  {
    name: "FAQ",
    link: "#faq",
  },
];

const communityLinks = [
  {
    name: "Discord",
    link: "https://discord.com",
  },
  {
    name: "LinkedIn",
    link: "https://linkedin.com",
  },
  {
    name: "Instagram",
    link: "https://instagram.com",
  },
];

export default function Footer() {
  return (
    <footer
      className="
relative
overflow-hidden
border-t
border-white/10
bg-[#0F1116]
py-20
"
    >
      {/* Glow */}

      <div
        className="
absolute
left-1/2
top-0
h-80
w-80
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
max-w-7xl
px-6
"
      >
        <div
          className="
grid
gap-12
sm:grid-cols-2
lg:grid-cols-4
"
        >
          {/* Brand */}

          <div>
            <div
              className="
flex
items-center
gap-3
"
            >
              <div
                className="
flex
h-12
w-12
items-center
justify-center
rounded-2xl
bg-[#B8EF72]
font-black
text-[#0F1116]
"
              >
                IDC
              </div>

              <div>
                <p className="font-bold text-white">Indian Data Club</p>

                <p className="text-xs text-white/50">AI & DataFest 2027</p>
              </div>
            </div>

            <p
              className="
mt-6
max-w-xs
text-sm
leading-relaxed
text-[#A9B0BB]
"
            >
              Building India's largest community for AI, data professionals and
              future technology builders.
            </p>
          </div>

          {/* Explore */}

          <div>
            <h3 className="font-semibold text-white">Explore</h3>

            <div
              className="
mt-5
space-y-3
"
            >
              {exploreLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  className="
block
text-sm
text-[#A9B0BB]
transition
hover:text-[#B8EF72]
"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Community */}

          <div>
            <h3 className="font-semibold text-white">Community</h3>

            <div
              className="
mt-5
space-y-3
"
            >
              {communityLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
block
text-sm
text-[#A9B0BB]
transition
hover:text-[#B8EF72]
"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}

          <div>
            <h3 className="font-semibold text-white">Contact</h3>

            <div
              className="
mt-5
space-y-3
"
            >
              <p
                className="
text-sm
text-[#A9B0BB]
"
              >
                Hello@indiandataclub.com
              </p>

              <a
                href="#"
                className="
block
text-sm
text-[#A9B0BB]
transition
hover:text-[#B8EF72]
"
              >
                Code of Conduct
              </a>

              <a
                href="#"
                className="
block
text-sm
text-[#A9B0BB]
transition
hover:text-[#B8EF72]
"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div
          className="
mt-16
flex
flex-col
gap-4
border-t
border-white/10
pt-8
text-sm
text-[#A9B0BB]
sm:flex-row
sm:items-center
sm:justify-between
"
        >
          <p>© 2027 Indian Data Club. All rights reserved.</p>

          <p
            className="
text-white/40
"
          >
            AI • Data • Community
          </p>
        </div>
      </div>
    </footer>
  );
}
