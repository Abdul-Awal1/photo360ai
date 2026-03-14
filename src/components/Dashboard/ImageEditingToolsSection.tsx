import { ChevronRightIcon, UploadIcon } from "lucide-react";
import { Card, CardContent } from "../Ui/card"; // Adjust path if needed
import { Button } from "../Ui/button"; // Adjust path if needed

const featureCards = [
  {
    title: "Background Removal",
    subtitle: "Transparent background",
    beforeImage: "/enhancement-area-3.png",
    afterImage: "/enhancement-area-3.png",
    type: "bg-removal",
  },
  {
    title: "Image Enhancement",
    subtitle: "Enhance in one click",
    beforeImage: "/enhancement-area-9.png",
    afterImage: "/enhancement-area-9.png",
    type: "enhancement",
  },
  {
    title: "Upscaling",
    subtitle: "High-quality upscaling",
    beforeImage: "/enhancement-area-6.png",
    afterImage: "/enhancement-area-6.png",
    type: "upscaling",
  },
];

const ImageEditingToolsSection = () => {
  return (
    <section className="px-4 py-6 flex flex-col items-center w-full bg-white">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
        <Card className="flex flex-col h-full bg-[#ffffffcc] rounded-[40px] border border-solid border-[#0000000d] shadow-sm overflow-hidden">
          <CardContent className="flex-1 p-2 h-full">
            <div className="flex flex-col items-center justify-center gap-4 h-full min-h-[300px] bg-slate-50 rounded-[32px] border border-dashed border-[#668eff52] p-6 hover:bg-slate-100 transition-colors cursor-pointer group">
              <div className="inline-flex items-center justify-center p-5 bg-white rounded-full shadow-sm group-hover:scale-110 transition-transform">
                <UploadIcon className="w-10 h-10 text-zinc-600" />
              </div>

              <div className="flex flex-col items-center gap-2 text-center">
                <h2 className="bg-[linear-gradient(135deg,rgba(247,125,255,1)_0%,rgba(70,51,255,1)_100%)] bg-clip-text text-transparent font-black text-2xl font-['Urbanist']">
                  Upload Image
                </h2>

                <p className="font-['Urbanist'] font-bold text-zinc-600 text-base">
                  or drop a file,
                </p>

                <p className="font-['Poppins'] text-sm text-zinc-500">
                  paste image or{" "}
                  <span className="underline hover:text-blue-600">URL</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {featureCards.map((card, index) => (
          <Card
            key={index}
            className="flex flex-col h-full bg-[#ffffff4c] rounded-[40px] border-0 shadow-sm"
          >
            <CardContent className="flex flex-col h-full w-full p-0 bg-white rounded-[32px] overflow-hidden relative shadow-sm border border-zinc-100">
              <div className="relative w-full h-64 overflow-hidden group">
                {card.type === "enhancement" && (
                  <>
                    <img
                      src={card.beforeImage}
                      alt="Blurry Source"
                      className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105"
                    />
                    <div
                      className="absolute inset-0 w-full h-full overflow-hidden"
                      style={{
                        clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)",
                      }}
                    >
                      <img
                        src={card.afterImage}
                        alt="Sharp Result"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                  </>
                )}

                {card.type === "bg-removal" && (
                  <>
                    {/* Checkerboard pattern for transparency */}
                    <div className="absolute inset-0 w-1/2 bg-[image:linear-gradient(45deg,#e5e7eb_25%,transparent_25%),linear-gradient(-45deg,#e5e7eb_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e5e7eb_75%),linear-gradient(-45deg,transparent_75%,#e5e7eb_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0]" />

                    {/* Colored background for 'Before' side */}
                    <div
                      className="absolute inset-0 bg-[linear-gradient(160deg,_#2CCCD6_0%,_#009DA5_100%)]"
                      style={{
                        clipPath: "polygon(50% 0, 100% 0, 100% 100%, 50% 100%)",
                      }}
                    />

                    {/* Foreground Object (No BG) */}
                    <img
                      src={card.afterImage}
                      alt="Result"
                      className="absolute inset-0 w-full h-full object-cover z-10"
                      style={{
                        clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)",
                      }}
                    />

                    {/* Original Object (With BG) */}
                    <img
                      src={card.beforeImage}
                      alt="Original"
                      className="absolute inset-0 w-full h-full object-cover z-20"
                      style={{
                        clipPath: "polygon(50% 0, 100% 0, 100% 100%, 50% 100%)",
                      }}
                    />
                  </>
                )}

                {card.type === "upscaling" && (
                  <>
                    <img
                      src={card.beforeImage}
                      alt="Low Res Source"
                      className="absolute inset-0 w-full h-full object-cover scale-105"
                      style={{ filter: "url(#pixelate-filter)" }}
                    />
                    <div
                      className="absolute inset-0 w-full h-full overflow-hidden"
                      style={{
                        clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)",
                      }}
                    >
                      <img
                        src={card.afterImage}
                        alt="High Res Result"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                  </>
                )}

                <div className="absolute inset-y-0 left-1/2 w-0.5 -ml-[1px] border-l-2 border-dashed border-white/80 z-30 pointer-events-none drop-shadow-md"></div>

                <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/50 rounded text-[10px] text-white font-medium z-40 backdrop-blur-sm">
                  After
                </div>
                <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/50 rounded text-[10px] text-white font-medium z-40 backdrop-blur-sm">
                  Before
                </div>
              </div>

              <div className="flex items-center justify-between p-5 w-full bg-white flex-1">
                <div className="flex flex-col gap-1">
                  <h3 className="font-['Urbanist'] font-black text-zinc-900 text-lg md:text-xl tracking-tight leading-tight">
                    {card.title}
                  </h3>
                  <p className="font-['Poppins'] text-zinc-500 text-xs md:text-sm leading-tight">
                    {card.subtitle}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-10 h-10 bg-zinc-100 rounded-full hover:bg-zinc-200 shrink-0"
                >
                  <ChevronRightIcon className="w-5 h-5 text-zinc-900" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <svg className="hidden">
        <defs>
          <filter id="pixelate-filter" x="0" y="0">
            <feFlood x="2" y="2" height="1" width="1" />
            <feComposite width="4" height="4" />
            <feTile result="a" />
            <feComposite in="SourceGraphic" in2="a" operator="in" />
            <feMorphology operator="dilate" radius="2" />
          </filter>
        </defs>
      </svg>
    </section>
  );
};

export default ImageEditingToolsSection;
