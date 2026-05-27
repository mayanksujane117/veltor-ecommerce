import { ShoppingCart } from "lucide-react";

import { useDispatch } from "react-redux";

import { addToCart } from "../../redux/slices/cartSlice";

function ProductCard({ product }) {

  const dispatch = useDispatch();

  // ADD TO CART FUNCTION
  const handleCart = () => {

    dispatch(addToCart(product));

    alert("Added To Cart");

  };

  return (
    <div
      className="bg-[#111111] border border-zinc-800 rounded-3xl overflow-hidden hover:border-[#D4AF37] duration-300"
    >
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="h-[420px] w-full object-cover"
      />

      {/* Content */}
      <div className="p-6">

        {/* Product Name */}
        <h1 className="text-2xl font-semibold text-white">
          {product.name}
        </h1>

        {/* Price */}
        <p className="text-[#D4AF37] text-2xl mt-3 font-bold">
          ₹{product.price}
        </p>

        {/* Add To Cart */}
        <button
          onClick={handleCart}
          className="bg-[#D4AF37] text-black px-6 py-3 rounded-xl mt-6 flex items-center justify-center gap-3 w-full uppercase tracking-[3px] duration-300 hover:scale-[1.02]"
          style={{
            fontSize: "13px",
            fontWeight: "700",
          }}
        >
          <ShoppingCart size={18} />

          ADD TO CART
        </button>

      </div>
    </div>
  );
}

export default ProductCard;