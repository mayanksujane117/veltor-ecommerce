function Women() {

  const categories = [

    "Shirts",
    "T-Shirts",
    "Jackets",
    "Trending",
    "Gen Z Fashion",
    "Pants",
    "Baggy Pants",
    "Straight Fit",
    "Bottom Cut",
    "Cargo",
    "Watches",
    "Belts",
    "Accessories",
    "Perfumes",
    "Caps",

  ];

  return (

    <section className="bg-black min-h-screen text-white px-10 py-20">

      <h1 className="text-7xl font-black mb-16">
        MEN COLLECTION
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {categories.map((item, index) => (

          <div
            key={index}
            className="bg-[#111111] border border-zinc-800 rounded-3xl p-10 hover:border-[#D4AF37] duration-300 cursor-pointer"
          >

            <h1 className="text-2xl font-bold">
              {item}
            </h1>

          </div>

        ))}

      </div>

    </section>

  );
}

export default Women;