import React from "react";
import HeroPage from "../heroSection/HeroPage";
import CategoriesPage from "../categories/CategoriesPage";

const HomeScreen = () => {
  return (
    <main className="min-h-screen w-full bg-white">

      {/* Hero Section */}
      <section>
        <HeroPage />
      </section>

      {/* Categories */}
      <section>
        <CategoriesPage />
      </section>

    </main>
  );
};

export default HomeScreen;