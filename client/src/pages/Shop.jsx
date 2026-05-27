import { useState } from "react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import SearchBar from "../components/search/SearchBar";
import CategoryFilter from "../components/filters/CategoryFilter";

import ProductCard from "../components/products/ProductCard";

import products from "../data/products";
import menCategories from "../data/menCategories";

function Shop() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("");

  const filteredProducts = products.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selected === "" ||
      item.category.toLowerCase() ===
        selected.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <section className="bg-black min-h-screen px-10 lg:px-20 py-20">
        <h1 className="text-6xl font-bold mb-14">
          Shop Collection
        </h1>

        <div className="flex flex-col gap-10 mb-16">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <CategoryFilter
            categories={menCategories}
            selected={selected}
            setSelected={setSelected}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Shop;