import { Circle, Settings, ChartNoAxesColumnIncreasing } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function FooterNavbar() {

return(
    <div className="pt-10 d-flex justify-around items-center">
                <Separator />
        <Link href="/journey">
        <ChartNoAxesColumnIncreasing />

        </Link>
                <Link href="/quick-relief">
                  <Circle />  
                </Link>
        <Link href="/settings">
        
        <Settings />
        </Link>

        
       
    </div>
)
}