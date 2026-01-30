'use client';
import Link from "next/link"
import { Menu } from 'lucide-react';
import { useState } from "react";
import { usePathname } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { signOut } from '@/app/login/actions'

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"

export function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname()
  return (
    <nav className="border-b">
      <div className="container mx-auto px-4 py-3 flex justify-end items-center">
        {/* Desktop Sheet - hidden on mobile */}
        <div className="hidden sm:block">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button>
                <Menu />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[400px] pt-34 flex flex-col">
              <div className="flex-1">
                <SheetTitle className="text-2xl font-bold mb-8 text-center">Settings</SheetTitle>
                <div className="flex flex-col gap-8 items-center">
                  <Link href="/dimensions" onClick={() => setOpen(false)} className={pathname === "/dimensions" ? "text-lg font-bold" : "text-lg"}>Your Dimensions</Link>
                  <Link href="/account" onClick={() => setOpen(false)} className={pathname === "/account" ? "text-lg font-bold" : "text-lg"}>Account</Link>
                  <Link href="/notifications" onClick={() => setOpen(false)} className={pathname === "/notifications" ? "text-lg font-bold" : "text-lg"}>Notifications</Link>
                </div>
              </div>
              <div className="mt-auto pb-6 flex justify-center">
                <form>
                  <Button formAction={signOut} variant="outline" className="w-48 rounded-full">Log out</Button>
                </form>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Mobile direct menu - no animation */}
        <div className="sm:hidden">
          <button onClick={() => setOpen(!open)}>
            <Menu />
          </button>
          {open && (
            <div className="fixed top-[57px] left-0 right-0 bg-background border-b shadow-lg z-50 m-0">
              <div className="p-6 pt-12">
                <h1 className="text-2xl font-bold mb-8 text-center">Settings</h1>
                <div className="flex flex-col gap-6 items-center">
                <Link href="/account" onClick={() => setOpen(false)} className={pathname === "/account" ? "text-lg font-bold" : "text-lg"}>Account</Link>
                <Link href="/dimensions" onClick={() => setOpen(false)} className={pathname === "/dimensions" ? "text-lg font-bold" : "text-lg"}>Your Dimensions</Link>
                <Link href="/notifications" onClick={() => setOpen(false)} className={pathname === "/notifications" ? "text-lg font-bold" : "text-lg"}>Notifications</Link>
                </div>
                <div className="mt-12 flex justify-center">
                  <form className="w-3/4">
                    <Button formAction={signOut} variant="outline" className="w-full rounded-full">Sign out</Button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}