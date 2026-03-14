import { HistoryIcon, ImageIcon } from "lucide-react";
import { Button } from "../Ui/button";
import { Card, CardContent } from "../Ui/card";
import Image from "next/image";

const recentImages = [
  { id: 1, src: "enhancement-area-11.svg" },
  { id: 2, src: "/photo-1.png" },
  { id: 3, src: "/photo-2.png" },
  { id: 4, src: "/photo-3.png" },
];

const RecentEditsSection = () => {
  return (
    <section className="px-4 md:px-16 py-6 flex flex-col items-center gap-4 w-full">
      <header className="flex items-center justify-between w-full">
        <div className="inline-flex items-center gap-2">
          <HistoryIcon className="w-5 h-5 text-zinc-800" />
          <h2 className="[font-family:'Urbanist',Helvetica] font-semibold text-zinc-800 text-sm md:text-base tracking-[0] leading-[21px] whitespace-nowrap">
            Recent Editing
          </h2>
        </div>

        <Button
          variant="ghost"
          className="gap-2 pl-3 pr-4 py-2.5 rounded-full hover:bg-transparent"
        >
          <ImageIcon className="w-5 h-5" />
          <span className="[font-family:'Urbanist',Helvetica] font-semibold text-zinc-800 text-sm md:text-base tracking-[0] leading-[21px] whitespace-nowrap">
            My Library
          </span>
        </Button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {recentImages.map((image) => (
          <Card
            key={image.id}
            className="rounded-2xl border border-solid border-[#0000000d] overflow-hidden cursor-pointer hover:opacity-90 transition-opacity w-full"
          >
            <div className="w-full h-[300px] flex items-center justify-center bg-white">
              <Image
                src={image.src}
                alt={`Recent Image ${image.id}`}
                width={316}
                height={300}
                className="w-full h-full object-contain p-2"
              />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default RecentEditsSection;
