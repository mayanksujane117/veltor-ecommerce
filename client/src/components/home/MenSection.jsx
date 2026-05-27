import products from "../../data/products";
import ProductCard from "../products/ProductCard";

function MenSection() {
  const menProducts = products.filter(
    (item) => item.gender === "men"
  );

  return (
    <section className="bg-black py-20 px-10 lg:px-20">
      <div className="flex justify-between items-center mb-14">
        <h1 className="text-5xl font-bold">
          Men's Collection
        </h1>

        <button className="text-yellow-500 uppercase tracking-[2px]">
          View All →
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {menProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default MenSection;