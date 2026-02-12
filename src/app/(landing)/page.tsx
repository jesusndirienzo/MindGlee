'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'motion/react'

export default function Home() {
  return (
    <div className='flex flex-col h-[90vh] w-full items-center justify-center gap-12 text-white text-center font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]'>
      <motion.div className='space-y-2' layoutId='title-container'>
        <motion.p className='landing-welcome' layoutId='welcome-text'>
          Welcome to
        </motion.p>
        <motion.h1 className='logo-lg' layoutId='title'>
          mindglee
        </motion.h1>
      </motion.div>

      <motion.div
        className='flex flex-col max-w-[280px] sm:max-w-md'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p className='landing-tagline'>
          your destination for evidence-based social anxiety relief
        </p>
      </motion.div>

      <motion.div
        className='flex flex-col gap-6 mt-8'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Link href='/anxiety-level?next=/quick-relief/exercises&from=quick-relief'>
          <Button className='w-full bg-color-main text-black subtitle'>
            Try Quick Relief Now
          </Button>
        </Link>
        <Link href='/more-details'>
          <Button className='w-full bg-color-main text-black subtitle'>
            Find Out More
          </Button>
        </Link>
        <Link href='/login'>
          <Button variant='whiteLink'>
            I already have an account. Log me in
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
