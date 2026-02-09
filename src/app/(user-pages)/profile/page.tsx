import FooterNavbar from '@/components/layout/footerNavbar'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'
import { MoodTrigger } from '@/components/ui-components/MoodTrigger'

export default function Profile() {
  return (
    <div>
      <PageLayout
        leftComponent={<BackButton />}
        rightComponent={<MoodTrigger />}
        title={
          <div className='px-4 sm:px-6'>
            <h1 className='title'>user name</h1>
          </div>
        }
      ></PageLayout>
      <FooterNavbar />
    </div>
  )
}
