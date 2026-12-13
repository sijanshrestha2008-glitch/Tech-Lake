import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const HeroPage = () => {
  return (
    <section className="bg-slate-950">
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        showIndicators={true}
        interval={4000}
        transitionTime={700}
        swipeable
        emulateTouch
        className="hero-carousel"
      >
        {/* Slide 1 */}
        <div className="relative h-450px md:h-550px">
          <img
            src="./a1.jpg"
            alt="Latest technology"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-0 flex items-center">
            <div className="px-8 text-left md:px-20">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary md:text-base">
                Welcome to Tech Lake
              </p>

              <h1 className="max-w-xl text-4xl font-bold text-white md:text-6xl">
                Upgrade Your
                <span className="text-primary"> Technology</span>
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-6 text-gray-200 md:text-base">
                Discover the latest smartphones, laptops, tablets and
                accessories at Tech Lake.
              </p>

              <button className="mt-7 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition duration-300 hover:bg-primaryHover">
                Shop Now
              </button>
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="relative h-450px md:h-550px">
          <img
            src="./b1.jpg"
            alt="New technology arrivals"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-0 flex items-center">
            <div className="px-8 text-left md:px-20">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary md:text-base">
                New Arrivals
              </p>

              <h2 className="max-w-xl text-4xl font-bold text-white md:text-6xl">
                Latest Tech.
                <span className="text-primary"> Better Choice.</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-6 text-gray-200 md:text-base">
                Explore our newest collection of technology products
                designed for work, entertainment and everyday life.
              </p>

              <button className="mt-7 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition duration-300 hover:bg-primaryHover">
                Explore Products
              </button>
            </div>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="relative h-450px md:h-550px">
          <img
            src="./c1.jpg"
            alt="Tech Lake products"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="absolute inset-0 flex items-center">
            <div className="px-8 text-left md:px-20">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary md:text-base">
                Shop Smart
              </p>

              <h2 className="max-w-xl text-4xl font-bold text-white md:text-6xl">
                Everything You Need,
                <span className="text-primary"> In One Place</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-6 text-gray-200 md:text-base">
                Find reliable technology products and accessories
                at Tech Lake.
              </p>

              <button className="mt-7 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition duration-300 hover:bg-primaryHover">
                Start Shopping
              </button>
            </div>
          </div>
        </div>
      </Carousel>
    </section>
  );
};

export default HeroPage;