import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="relative top-[30px] left-[155px] w-[1165px] h-[45px] flex items-center justify-between #F8F8F8 text-black px-4">
      {/* Logo */}
      <div className="text-3xl font-semibold">
        Digitrix.agency
      </div>

      {/* Links */}
      <ul className="hidden md:flex space-x-10 ml-60">
        <li className="hover:text-blue-600 cursor-pointer gap-6">Demos</li>
        <li className="hover:text-blue-600 cursor-pointer">Pages</li>
        <li className="hover:text-blue-600 cursor-pointer">Support</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>

      {/* Button */}
      <button className="hidden md:block bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition mr-10">
        Get A Free Quote
      </button>
    </nav>
  );
};

export default Navbar;

