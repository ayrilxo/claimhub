import { CircleAlert, CircleCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import Card from '../components/ui/Card'
import PageHeader from '../components/ui/PageHeader'
import Spinner from '../components/ui/Spinner'

type Health = 'checking' | 'ok' | 'down'

export default function DashboardPage() {
  const [health, setHealth] = useState<Health>('checking')

  useEffect(() => {
    fetch('/api/health', { headers: { Accept: 'application/json' } })
      .then((res) => setHealth(res.ok ? 'ok' : 'down'))
      .catch(() => setHealth('down'))
  }, [])

  return (
    <>
      <PageHeader title="Dashboard" description="Welcome to Claim Hub." />
      <Card role="status" className="flex items-center gap-3 p-4">
        {health === 'checking' && (
          <>
            <Spinner className="size-5 text-steel-600" /> Checking the server…
          </>
        )}
        {health === 'ok' && (
          <>
            <CircleCheck className="size-5 text-emerald-600" aria-hidden="true" /> Connected to the server and database.
          </>
        )}
        {health === 'down' && (
          <>
            <CircleAlert className="size-5 text-red-600" aria-hidden="true" /> Can't reach the server. Make sure the backend is running.
          </>
        )}
      </Card>
    </>
  )
}
