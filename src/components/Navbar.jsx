import React from "react";
import Button from "./Button";

const Navbar = ({ onNavigate }) => {
  return (
    <nav className="absolute top-0 w-full z-50 flex items-center justify-between px-8 py-6">
      {/* Logo */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => onNavigate("landing")}
      >
        <span className="text-3xl font-serif font-black text-[#991B1B] tracking-wider">
          HATI
        </span>
      </div>

      {/* Links */}
      <div className="hidden md:flex gap-8 text-sm font-semibold text-[#1E3A8A]">
        <button className="hover:text-[#991B1B] transition-colors">
          Features
        </button>
        <button className="hover:text-[#991B1B] transition-colors">
          How It Works
        </button>
      </div>

      {/* CTA */}
      <div>
        
        <Button
          variant="Secondary"
          className="px-5 py-2 mx-2 text-sm hover:text-[#991B1B] transition-colors"
          onClick={() => onNavigate("Login")}
        >
          Login
        </Button>
        

        <Button
          variant="Secondary"
          onClick={() => onNavigate("Register")}
          className="px-5 py-2 mx-2 text-sm hover:text-[#991B1B] transition-colors"
        >
          Register
        </Button>
        <Button
          variant="primary"
          onClick={() => onNavigate("input")}
          className="px-5 py-2 text-sm"
        >
          Plan Trip
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
