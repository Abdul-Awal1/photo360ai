import ImageEditingToolsSection from "@/components/Dashboard/ImageEditingToolsSection";
import PhotoEditingTipsSection from "@/components/Dashboard/PhotoEditingTipsSection";
import RecentEditsSection from "@/components/Dashboard/RecentEditsSection";
import DashboardNavbar from "@/components/Navbar/DashboardNavbar";
import { Button } from "@/components/Ui/button";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full relative bg-white min-h-screen overflow-x-hidden">
      <DashboardNavbar />

      <main className="flex flex-col w-full">
        <ImageEditingToolsSection />
        <RecentEditsSection />
        <PhotoEditingTipsSection />
      </main>

      <Button className="fixed right-4 bottom-4 md:right-6 md:bottom-6 z-[999] rounded-3xl shadow-[0px_2px_5px_#5d3dff26,0px_8px_8px_#5d3dff21,0px_19px_11px_#5d3dff14,0px_33px_13px_#5d3dff05,0px_52px_14px_transparent] bg-[linear-gradient(135deg,rgba(247,125,255,1)_0%,rgba(70,51,255,1)_100%)] hover:bg-[linear-gradient(135deg,rgba(247,125,255,1)_0%,rgba(70,51,255,1)_100%)] gap-1 pl-3 pr-4 py-2 h-auto active:scale-95 transition-transform">
        <Image
          className="w-6 h-6"
          alt="File upload"
          src="/file-upload.svg"
          width={24}
          height={24}
        />
        <span className="font-title-base font-[number:var(--title-base-font-weight)] text-white text-[length:var(--title-base-font-size)] tracking-[var(--title-base-letter-spacing)] leading-[var(--title-base-line-height)] whitespace-nowrap [font-style:var(--title-base-font-style)]">
          Upload Image
        </span>
      </Button>
    </div>
  );
}
