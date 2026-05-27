import ProductCard from "../products/ProductCard";

const Section = [
  {
    id: 1,
    name: 'Premium Jacket',
    price: 2999,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
  },
  {
    id: 2,
    name: 'Luxury Hoodie',
    price: 2499,
    image:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c',
  },
  {
    id: 3,
    name: 'GenZ T-Shirt',
    price: 1499,
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b',
  },
]

function TrendingProducts() {
  return (
    <section className="px-10 py-20 bg-black">
      <h1 className="text-5xl font-bold mb-14">
        Trending Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {Section.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default TrendingProducts