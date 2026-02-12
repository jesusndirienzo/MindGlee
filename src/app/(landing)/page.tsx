'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'motion/react'
import AnimatedGradientBackground from '@/components/AnimatedGradientBackground'

export default function Home() {
  return (
    <AnimatedGradientBackground>
      <motion.div
        className='flex flex-col h-[90vh] w-full items-center justify-center gap-12 text-white text-center font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <motion.div className='space-y-2' layoutId='title-container'>
          <motion.p className='landing-welcome' layoutId='welcome-text'>
            welcome to
          </motion.p>
          <motion.h1 className='logo-lg' layoutId='title'>
            mindglee
          </motion.h1>
        </motion.div>

        <div className='flex flex-col max-w-[280px] sm:max-w-md'>
          <p className='landing-tagline'>
            your destination for evidence-based social anxiety relief
          </p>
        </div>

        <div className='flex flex-col gap-6 mt-8'>
          <Link href='/quick-relief'>
            <Button className='w-full bg-color-main text-black subtitle'>
              try quick relief now
            </Button>
          </Link>
          <Link href='/more-details'>
            <Button className='w-full bg-color-main text-black subtitle'>
              find out more
            </Button>
          </Link>
          <Link href='/login'>
            <Button variant='whiteLink'>
              I already have an account. Log me in
            </Button>
          </Link>
        </div>
      </motion.div>
    </AnimatedGradientBackground>
  )
}
