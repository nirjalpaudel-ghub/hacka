import React from "react";
import Button from "./Button";

const LandingScreen = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] relative overflow-hidden flex flex-col pt-24 pb-12">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#991B1B] to-transparent"></div>

      {/* Hero Section */}
      <section className="px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center flex-grow">
        <div className="flex flex-col gap-6 z-10">
          <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight text-[#1E3A8A]">
            Travel Nepal. <br />
            <span className="text-[#991B1B]">Adapt Intelligently.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-md">
            AI-powered adaptive travel planning for unpredictable destinations.
          </p>
          <div className="flex gap-4 mt-4">
            <Button variant="primary" onClick={() => onNavigate("input")}>
              Plan My Trip
            </Button>
            <Button variant="outline">Watch Demo</Button>
          </div>
        </div>

        {/* 3D Map Placeholder */}
        <div className="relative w-full aspect-square md:aspect-video lg:aspect-square bg-[#1E3A8A]/5 rounded-3xl border border-[#1E3A8A]/10 shadow-2xl flex items-center justify-center z-10 overflow-hidden">
          <div className="absolute w-64 h-64 bg-[#F59E0B]/20 blur-[100px] rounded-full"></div>
          <div className="text-center">
            <span className="text-6xl block mb-4">🏔️</span>
            <p className="text-[#1E3A8A] font-semibold">
              [ Interactive 3D Topographic Map ]
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Glowing markers & animated weather 🌤️
            </p>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="px-8 max-w-7xl mx-auto w-full mt-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "🧠",
              title: "Risk-Aware Planning",
              desc: "Anticipate delays before they happen.",
            },
            {
              icon: "💰",
              title: "Budget Optimization",
              desc: "Maximize experience within your cost.",
            },
            {
              icon: "⚡",
              title: "Dynamic Replanning",
              desc: "Auto-adjust when disruptions occur.",
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white/80 backdrop-blur-md p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-[#1E3A8A] mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingScreen;
