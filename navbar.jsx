import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = ["Home", "Upload", "Dashboard", "About"];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 shadow-md p-4">

      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        
        {/* Logo */}
        <div className="text-white font-extrabold text-2xl cursor-pointer tracking-wider hover:scale-110 transition duration-300">
          EventEye
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-white font-medium">
          {links.map((link) => (
            <li
              key={link}
              className="relative group cursor-pointer text-lg hover:scale-105 hover:shadow-lg transition duration-300"
            >
              {link}
              {/* underline hover animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-300 group-hover:w-full transition-all duration-300"></span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div
          className="md:hidden text-white cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX size={28} /> : <FiMenu size={28} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-gradient-to-b from-purple-600 via-pink-500 to-indigo-600 text-white font-medium flex flex-col space-y-4 p-6 animate-slideDown shadow-lg">
          {links.map((link) => (
            <li
              key={link}
              className="hover:text-yellow-300 hover:scale-105 hover:shadow-lg transition text-lg cursor-pointer"
            >
              {link}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
