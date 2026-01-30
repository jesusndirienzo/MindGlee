"use client"

import { Circle, Settings, ChartNoAxesColumnIncreasing, CircleUserRound } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function FooterNavbar() {
  const pathname = usePathname()
  const isJourneyPage = pathname === "/your-journey"

  return(
    <div className="fixed bottom-0 left-0 w-full sm:hidden bg-background z-50">
      <div className="relative">
        {/* Separator line positioned to intersect circle center */}
        <Separator className="absolute top-[40px] w-full" />
        
        <div className="flex justify-around items-end py-12 px-6 relative">
          {isJourneyPage ? (
            <Link href="/profile" className="flex flex-col items-center gap-1 mt-4">
              <CircleUserRound size={30} strokeWidth={1} />
              <span className="text-xs">Profile</span>
            </Link>
          ) : (
            <Link href="/your-journey" className="flex flex-col items-center gap-1 mt-4">
              <ChartNoAxesColumnIncreasing size={30} strokeWidth={1} />
              <span className="text-xs">Journey</span>
            </Link>
          )}
          
          {/* Center circle button positioned on separator */}
          <div className="flex flex-col items-center gap-1">
            <Link href="/quick-relief" className="flex items-center justify-center bg-background rounded-full -mt-[65px]">
              <Circle size={100} strokeWidth={0.08} />
            </Link>
            <span className="text-xs">Quick Relief</span>
          </div>
          
          <Link href="/settings" className="flex flex-col items-center gap-1 mt-4">
            <Settings size={30} strokeWidth={1} />
            <span className="text-xs">Settings</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

        
       