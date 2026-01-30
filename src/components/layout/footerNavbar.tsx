import { Circle, Settings, ChartNoAxesColumnIncreasing } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function FooterNavbar() {
  return(
    <div className="fixed bottom-0 left-0 w-full sm:hidden bg-background border-t z-50">
      <div className="flex justify-around items-center py-7 px-6 relative">
        <Link href="/journey" className="flex flex-col items-center gap-1">
          <ChartNoAxesColumnIncreasing size={40} strokeWidth={1} />
        </Link>
        <Link href="/quick-relief" className="absolute left-1/2 -translate-x-1/2 -top-10 flex items-center justify-center bg-background rounded-full p-3 border">
          <Circle size={50} strokeWidth={0.5} />
        </Link>
        <Link href="/settings" className="flex flex-col items-center gap-1">
          <Settings size={40} strokeWidth={1} />
        </Link>
      </div>
    </div>
  )
}

        
       