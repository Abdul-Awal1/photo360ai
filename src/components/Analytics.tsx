"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function Analytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = pathname + (searchParams.toString() ? `?${searchParams}` : "");

    if (typeof window.gtag !== "undefined") {
      window.gtag("config", "G-K7112H5WM0", {
        page_path: url,
      });
      // console.log("GA pageview:", url); // 👀 Debug log
    }
  }, [pathname, searchParams]);

  return null;
}
