import React from "react";
import { NavLink } from "react-router";

const categories = [
  {
    image: "mobile.png",
    title: "Smartphones",
    description:
      "Discover the latest smartphones with powerful performance, great cameras, and modern features.",
    category: "smartphones",
  },
  {
    image: "pc.png",
    title: "Laptops",
    description:
      "Find reliable laptops for studying, working, gaming, and everyday productivity.",
    category: "laptops",
  },
  {
    image: "tablet.png",
    title: "Tablets",
    description:
      "Explore versatile tablets perfect for entertainment, study, creativity, and everyday use.",
    category: "tablets",
  },
];

const CategoriesPage = () => {
  return (
    <section className="my-14 px-6 md:px-20">

      {/* Heading */}
      <div className="mb-10 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
          Explore Tech Lake
        </p>

        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Shop by Category
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 md:text-base">
          Explore our collection of quality technology products and find
          exactly what you need.
        </p>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {categories.map((item) => (
          <NavLink
            to="/product"
            key={item.title}
            state={{ items: item }}
            className="group rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
          >

            {/* Image */}
            <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
              <img
                src={`./icons/${item.image}`}
                alt={item.title}
                className="h-28 object-contain transition duration-300 group-hover:scale-110"
              />
            </div>

            {/* Title */}
            <h3 className="mt-5 text-xl font-bold text-gray-800 transition duration-300 group-hover:text-primary">
              {item.title}
            </h3>

            {/* Description */}
            <p className="mt-3 text-sm leading-6 text-gray-500">
              {item.description}
            </p>

            {/* Explore */}
            <div className="mt-5 font-semibold text-primary transition duration-300 group-hover:text-primaryHover">
              Explore Products →
            </div>

          </NavLink>
        ))}

      </div>
    </section>
  );
};

export default CategoriesPage;