import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = {
  "Event Details": [
    {
      question: "Where will Codebasics AI Day take place?",
      answer: "The event will take place at T-Hub, Hyderabad.",
    },
    {
      question: "When will Codebasics AI Day be held?",
      answer: "The event will be held on Saturday, 5th September.",
    },
    {
      question: "Is parking available at the venue?",
      answer: "Parking details will be shared with registered attendees.",
    },
  ],

  Registration: [
    {
      question: "How do I receive confirmation?",
      answer:
        "After registration, confirmation details will be sent to your email.",
    },
    {
      question: "I did not receive confirmation email. What should I do?",
      answer: "Please check your spam folder or contact our support team.",
    },
  ],

  Sponsors: [
    {
      question: "How can I become a sponsor?",
      answer:
        "Companies can connect with our partnership team for sponsorship opportunities.",
    },
  ],

  Support: [
    {
      question: "Who can I contact for more questions?",
      answer: "Reach out to events@codebasics.io for any queries.",
    },
  ],
};

export default function FAQ() {
  const categories = Object.keys(faqData);

  const [activeCategory, setActiveCategory] = useState("Event Details");

  const [open, setOpen] = useState(null);

  return (
    <section
      id="faq"
      className="
relative
bg-[#0F1116]
py-20
"
    >
      <div
        className="
mx-auto
max-w-6xl
px-6
"
      >
        <div className="grid gap-10 lg:grid-cols-[250px_1fr]">
          {/* LEFT FILTER */}

          <div>
            <p
              className="
text-xs
font-semibold
uppercase
tracking-[0.3em]
text-[#B8EF72]
"
            >
              FAQ
            </p>

            <h2
              className="
mt-4
text-4xl
font-bold
text-white
"
            >
              Questions
              <span className="text-[#B8EF72]">?</span>
            </h2>

            <div
              className="
mt-8
space-y-2
"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setOpen(null);
                  }}
                  className={`
w-full
rounded-xl
px-4
py-3
text-left
text-sm
font-medium
transition

${
  activeCategory === cat
    ? "bg-[#B8EF72] text-black"
    : "bg-white/5 text-white hover:bg-white/10"
}

`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT FAQ */}

          <div
            className="
space-y-3
"
          >
            {faqData[activeCategory].map((faq, index) => {
              const active = open === index;

              return (
                <div
                  key={faq.question}
                  className="
rounded-xl
border
border-white/10
bg-white/[0.03]
"
                >
                  <button
                    onClick={() => setOpen(active ? null : index)}
                    className="
flex
w-full
items-center
justify-between
px-5
py-4
text-left
"
                  >
                    <span
                      className="
text-sm
font-semibold
text-white
md:text-base
"
                    >
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={18}
                      className={`
text-[#B8EF72]
transition-transform

${active ? "rotate-180" : ""}

`}
                    />
                  </button>

                  {active && (
                    <p
                      className="
border-t
border-white/10
px-5
py-4
text-sm
leading-relaxed
text-[#A9B0BB]
"
                    >
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
