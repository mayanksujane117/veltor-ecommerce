import { useParams } from "react-router-dom";
import products from "../data/products";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  return (
    <>
      <Navbar />

      <section className="bg-black min-h-screen px-10 lg:px-20 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <img
            src={product.image}
            alt=""
            className="w-full rounded-3xl"
          />

          <div>
            <h1 className="text-6xl font-bold mb-8">
              {product.name}
            </h1>

            <p className="text-yellow-500 text-4xl mb-8">
              ₹{product.price}
            </p>

            <p className="text-zinc-400 leading-8 mb-10">
              Luxury premium quality fashion made for
              modern Gen-Z aesthetics.
            </p>

            <div className="flex gap-4 mb-10">
              {product.sizes.map((size, index) => (
                <button
                  key={index}
                  className="border border-zinc-700 px-6 py-3 rounded-xl"
                >
                  {size}
                </button>
              ))}
            </div>

            <button className="bg-yellow-500 text-black px-10 py-5 rounded-xl font-semibold">
              Add To Cart
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ProductDetails;