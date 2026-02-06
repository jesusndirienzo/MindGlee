import { Button } from '@/components/ui-shadcn/button'
import AnimatedGradientBackground from '@/components/AnimatedGradientBackground'
import Link from 'next/link'

export default async function Home() {
  return (
    <AnimatedGradientBackground className='min-h-screen'>
      <div className='flex flex-col h-[90vh] items-center justify-around text-white text-center font-semibold'>
        <div>
          <p className='text-center'>Welcome to</p>
          <h1 className='text-5xl tracking-tighter'>mindglee</h1>
        </div>
        <div className='flex flex-col gap-7 max-w-[280px] sm:max-w-md'>
          <p className='text-lg leading-relaxed'>
            Master your calm with tools rooted in clinical research and
            evidence-based science.
          </p>
          <p className='text-sm opacity-80'>
            You are taking a powerful, proven step toward a more confident life.
          </p>
        </div>

        <Link href='/login'>
          <Button variant='outline'>Get Started</Button>
        </Link>
      </div>
    </AnimatedGradientBackground>
  )
}
