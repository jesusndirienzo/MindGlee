'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Compass, Zap } from 'lucide-react'

const features = [
  {
    icon: Compass,
    title: 'custom journeys',
    description:
      'combine techniques from different disciplines into a path that fits your goals',
  },
  {
    icon: Zap,
    title: 'quick relief',
    description:
      'instant, science-based exercises for high-stress moments—no account needed',
  },
]

export default function MoreDetails() {
  return (
    <div className='flex flex-col min-h-screen justify-center items-center text-white text-center px-6 py-10'>
      <div className='flex flex-col gap-8 max-w-[320px]'>
        <motion.div>
          <motion.p
            className='landing-welcome'
            layoutId='welcome-text'
            animate={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          />
          <h1 className='landing-welcome text-shadow-md/30'>mindglee</h1>
        </motion.div>

        <motion.div
          className='flex flex-col gap-6'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className='subtitle text-shadow-md/15'>
            Your personalized multidisciplinary journey through psychology,
            nutrition, physical and art therapy, and spirituality.
          </p>
        </motion.div>

        <motion.div
          className='flex flex-col gap-6 w-full'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className='flex items-start gap-4 text-left'
            >
              <div className='p-2 bg-white/20 rounded-xl shrink-0'>
                <feature.icon className='w-5 h-5' />
              </div>
              <div>
                <h3 className='subtitle text-shadow-md/15 mb-2'>
                  {feature.title}
                </h3>
                <p className='landing-feature-desc text-shadow-md/15'>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className='flex flex-col gap-4 w-full'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Link href='/anxiety-level?next=/quick-relief/exercises&from=quick-relief'>
            <Button className='w-full subtitle py-6 bg-transparent text-white font-semibold rounded-full border border-white/40 hover:bg-white hover:border-white/60 transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1'>
              try quick relief now
            </Button>
          </Link>
          <Link href='/login'>
            <Button className='w-full subtitle py-6 bg-transparent text-white font-semibold rounded-full border border-white/40 hover:bg-white hover:border-white/60 transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1'>
              start your journey
            </Button>
          </Link>
          <Link href='/login'>
            <Button className='w-full py-6 bg-color-main text-black subtitle border-color-main shadow-md/20 rounded-full'>
              start 14 day free trial
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
