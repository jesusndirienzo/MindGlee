import { Button } from '@/components/ui-shadcn/button'
import Link from 'next/link'

export default function Onboarding() {
  return (
    <div>
      <h1>Start your Onboarding with Mindglee</h1>
      <Link href={'/onboarding/about-you'}>
        <Button>Next</Button>
      </Link>
    </div>
  )
}
