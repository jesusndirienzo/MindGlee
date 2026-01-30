import { ChangeNotifications } from '@/components/ChangeNotifications'

export default function Notifications() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Notifications & Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your notification and setting preferences.</p>
      </div>
      
      <ChangeNotifications />
    </div>
  )
}