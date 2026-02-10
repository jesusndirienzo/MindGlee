'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Compass, BarChart3, Zap } from 'lucide-react'

const features = [
  {
    icon: Compass,
    title: 'Custom Journeys',
    description:
      'Combine techniques from different disciplines into a path that fits your goals.',
  },
  {
    icon: BarChart3,
    title: 'Smart Tracking',
    description:
      'Real-time progress monitoring using standard clinical practices.',
  },
  {
    icon: Zap,
    title: 'Quick Relief',
    description:
      'Instant, science-based exercises for high-stress moments—no account needed.',
  },
]

export default function MoreDetails() {
  return (
    <div className='flex flex-col min-h-screen items-center text-white text-center font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] px-6 py-12'>
      <motion.div className='space-y-2' layoutId='title-container'>
        <motion.p
          className='landing-welcome'
          layoutId='welcome-text'
          animate={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        />
        <motion.h1 className='logo-md' layoutId='title'>
          mindglee
        </motion.h1>
      </motion.div>

      <motion.div
        className='flex flex-col gap-6 mt-10 max-w-[320px]'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h2 className='landing-heading'>A Holistic Path to Calm</h2>
        <p className='landing-body opacity-90'>
          Mindglee blends multiple disciplines—clinical psychology, nutrition,
          movement, and art therapy—into one personalized journey. You choose
          the approaches that resonate with you.
        </p>
      </motion.div>

      <motion.div
        className='flex flex-col gap-6 mt-10 w-full max-w-[320px]'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {features.map((feature) => (
          <div key={feature.title} className='flex items-start gap-4 text-left'>
            <div className='p-2 bg-white/20 rounded-xl shrink-0'>
              <feature.icon className='w-5 h-5' />
            </div>
            <div>
              <h3 className='landing-feature-title'>{feature.title}</h3>
              <p className='landing-feature-desc opacity-90'>
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div
        className='flex flex-col gap-4 mt-10 w-full max-w-[320px]'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Link href='/quick-relief/exercises'>
          <Button className='w-full bg-color-main text-black subtitle'>
            Try Quick Relief Now
          </Button>
        </Link>
        <Link href='/login'>
          <Button className='w-full bg-color-main text-black subtitle'>
            Start Your Journey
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
