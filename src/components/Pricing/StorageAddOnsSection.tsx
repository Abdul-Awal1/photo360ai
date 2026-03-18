import { CloudIcon } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../Ui/button";
import { Card, CardContent } from "../Ui/card";

const storageOptions = [
  { value: 0, label: "100 MB" },
  { value: 25, label: "1 GB" },
  { value: 50, label: "5 GB" },
  { value: 75, label: "10 GB" },
  { value: 100, label: "20 GB" },
];

const StorageAddOnsSection: React.FC = () => {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">(
    "monthly",
  );
  const [sliderValue, setSliderValue] = useState(50);

  const getSelectedStorageLabel = () => {
    const option = storageOptions.find((o) => o.value === sliderValue);
    return option?.label || "5 GB";
  };

  return (
    <section className="flex flex-col items-center p-8 md:p-16 w-full bg-white">
      <div className="flex flex-col max-w-[1200px] items-center gap-10 w-full">
        <div className="flex flex-col items-center justify-center gap-6 w-full">
          <h2 className="[font-family:'Urbanist',Helvetica] font-black text-zinc-900 text-5xl text-center tracking-tight">
            Storage Add-Ons
          </h2>

          <div className="flex items-center p-1 bg-[#F3F4F6] rounded-[15px] w-fit">
            {/* Monthly Button */}
            <button
              className={`px-8 py-2.5 rounded-[14px] text-[16px] font-bold transition-all duration-200 ${
                billingPeriod === "monthly"
                  ? "bg-white text-[#4633ff] shadow-sm"
                  : "text-zinc-900 hover:text-zinc-600"
              }`}
              onClick={() => setBillingPeriod("monthly")}
            >
              Monthly
            </button>

            {/* Yearly Button with 20% Badge */}
            <button
              className={`flex items-center gap-2 px-6 py-2.5 rounded-[14px] text-[16px] font-bold transition-all duration-200 ${
                billingPeriod === "yearly"
                  ? "bg-white text-[#4633ff] shadow-sm"
                  : "text-zinc-900 hover:text-zinc-600"
              }`}
              onClick={() => setBillingPeriod("yearly")}
            >
              Yearly
              <span className="bg-[#4633ff] text-white text-[13px] font-bold px-3 py-1 rounded-full leading-none flex items-center justify-center">
                20%
              </span>
            </button>
          </div>
        </div>

        <Card className="w-full bg-[#FAFAFA] rounded-[32px] border border-gray-100/50 shadow-sm">
          <CardContent className="flex flex-col gap-14 pt-20 pb-12 px-8 md:px-16">
            <div className="w-full flex flex-col relative pb-8">
              <div className="relative w-full h-16 flex items-center justify-center">
                <div
                  className="absolute w-full h-full bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(168,85,247,0.2)_20%,#A855F7_100%)] rounded-r-full"
                  style={{
                    clipPath: "polygon(0 42%, 100% 10%, 100% 90%, 0 58%)",
                    borderRadius: "0 100px 100px 0",
                  }}
                />

                {/* <div
                  className="absolute w-full h-full bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,#A855F7_100%)] opacity-30 blur-xl"
                  style={{
                    clipPath: "polygon(0 45%, 100% 15%, 100% 85%, 0 55%)",
                  }}
                /> */}

                <input
                  type="range"
                  min="0"
                  max="100"
                  step="25"
                  value={sliderValue}
                  onChange={(e) => setSliderValue(Number(e.target.value))}
                  className="absolute w-full h-full opacity-0 cursor-pointer z-20"
                />

                <div
                  className="absolute h-9 w-9 bg-[linear-gradient(135deg,#c084fc_0%,#7c3aed_100%)] rounded-full border-[4px] border-white shadow-[0_0_0_1px_rgba(139,92,246,0.1),0_8px_20px_rgba(139,92,246,0.4)] z-30 pointer-events-none transition-all duration-150 ease-out"
                  style={{ left: `calc(${sliderValue}% - 18px)` }}
                />
              </div>

              <div className="relative w-full mt-4 h-8">
                {storageOptions.map((marker) => (
                  <div
                    key={marker.value}
                    className="absolute top-0 flex flex-col items-center transform -translate-x-1/2 transition-all duration-300"
                    style={{ left: `${marker.value}%` }}
                  >
                    <div
                      className={`w-[1.5px] mb-4 transition-all duration-300 ${
                        marker.value === sliderValue
                          ? "h-4 bg-[#2563EB]"
                          : "h-3 bg-gray-300"
                      }`}
                    />

                    <span
                      className={`text-sm [font-family:'Urbanist',Helvetica] whitespace-nowrap transition-all duration-300 ${
                        marker.value === sliderValue
                          ? "font-black text-[#2563EB]"
                          : "font-semibold text-gray-400"
                      }`}
                    >
                      {marker.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-0 mt-2">
              <div className="flex items-center gap-4 self-start md:self-auto pl-2">
                <div className="flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-sm">
                  <CloudIcon className="w-6 h-6 text-zinc-700 fill-current" />
                </div>
                <div className="flex flex-col">
                  <h3 className="[font-family:'Urbanist',Helvetica] font-black text-[#011c28] text-lg leading-tight">
                    {getSelectedStorageLabel()}
                  </h3>
                  <p className="[font-family:'Urbanist',Helvetica] font-medium text-zinc-500 text-sm">
                    Selected Storage
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-8 self-end md:self-auto pr-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-start">
                    <span className="[font-family:'Urbanist',Helvetica] font-bold text-zinc-900 text-2xl leading-none mt-1">
                      $
                    </span>
                    <span className="[font-family:'Urbanist',Helvetica] font-black text-zinc-900 text-6xl leading-none tracking-tighter">
                      9
                    </span>
                  </div>
                  <div className="flex flex-col justify-center h-full pt-2">
                    <span className="text-zinc-500 text-sm font-medium leading-tight whitespace-nowrap">
                      per user /
                    </span>
                    <span className="text-zinc-500 text-sm font-medium leading-tight whitespace-nowrap">
                      month
                    </span>
                  </div>
                </div>

                <Button className="h-[52px] px-8 rounded-xl bg-black hover:bg-zinc-800 text-white font-bold text-sm shadow-md transition-all">
                  Upgrade Storage
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default StorageAddOnsSection;
