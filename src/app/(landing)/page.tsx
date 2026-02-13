'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'motion/react'

export default function Home() {
  return (
    <motion.div
      className='flex flex-col h-[90vh] w-full items-center justify-center gap-12 text-white text-center'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div>
        <h1 className='landing-welcome text-shadow-md/40'>mindglee</h1>
      </div>

      <div className='flex flex-col items-center max-w-[320px] w-full gap-6'>
        <p className='landing-tagline mb-10 text-shadow-md/20'>
          social anxiety relief at your fingertips
        </p>
        <Link href='/anxiety-level?next=/quick-relief/exercises&from=quick-relief'>
          <Button className='bg-color-main text-black subtitle border-color-main shadow-md/20'>
            try quick relief now
          </Button>
        </Link>
        <Link href='/more-details'>
          <Button className='bg-color-main text-black subtitle border-color-main shadow-md/20'>
            find out more
          </Button>
        </Link>
        <Link href='/login'>
          <Button className='bg-color-main text-black subtitle border-color-main shadow-md/20'>
            login
          </Button>
        </Link>
      </div>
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
