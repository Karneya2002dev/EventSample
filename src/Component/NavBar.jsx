import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // For mobile menu icons
import logo from "../assets/design.jpg"; // ✅ Add your logo image here

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black shadow-md relative">
      {/* Logo + Brand */}
      <div className="flex items-center gap-3">
        <img src={logo} alt="EventFlow Logo" className="h-10 w-10 object-contain" />
        <h1 className="text-2xl font-bold text-purple-500">EventFlow</h1>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-gray-300 font-medium">
        <li className="hover:text-purple-400 cursor-pointer transition">Home</li>
        {/* <li className="hover:text-purple-400 cursor-pointer transition">Pages</li> */}
        <li className="hover:text-purple-400 cursor-pointer transition">Services</li>
        <li className="hover:text-purple-400 cursor-pointer transition">Event</li>
        <li className="hover:text-purple-400 cursor-pointer transition">Blog</li>
        <li className="hover:text-purple-400 cursor-pointer transition">Contact</li>
      </ul>

      {/* Buy Ticket Button */}
      <button className="hidden md:block bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-lg text-white font-medium transition">
        Buy Ticket
      </button>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-300"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-black text-gray-300 flex flex-col items-center gap-6 py-6 md:hidden z-50 shadow-lg">
          <a href="#" className="hover:text-purple-400">Home</a>
          <a href="#" className="hover:text-purple-400">Pages</a>
          <a href="#" className="hover:text-purple-400">Services</a>
          <a href="#" className="hover:text-purple-400">Event</a>
          <a href="#" className="hover:text-purple-400">Blog</a>
          <a href="#" className="hover:text-purple-400">Contact</a>
          <button className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-lg text-white font-medium transition">
            Buy Ticket
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
