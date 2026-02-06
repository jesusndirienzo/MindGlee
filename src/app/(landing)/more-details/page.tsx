'use client'

import { Button } from '@/components/ui-shadcn/button'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Compass, BarChart3, Zap } from 'lucide-react'

const features = [
  {
    icon: Compass,
    title: 'Custom Journeys',
    description: 'Long-term growth tailored to your specific goals.',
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
          className='text-xl'
          layoutId='welcome-text'
          animate={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        />
        <motion.h1 className='text-5xl tracking-tighter' layoutId='title'>
          mindglee
        </motion.h1>
      </motion.div>

      <motion.div
        className='flex flex-col gap-6 mt-10 max-w-[320px]'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h2 className='text-2xl font-bold tracking-tight'>
          Your Science-Backed Path to Social Ease
        </h2>
        <p className='text-base font-semibold opacity-90 leading-relaxed'>
          Mindglee creates a personalized roadmap for social anxiety using only
          the methods you trust—from clinical psychology to nutrition and art
          therapy.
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
              <h3 className='text-lg font-bold'>{feature.title}</h3>
              <p className='text-sm font-normal opacity-90'>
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
        <Link href='/quick-relief'>
          <Button variant='fill' className='w-full'>
            Try Quick Relief Now
          </Button>
        </Link>
        <Link href='/login'>
          <Button variant='fill' className='w-full'>
            Start Your Journey
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
