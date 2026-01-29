'use client';
import Link from "next/link"
import { Menu } from 'lucide-react';
import { useState } from "react";
import { usePathname } from 'next/navigation'

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname()
  return (
    <nav className="border-b">
      <div className="container mx-auto px-4 py-3 flex justify-end items-center">
        {/* Mobile menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button>
              <Menu />
            </button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex flex-col gap-4 mt-8">
              <Link href="/" onClick={() => setOpen(false)} className={pathname === "/" ? "text-lg font-bold" : "text-lg"}>Home</Link>
              <Link href="/profile" onClick={() => setOpen(false)} className={pathname === "/profile" ? "text-lg font-bold" : "text-lg"}>Profile</Link>
              <Link href="/journey" onClick={() => setOpen(false)} className={pathname === "/journey" ? "text-lg font-bold" : "text-lg"}>Journey</Link>
              <Link href="/settings" onClick={() => setOpen(false)} className={pathname === "/settings" ? "text-lg font-bold" : "text-lg"}>Settings</Link>
            </div>
          </SheetContent>
        </Sheet>

        {/* Desktop menu */}
        {/* <div className=" gap-6">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/profile" className="hover:underline">Profile</Link>
          <Link href="/journey" className="hover:underline">Journey</Link>
          <Link href="/settings" className="hover:underline">Settings</Link>
        </div> */}
      </div>
    </nav>
  )
}