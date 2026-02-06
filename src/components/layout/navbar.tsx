'use client'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui-shadcn/button'
import { signOut } from '@/app/(user-pages)/login/actions'

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui-shadcn/sheet'

export function NavBar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  return (
    <nav className='border-b hidden sm:block'>
      <div className='container mx-auto px-4 py-3 flex justify-end items-center'>
        {/* Desktop Sheet menu - hidden on mobile */}
        <div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button>
                <Menu />
              </button>
            </SheetTrigger>
            <SheetContent side='right' className='w-100 pt-34 flex flex-col'>
              <div className='flex-1'>
                <SheetTitle className='text-2xl font-bold mb-8 text-center'>
                  Settings
                </SheetTitle>
                <div className='flex flex-col gap-8 items-center'>
                  <Link
                    href='/dimensions'
                    onClick={() => setOpen(false)}
                    className={
                      pathname === '/dimensions'
                        ? 'text-lg font-bold'
                        : 'text-lg'
                    }
                  >
                    Your Dimensions
                  </Link>
                  <Link
                    href='/account'
                    onClick={() => setOpen(false)}
                    className={
                      pathname === '/account' ? 'text-lg font-bold' : 'text-lg'
                    }
                  >
                    Account
                  </Link>
                  <Link
                    href='/notifications'
                    onClick={() => setOpen(false)}
                    className={
                      pathname === '/notifications'
                        ? 'text-lg font-bold'
                        : 'text-lg'
                    }
                  >
                    Notifications
                  </Link>
                </div>
              </div>
              <div className='mt-auto pb-6 flex justify-center'>
                <form>
                  <Button
                    formAction={signOut}
                    variant='outline'
                    className='w-48 rounded-full'
                  >
                    Log out
                  </Button>
                </form>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
