const categories = [
  {
    title: "T-Shirts",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
  },

  {
    title: "Hoodies",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
  },

  {
    title: "Jackets",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b",
  },

  {
    title: "Pants",
    image:
      "https://images.unsplash.com/photo-1514996937319-344454492b37",
  },

  {
    title: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
  },
];

function CategoryGrid() {
  return (
    <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 bg-black px-2">
      {categories.map((item, index) => (
        <div
          key={index}
          className="relative h-[320px] overflow-hidden group border border-zinc-900"
        >
          <img
            src={item.image}
            alt=""
            className="w-full h-full object-cover group-hover:scale-110 duration-700"
          />

          <div className="absolute inset-0 bg-black/50"></div>

          <div className="absolute bottom-8 left-8 z-10">
            <h1 className="text-3xl font-semibold mb-3">
              {item.title}
            </h1>

            <button className="text-yellow-500 uppercase tracking-[2px] text-sm">
              Explore →
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default CategoryGrid;