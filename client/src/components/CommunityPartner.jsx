import { ArrowRight, Users } from "lucide-react";

export default function CommunityPartner() {
  return (
    <section
      id="community"
      className="
relative
overflow-hidden
bg-[#0F1116]
py-32
"
    >
      {/* Glow */}

      <div
        className="
absolute
left-1/2
top-20
h-96
w-96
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
px-6
"
      >
        <div
          className="
rounded-[50px]
border
border-white/10
bg-[#1B1B1B]/70
px-8
py-20
text-center
backdrop-blur-xl
md:px-20
"
        >
          {/* Icon */}

          <div
            className="
mx-auto
flex
h-16
w-16
items-center
justify-center
rounded-2xl
bg-[#B8EF72]
text-black
"
          >
            <Users size={32} />
          </div>

          <p
            className="
mt-8
text-sm
font-semibold
uppercase
tracking-[0.3em]
text-[#B8EF72]
"
          >
            Community Partner
          </p>

          <h2
            className="
mt-6
text-5xl
font-extrabold
uppercase
leading-[0.95]
text-white
lg:text-8xl
"
          >
            Build With
            <span
              className="
block
text-[#B8EF72]
"
            >
              IDC
            </span>
          </h2>

          <p
            className="
mx-auto
mt-8
max-w-2xl
text-lg
leading-relaxed
text-[#A9B0BB]
"
          >
            Partner with Indian Data Club to bring AI & DataFest closer to your
            community. Collaborate, connect and create impact with thousands of
            data enthusiasts.
          </p>

          <button
            className="
mx-auto
mt-10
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
transition
hover:scale-105
"
          >
            <span
              className="
flex
h-11
w-11
items-center
justify-center
rounded-full
bg-white
"
            >
              <ArrowRight size={18} />
            </span>
            Become a Community Partner
          </button>
        </div>
      </div>
    </section>
  );
}
