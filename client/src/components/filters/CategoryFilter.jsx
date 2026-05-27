function CategoryFilter({
  categories,
  selected,
  setSelected,
}) {
  return (
    <div className="flex flex-wrap gap-4">
      {categories.map((item, index) => (
        <button
          key={index}
          onClick={() => setSelected(item)}
          className={`px-6 py-3 rounded-xl border duration-300 ${
            selected === item
              ? "bg-yellow-500 text-black border-yellow-500"
              : "border-zinc-700 text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;