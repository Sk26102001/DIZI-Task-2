import React, { useState } from "react";
import { IoCallOutline } from "react-icons/io5";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="text-black p-4 sticky  backdrop-blur-sm bg-white/30 top-0 z-50">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">tutstar</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-4 items-center">
          <a href="#" className=" hover:bg-blue-400 text-black px-4 py-1 rounded-lg border border-black">Contact</a>
          <a href="#"
          className=" hover:bg-blue-400 text-black px-4 py-1 rounded-lg border border-black">About us</a>
          <a href="#" className=" hover:bg-blue-400 text-black px-4 py-1 rounded-lg border border-black">Courses</a>
          <button className="bg-orange-400 text-white px-4 py-1 rounded-lg flex items-center gap-2">
      <IoCallOutline className="text-xl" />
      <span>Call us</span>
    </button>
          <button className="bg-purple-600 text-white px-4 py-1 rounded-lg">Signup/Login</button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-2 px-4 space-y-2">
          <a href="#" className="block">Contact</a>
          <a href="#" className="block">About us</a>
          <a href="#" className="block">Courses</a>
          <button className="w-full bg-orange-400 text-white px-4 py-1 rounded"
          >Call us</button>
          <button className="w-full bg-purple-600 text-white px-4 py-1 rounded">Signup/Login</button>
        </div>
      )}
    </header>
  );
}
