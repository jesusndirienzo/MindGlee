import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'

export default function Notifications() {
  return (
    <div className='space-y-6'>
      <div>
        <PageLayout
          leftComponent={<BackButton />}
          children={
            <div className='flex flex-row justify-between mt-10'>
              <h2 className='subtitle'>notifications</h2>
              <div>
                <Switch id='notifications' />
              </div>
            </div>
          }
        ></PageLayout>
      </div>
    </div>
  )
}
