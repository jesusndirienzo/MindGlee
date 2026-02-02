"use client";

import {
  Circle,
  Settings,
  ChartNoAxesColumnIncreasing,
  CircleUserRound,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FooterNavbar() {
  const pathname = usePathname();
  const isJourneyPage = pathname === "/your-journey";

  return (
    <div className="fixed bottom-0 left-0 w-full sm:hidden bg-background z-50">
      <div className="relative">
        {/* Separator line positioned to intersect circle center */}
        <Separator className="absolute top-[40px] w-full" />

        <div className="flex justify-around items-end py-12 px-6 relative">
          {isJourneyPage ? (
            <Link
              href="/profile"
              className="flex flex-col items-center gap-1 mt-4"
            >
              <CircleUserRound size={30} strokeWidth={1} />
              <span className="text-xs">profile</span>
            </Link>
          ) : (
            <Link
              href="/your-journey"
              className="flex flex-col items-center gap-1 mt-4"
            >
              <ChartNoAxesColumnIncreasing size={30} strokeWidth={1} />
              <span className="text-xs">journey</span>
            </Link>
          )}

          {/* Center circle button positioned on separator */}
          <div className="flex flex-col items-center gap-1">
            <Link
              href="/quick-relief"
              className="absolute left-1/2 -translate-x-1/2 top-0 w-[80px] h-[80px] rounded-full border border-foreground bg-background flex items-center justify-center"
            ></Link>
            <span className="text-xs mt-[50px]">quick relief</span>
          </div>

          <Link
            href="/settings"
            className="flex flex-col items-center gap-1 mt-4"
          >
            <Settings size={30} strokeWidth={1} />
            <span className="text-xs">settings</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
