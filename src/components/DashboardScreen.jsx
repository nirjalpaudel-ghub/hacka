import React, { useState } from "react";
import Button from "./Button";

const DashboardScreen = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReplanning, setIsReplanning] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  const handleReplan = () => {
    setIsReplanning(true);
    setTimeout(() => {
      setIsReplanning(false);
      setIsModalOpen(false);
      setShowBanner(true);
    }, 2000); // Fake loading delay
  };

  return (
    <div className="h-screen bg-[#FAF9F6] flex flex-col pt-20">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-6">
          <h2 className="text-xl font-bold text-[#1E3A8A]">Trip Summary</h2>
          <span className="text-gray-500 text-sm font-medium">
            7 Days | Rs 60,000 | Moderate Risk
          </span>

          {/* Accommodation Filters */}
          <div className="hidden md:flex gap-2 ml-4">
            <span className="px-3 py-1 bg-[#CA8A04]/10 text-[#CA8A04] text-xs font-bold rounded-full">
              ☕ Teahouse
            </span>
            <span className="px-3 py-1 bg-[#C2410C]/10 text-[#C2410C] text-xs font-bold rounded-full">
              🏡 Community Homestay
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-gray-500 uppercase">
              Risk Score
            </span>
            <div className="bg-[#F59E0B] text-white px-3 py-1 rounded-md font-bold text-lg">
              72 / 100
            </div>
          </div>
          <p className="text-xs text-[#991B1B] font-semibold mt-1">
            High weather volatility in Lukla region.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow flex overflow-hidden">
        {/* LEFT PANEL: Map (45%) */}
        <div className="w-[45%] bg-[#0f172a] relative">
          <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-500">
            <span className="text-5xl mb-4">🗺️</span>
            <p>[ Mapbox Dark Theme Placeholder ]</p>
          </div>
          {/* Mock Pro Tip */}
          <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-lg shadow-xl max-w-xs">
            <p className="text-[#F59E0B] font-bold text-xs uppercase mb-1 flex items-center gap-1">
              <span>☸️</span> Pro Tip
            </p>
            <p className="text-gray-200 text-xs">
              Acclimatize in Namche Bazaar to avoid altitude sickness.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL: Timeline (55%) */}
        <div className="w-[55%] bg-[#FAF9F6] overflow-y-auto p-8 relative">
          {/* Alert Banner */}
          {showBanner && (
            <div className="mb-6 bg-[#F59E0B]/10 border-l-4 border-[#F59E0B] p-4 rounded-r-md animate-fade-in">
              <p className="text-[#C2410C] font-bold text-sm">
                ⚠ Lukla flight delayed. Trek shifted by 1 day. Added Kathmandu
                Heritage Walk.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-4">
            {/* Timeline Card 1 */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex overflow-hidden hover:shadow-md transition-shadow">
              <div className="w-2 bg-green-500"></div>
              <div className="p-5 flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-[#1E3A8A]">
                    Day 1 – Kathmandu
                  </h3>
                  <span className="text-xl">🌤️</span>
                </div>
                <p className="text-xs font-semibold text-green-600 mb-4 bg-green-50 inline-block px-2 py-1 rounded">
                  Risk: Low
                </p>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>• Swayambhunath</p>
                  <p>• Durbar Square</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 text-sm font-bold text-gray-500">
                  Cost: Rs 5,000
                </div>
              </div>
            </div>

            {/* Timeline Card 2 */}
            <div
              className={`bg-white rounded-xl shadow-sm border border-gray-100 flex overflow-hidden hover:shadow-md transition-all ${showBanner ? "ring-2 ring-[#F59E0B]" : ""}`}
            >
              <div className="w-2 bg-red-500"></div>
              <div className="p-5 flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-[#1E3A8A]">
                    Day 2 – Lukla Flight
                  </h3>
                  <span className="text-xl">🌧️</span>
                </div>
                <p className="text-xs font-semibold text-red-600 mb-4 bg-red-50 inline-block px-2 py-1 rounded">
                  Risk: High
                </p>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>• Domestic Airport</p>
                  <p>• Trek to Phakding</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 text-sm font-bold text-gray-500">
                  Cost: Rs 15,000
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 right-8 bg-[#991B1B] text-white p-4 rounded-full shadow-2xl hover:bg-[#7F1D1D] hover:scale-105 transition-all flex items-center justify-center z-40"
      >
        <span className="text-2xl mr-2">⚡</span>
        <span className="font-bold pr-2">Simulate Disruption</span>
      </button>

      {/* REPLAN MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl max-w-md w-full shadow-2xl">
            <h2 className="text-2xl font-bold text-[#1E3A8A] mb-6">
              Select Disruption
            </h2>

            <div className="space-y-3 mb-8">
              <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="disruption"
                  defaultChecked
                  className="accent-[#991B1B] w-4 h-4 mr-4"
                />
                <span className="font-semibold text-gray-700">
                  ✈️ Flight Delayed
                </span>
              </label>
              <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="disruption"
                  className="accent-[#991B1B] w-4 h-4 mr-4"
                />
                <span className="font-semibold text-gray-700">
                  🌧️ Heavy Rain
                </span>
              </label>
              <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="disruption"
                  className="accent-[#991B1B] w-4 h-4 mr-4"
                />
                <span className="font-semibold text-gray-700">
                  🚧 Road Blockage
                </span>
              </label>
            </div>

            <div className="flex gap-4">
              <Button
                variant="ghost"
                onClick={() => setIsModalOpen(false)}
                className="w-1/3"
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleReplan}
                className="w-2/3"
              >
                {isReplanning ? "Recalculating..." : "Recalculate Plan"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardScreen;
