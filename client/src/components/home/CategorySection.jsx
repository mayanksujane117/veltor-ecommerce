const categories = [
  "T-Shirts",
  "Hoodies",
  "Jackets",
  "Pants",
  "Accessories",
];

function CategorySection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 px-10 py-20 bg-[#0a0a0a]">
      {categories.map((item) => (
        <div
          key={item}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 hover:border-yellow-500 duration-300"
        >
          <h1 className="text-2xl font-semibold mb-4">{item}</h1>

         <button
  className="border border-zinc-600 hover:border-yellow-500 hover:text-yellow-500 duration-300 px-10 py-5 uppercase tracking-[3px] rounded-xl"
  style={{
    fontSize: "14px",
    fontWeight: "700",
  }}
>
  EXPLORE COLLECTION
</button>
        </div>
      ))}
    </section>
  );
}

export default CategorySection;