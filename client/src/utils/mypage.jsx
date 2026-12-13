        {/* Hero Visual Card */}

        <div
          className="
          relative
          mt-24
          w-full
          max-w-5xl
          overflow-hidden
          rounded-[40px]
          border
          border-white/10
          bg-[#1B1B1B]/80
          p-4
          backdrop-blur-xl
          "
        >

          {/* Image Placeholder */}

          <div
            className="
            relative
            h-[420px]
            overflow-hidden
            rounded-[32px]
            bg-gradient-to-br
            from-[#262B36]
            to-[#111318]
            "
          >

            <img
              src="/hero-event.jpg"
              alt="AI DataFest Event"
              className="
              h-full
              w-full
              object-cover
              opacity-80
              "
            />


            {/* Image Overlay */}

            <div
              className="
              absolute
              inset-0
              bg-gradient-to-t
              from-[#0F1116]
              via-transparent
              to-transparent
              "
            />


            {/* Floating Stats */}

            <div
              className="
              absolute
              bottom-8
              left-8
              flex
              flex-wrap
              gap-4
              "
            >

              <div
                className="
                rounded-2xl
                border
                border-white/10
                bg-white/10
                px-6
                py-4
                text-left
                text-white
                backdrop-blur-xl
                "
              >

                <p
                  className="
                  text-2xl
                  font-bold
                  "
                >
                  5000+
                </p>

                <p
                  className="
                  text-sm
                  text-white/70
                  "
                >
                  Community Members
                </p>

              </div>



              <div
                className="
                rounded-2xl
                border
                border-white/10
                bg-white/10
                px-6
                py-4
                text-left
                text-white
                backdrop-blur-xl
                "
              >

                <p
                  className="
                  text-2xl
                  font-bold
                  "
                >
                  30+
                </p>

                <p
                  className="
                  text-sm
                  text-white/70
                  "
                >
                  Expert Speakers
                </p>

              </div>


            </div>

          </div>



          {/* Timeline */}

          <div
            className="
            mt-8
            grid
            gap-6
            md:grid-cols-3
            "
          >

            {timeline.map((item)=>(

              <div
                key={item.time}
                className="
                rounded-3xl
                border
                border-white/10
                bg-[#262B36]
                p-6
                text-left
                "
              >

                <div
                  className="
                  mb-5
                  h-1
                  w-full
                  rounded-full
                  bg-[#B8EF72]
                  "
                />


                <p
                  className="
                  font-bold
                  text-[#B8EF72]
                  "
                >
                  {item.time}
                </p>


                <h3
                  className="
                  mt-2
                  text-xl
                  font-bold
                  text-white
                  "
                >
                  {item.title}
                </h3>


                <p
                  className="
                  mt-2
                  text-[#A9B0BB]
                  "
                >
                  {item.desc}
                </p>


              </div>

            ))}


          </div>


        </div>


      </div>


    </section>
  );
}