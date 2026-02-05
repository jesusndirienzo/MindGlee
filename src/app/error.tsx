'use client' // Error boundaries must be Client Components
 
import { useEffect } from 'react'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])
 
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Try again
      </button>
    </div>
  )
}



// 'use client'

// import Link from 'next/link'

// export default function Error({
//   reset,
// }: {
//   error: Error & { digest?: string }
//   reset: () => void
// }) {
//   return (
//     <div className='flex flex-col items-center justify-center min-h-screen gap-4'>
//       <h2 className='text-2xl font-bold'>Something went wrong</h2>
//       <p className='text-gray-600'>We experienced an unexpected error</p>
//       <div className='flex gap-3'>
//         <button
//           onClick={reset}
//           className='px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all'
//         >
//           Try again
//         </button>
//         <Link
//           href='/'
//           className='px-6 py-3 border border-black rounded-full hover:bg-gray-50 transition-all'
//         >
//           Return Home
//         </Link>
//       </div>
//     </div>
//   )
// }