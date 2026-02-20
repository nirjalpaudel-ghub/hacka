import React from "react";
import Button from "./Button";

const TripInputScreen = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-24 px-8 pb-12">
      <div className="max-w-6xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <p className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wide">
            Step 1 of 2
          </p>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="w-1/2 h-full bg-[#991B1B]"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT PANEL: Form (40%) */}
          <div className="lg:col-span-5 flex flex-col gap-8 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div>
              <label className="block text-sm font-bold text-[#1E3A8A] mb-4">
                Budget Slider
              </label>
              <div className="flex items-center gap-4 text-sm font-semibold text-gray-600">
                <span>Rs 20k</span>
                <input type="range" className="flex-grow accent-[#991B1B]" />
                <span>Rs 200k</span>
              </div>
              <p className="text-center font-bold text-[#991B1B] mt-2">
                Selected: Rs 60,000
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-[#1E3A8A] mb-2">
                  Arrival
                </label>
                <input
                  type="date"
                  className="w-full p-3 border border-gray-200 rounded-md text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1E3A8A] mb-2">
                  Departure
                </label>
                <input
                  type="date"
                  className="w-full p-3 border border-gray-200 rounded-md text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#1E3A8A] mb-2">
                Travel Style
              </label>
              <div className="flex bg-gray-100 p-1 rounded-md">
                <button className="flex-1 py-2 text-sm font-bold bg-white text-[#1E3A8A] shadow rounded">
                  Adventure
                </button>
                <button className="flex-1 py-2 text-sm font-medium text-gray-500">
                  Culture
                </button>
                <button className="flex-1 py-2 text-sm font-medium text-gray-500">
                  Relaxed
                </button>
              </div>
            </div>

            <Button
              variant="primary"
              className="w-full mt-4 py-4"
              onClick={() => onNavigate("dashboard")}
            >
              Generate Plan →
            </Button>
          </div>

          {/* RIGHT PANEL: Live Preview (60%) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-[#1E3A8A] h-48 rounded-2xl p-4 flex items-center justify-center relative overflow-hidden">
              <div className="text-white text-center opacity-80">
                <span className="text-4xl">🗺️</span>
                <p className="mt-2 text-sm">[ Mini Map Highlighted Regions ]</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                Estimated Route Preview
              </h3>
              <div className="flex items-center justify-between text-[#1E3A8A] font-semibold text-sm">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-2xl">🙏</span> Kathmandu
                </div>
                <div className="flex-grow border-t-2 border-dashed border-gray-300 mx-4"></div>
                <div className="flex flex-col items-center gap-2">
                  <span className="text-2xl">🥟</span> Pokhara
                </div>
                <div className="flex-grow border-t-2 border-dashed border-gray-300 mx-4"></div>
                <div className="flex flex-col items-center gap-2">
                  <span className="text-2xl">🏔️</span> Short Trek
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-8">
              <div className="w-24 h-24 rounded-full border-8 border-gray-100 relative">
                {/* Mock Pie Chart Segments */}
                <div
                  className="absolute inset-0 border-8 border-[#991B1B] rounded-full"
                  style={{
                    clipPath: "polygon(50% 50%, 100% 0, 100% 100%, 50% 100%)",
                  }}
                ></div>
                <div
                  className="absolute inset-0 border-8 border-[#F59E0B] rounded-full"
                  style={{ clipPath: "polygon(50% 50%, 0 100%, 0 0, 50% 0)" }}
                ></div>
              </div>
              <div className="flex flex-col gap-2 text-sm font-medium text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#991B1B]"></span>{" "}
                  Transport
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#F59E0B]"></span>{" "}
                  Stay & Food
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#1E3A8A]"></span>{" "}
                  Activities
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripInputScreen;
