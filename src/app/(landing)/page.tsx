'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'motion/react'

export default function Home() {
  return (
    <motion.div
      className='flex flex-col h-[100vh] w-full items-center justify-center gap-16 text-white text-center px-6'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <motion.div
        className='flex flex-col items-center gap-4'
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h1 className='text-7xl sm:text-8xl font-bold text-shadow-lg drop-shadow-lg'>
          mindglee
        </h1>

        <p className='subtitle text-xl sm:text-2xl text-white/90 text-shadow-md max-w-[300px] font-light'>
          social anxiety relief at your fingertips
        </p>
      </motion.div>

      {/* Buttons Container - Glassmorphism */}
      <motion.div
        className='flex flex-col items-center w-full max-w-[320px] gap-4 backdrop-blur-xl bg-white/5 border border-white/15 rounded-3xl p-8 shadow-2xl'
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Link href='/quick-relief/exercises' className='w-full'>
          <Button className='w-full subtitle py-6 bg-transparent text-white font-semibold rounded-full border border-white/40 hover:bg-white hover:border-white/60 transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1'>
            try quick relief now
          </Button>
        </Link>

        <Link href='/more-details' className='w-full'>
          <Button className='w-full subtitle py-6 bg-transparent text-white font-semibold rounded-full border border-white/40 hover:bg-white hover:border-white/60 transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1'>
            find out more
          </Button>
        </Link>

        <Link href='/login' className='w-full'>
          <Button className='w-full subtitle py-6 bg-transparent text-white font-semibold rounded-full border border-white/40 hover:bg-white hover:border-white/60 transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1'>
            login
          </Button>
        </Link>
      </motion.div>
    </motion.div>
  )
}

// export default function Home() {
//   return (
//     <motion.div
//       className='flex flex-col h-[90vh] w-full items-center justify-center gap-12 text-white text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]'
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 0.5, delay: 0.1 }}
//     >
//       <div>
//         <h1 className='landing-welcome'>mindglee</h1>
//       </div>

//       <div className='flex flex-col items-center max-w-[320px] w-full gap-6'>
//         <p className='landing-tagline mb-10'>
//           social anxiety relief at your fingertips
//         </p>
//         <Link href='/anxiety-level?next=/quick-relief/exercises&from=quick-relief'>
//           <Button className='bg-color-main text-black subtitle'>
//             try quick relief now
//           </Button>
//         </Link>
//         <Link href='/more-details'>
//           <Button className='bg-color-main text-black subtitle'>
//             find out more
//           </Button>
//         </Link>
//         <Link href='/login'>
//           <Button className='bg-color-main text-black subtitle'>login</Button>
//         </Link>
//       </div>
//     </motion.div>
//   )
// }
