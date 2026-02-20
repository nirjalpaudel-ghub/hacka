import React, { useState } from "react";
import Navbar from "./components/Navbar";
import LandingScreen from "./components/LandingScreen";
import TripInputScreen from "./components/TripInputScreen";
import DashboardScreen from "./components/DashboardScreen";

export default function App() {
  // Simple state router: 'landing' | 'input' | 'dashboard'
  const [currentScreen, setCurrentScreen] = useState("landing");

  return (
    <div className="font-sans text-gray-800 selection:bg-[#F59E0B]/30">
      {/* Navbar is persistent across landing and input, but hidden on dashboard for space */}
      {currentScreen !== "dashboard" && (
        <Navbar onNavigate={setCurrentScreen} />
      )}

      {/* Screen Rendering */}
      {currentScreen === "landing" && (
        <LandingScreen onNavigate={setCurrentScreen} />
      )}
      {currentScreen === "input" && (
        <TripInputScreen onNavigate={setCurrentScreen} />
      )}
      {currentScreen === "dashboard" && <DashboardScreen />}
    </div>
  );
}
