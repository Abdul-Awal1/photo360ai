import { Badge } from "../Ui/badge";
import { Card, CardContent } from "../Ui/card";
import Image from "next/image";

const StepTwo = () => {
  return (
    <div className="sticky-card-container sticky top-[15vh] z-20 w-full mb-[10vh]">
      <div className="card-inner origin-top transition-all w-full will-change-transform">
        <Card className="min-h-[520px] flex flex-col md:flex-row items-center gap-1 p-2 w-full bg-[#000000cc] rounded-[40px] border border-solid border-[#00000008] shadow-[0px_14px_31px_#0000000d,0px_56px_56px_#0000000a,0px_126px_76px_#00000008,0px_224px_90px_#00000003,0px_350px_98px_transparent]">
          <div className="flex flex-col md:flex-row items-center gap-1 w-full">
            <CardContent className="flex flex-col items-start justify-between p-6 md:p-16 relative flex-1 self-stretch grow">
              <div className="flex flex-col items-start gap-2 self-stretch w-full">
                <Badge className="inline-flex h-8 items-center justify-center gap-1 px-3 py-2 bg-[#5732fbcc] rounded-full border border-[#0000000f] cursor-pointer hover:bg-[#5732fbcc] hover:text-white">
                  <span className="font-['Poppins',Helvetica] text-white text-sm">
                    Step
                  </span>
                  <span className="font-['Urbanist',Helvetica] font-black text-white text-base">
                    2
                  </span>
                </Badge>
                <div className="flex flex-col items-start gap-2 p-2 w-full mt-4">
                  <h3 className="font-['Urbanist',Helvetica] font-black text-white text-3xl md:text-[40px]">
                    Choose Your AI Tool
                  </h3>
                  <div className="font-['Urbanist',Helvetica] font-medium text-[#ffffff99] text-lg leading-[27px] mt-2">
                    <p>Select the feature you need:</p>
                    <ul className="flex flex-col gap-3 mt-4">
                      <li className="flex items-start gap-3">
                        <span className="mt-[10px] w-1.5 h-1.5 rounded-full bg-[#ffffff99] shrink-0" />{" "}
                        Enhance to restore clarity
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-[10px] w-1.5 h-1.5 rounded-full bg-[#ffffff99] shrink-0" />{" "}
                        Remove Background instantly
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-[10px] w-1.5 h-1.5 rounded-full bg-[#ffffff99] shrink-0" />{" "}
                        Upscale to boost resolution up to 4×
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="hidden md:flex items-center justify-center bg-[linear-gradient(180deg,rgba(255,255,255,0.4)_0%,rgba(255,255,255,0.04)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] text-transparent text-8xl font-black mt-10">
                02
              </div>
            </CardContent>
            <div className="relative w-full md:w-auto md:flex-1 grow h-[300px] md:h-[480px] rounded-[32px] overflow-hidden bg-zinc-800 m-2">
              <Image
                src="/image-24.png"
                alt="Choose Your AI Tool"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
export default StepTwo;
