'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'motion/react'

export default function Home() {
  return (
    <motion.div
      className='flex flex-col h-[90vh] w-full items-center justify-center gap-12 text-white text-center font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <motion.div className='space-y-2' layoutId='title-container'>
        <motion.h1 className='logo-lg' layoutId='title'>
          mindglee
        </motion.h1>
      </motion.div>

      <div className='flex flex-col items-center max-w-[320px] w-full gap-6 mt-8'>
        <p className='landing-tagline'>
          social anxiety relief at your fingertips
        </p>
        <Link href='/quick-relief'>
          <Button className='bg-color-main text-black subtitle'>
            try quick relief now
          </Button>
        </Link>
        <Link href='/more-details'>
          <Button className='bg-color-main text-black subtitle'>
            find out more
          </Button>
        </Link>
        <Link href='/login'>
          <Button className='bg-color-main text-black subtitle'>
            Log me in
          </Button>
        </Link>
      </div>
    </motion.div>
  )
}
