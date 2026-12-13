import React from "react";
import { AiFillTikTok } from "react-icons/ai";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-gray-300">

      {/* Main Footer */}
      <div className="px-6 py-12 md:px-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-primary">
              Tech Lake
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
              Your trusted destination for the latest technology,
              smartphones, laptops, tablets, and accessories.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex gap-4 text-2xl">
              <a
                href="/"
                className="text-gray-400 transition duration-300 hover:text-primaryHover"
              >
                <FaFacebookSquare />
              </a>

              <a
                href="/"
                className="text-gray-400 transition duration-300 hover:text-primaryHover"
              >
                <FaSquareInstagram />
              </a>

              <a
                href="/"
                className="text-gray-400 transition duration-300 hover:text-primaryHover"
              >
                <AiFillTikTok />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/"
                  className="transition hover:text-primary"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/products"
                  className="transition hover:text-primary"
                >
                  Products
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="transition hover:text-primary"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="transition hover:text-primary"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 font-semibold text-white">
              Categories
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/laptops"
                  className="transition hover:text-primary"
                >
                  Laptops
                </a>
              </li>

              <li>
                <a
                  href="/smartphones"
                  className="transition hover:text-primary"
                >
                  Smartphones
                </a>
              </li>

              <li>
                <a
                  href="/tablets"
                  className="transition hover:text-primary"
                >
                  Tablets
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-4 font-semibold text-white">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="/faq"
                  className="transition hover:text-primary"
                >
                  FAQ
                </a>
              </li>

              <li>
                <a
                  href="/shipping"
                  className="transition hover:text-primary"
                >
                  Shipping Information
                </a>
              </li>

              <li>
                <a
                  href="/returns"
                  className="transition hover:text-primary"
                >
                  Returns & Refunds
                </a>
              </li>

              <li>
                <a
                  href="/privacy"
                  className="transition hover:text-primary"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800 px-6 py-5 md:px-20">
        <div className="flex flex-col items-center justify-between gap-3 text-sm md:flex-row">

          <p className="text-gray-500">
            © {new Date().getFullYear()} Tech Lake. All rights reserved.
          </p>

          <p className="text-gray-500">
            Made with{" "}
            <span className="text-primary">❤️</span> for technology lovers.
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;