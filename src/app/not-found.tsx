import Link from 'next/link'

export default function NotFound() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen gap-4'>
      <h2 className='text-2xl font-bold'>404 - Not Found</h2>
      <p>Could not find the requested resource personalise to mindglee</p>
      <Link href='/' className='text-blue-600 hover:underline'>
        Return Home
      </Link>
    </div>
  )
}
