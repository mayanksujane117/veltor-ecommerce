import { ArrowRight } from "lucide-react";

import { Link } from "react-router-dom";

function CollectionsSection() {

  const collections = [
    {
      title: "MEN’S COLLECTION",

      subtitle: "PREMIUM",

      image:
        "/images/men.png",

      link: "/men",
    },

    {
      title:
        "WOMEN’S COLLECTION",

      subtitle: "ELEGANT",

      image:
        "/images/women.jpeg",

      link: "/women",
    },

    {
      title:
        "GEN-Z COLLECTION",

      subtitle:
        "STREETWEAR",

      image:
        "/images/hero.png",

      link: "/genz",
    },
  ];

  return (

    <section className="bg-black text-white py-14 px-5 md:px-10">

      {/* TOP SECTION */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-10">

        <div>

          <p className="text-[#D4AF37] tracking-[6px] text-xs mb-4 uppercase">
            OUR WORLD
          </p>

          <h1 className="text-4xl md:text-6xl font-black uppercase leading-none">
            COLLECTIONS
          </h1>

          <p className="text-zinc-400 mt-4 text-sm md:text-lg max-w-[600px]">
            Curated fits for every vibe.
            Made for every you.
          </p>

        </div>

        {/* BUTTON */}
        <button className="border border-[#D4AF37] text-[#D4AF37] px-7 py-4 uppercase tracking-[3px] hidden lg:flex items-center gap-3 hover:bg-[#D4AF37] hover:text-black duration-300 rounded-xl text-sm font-bold">

          VIEW ALL COLLECTIONS

          <ArrowRight size={18} />

        </button>

      </div>

      {/* COLLECTION CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {collections.map((item, index) => (

          <Link
            to={item.link}
            key={index}
            className="relative h-[520px] rounded-[28px] overflow-hidden group border border-zinc-800"
          >

            {/* IMAGE */}
            <img
              src={item.image}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 duration-700"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

            {/* CONTENT */}
            <div className="absolute bottom-0 left-0 p-6 w-full">

              <p className="text-[#D4AF37] tracking-[4px] text-xs mb-3 uppercase">
                {item.subtitle}
              </p>

              <h1 className="text-3xl md:text-4xl font-black leading-tight uppercase">

                {item.title}

              </h1>

              {/* GOLD LINE */}
              <div className="w-12 h-[2px] bg-[#D4AF37] mt-5 mb-5"></div>

              {/* BUTTON */}
              <button className="border border-zinc-500 px-6 py-3 uppercase tracking-[3px] flex items-center gap-3 hover:border-[#D4AF37] hover:text-[#D4AF37] duration-300 rounded-xl text-sm font-bold">

                EXPLORE NOW

                <ArrowRight size={16} />

              </button>

            </div>

          </Link>

        ))}

      </div>

    </section>

  );
}

export default CollectionsSection;