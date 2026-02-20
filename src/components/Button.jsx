import React from "react";

const Button = ({ children, onClick, variant = "primary", className = "" }) => {
  const baseStyle =
    "px-6 py-3 rounded-md font-bold transition-all duration-200 inline-flex items-center justify-center";

  const variants = {
    primary:
      "bg-[#991B1B] hover:bg-[#7F1D1D] text-white shadow-lg shadow-red-900/20",
    outline:
      "bg-transparent border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white",
    accent: "bg-[#F59E0B] hover:bg-[#D97706] text-white shadow-md",
    ghost: "bg-transparent text-gray-600 hover:text-[#991B1B] hover:bg-red-50",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
