import Link from "next/link"
import { signOut } from '@/app/login/actions'
import { Button } from "@/components/ui/button"

export default function Settings() {
  return (
    <div className="flex flex-col items-center gap-8 py-12">
      <h1 className="text-2xl font-bold text-center">Settings</h1>
      
      <div className="flex flex-col gap-6 items-center w-full">
        <Link href="/dimensions" className="text-lg">
          Your Dimensions
        </Link>
        <Link href="/account" className="text-lg">
          Account
        </Link>
        <Link href="/notifications" className="text-lg">
          Notifications
        </Link>
      </div>
      
      <div className="mt-8 w-3/4 max-w-sm">
        <form>
          <Button formAction={signOut} variant="outline" className="w-full rounded-full">
            Sign out
          </Button>
        </form>
      </div>
    </div>
  )
}