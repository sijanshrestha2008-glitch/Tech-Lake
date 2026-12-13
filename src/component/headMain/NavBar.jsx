import React from "react";
import { FaCartPlus } from "react-icons/fa";
import { NavLink } from "react-router";

const NavBar = () => {
  const navLinkClass = ({ isActive }) =>
    `transition duration-300 ${
      isActive
        ? "text-primary font-semibold"
        : "text-gray-600 hover:text-primaryHover"
    }`;

  return (
    <nav className="bg-white shadow-sm">
      <div className="flex items-center justify-between px-6 py-4 md:px-20">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-primary transition duration-300 hover:text-primaryHover md:text-3xl"
        >
          Tech Lake
        </NavLink>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 text-base md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </div>

        {/* Cart */}
        <NavLink
          to="/cart"
          className="relative text-2xl text-gray-600 transition duration-300 hover:text-primary md:text-3xl"
        >
          <FaCartPlus />

          {/* Cart Badge */}
          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
            0
          </span>
        </NavLink>

      </div>
    </nav>
  );
};

export default NavBar;