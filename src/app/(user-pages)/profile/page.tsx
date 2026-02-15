import FooterNavbar from '@/components/layout/footerNavbar'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'
import { Avatar } from '@/components/ui/avatar'

export default function Profile() {
  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='shrink-0'>
        <PageLayout leftComponent={<BackButton />} title={<h1>profile</h1>} />
      </div>

      <div className='flex-1 overflow-y-auto overflow-x-hidden min-h-0'>
        <div className='min-h-full flex items-center'>
          <div className='w-full max-w-md mx-auto space-y-3 relative flex flex-col justify-center items-center'></div>
        </div>
      </div>
      <FooterNavbar />
    </div>
  )
}
