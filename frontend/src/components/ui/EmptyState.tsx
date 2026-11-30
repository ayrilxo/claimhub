import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type Props = { icon: LucideIcon; title: string; message?: string; action?: ReactNode }

export default function EmptyState({ icon: Icon, title, message, action }: Props) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <span className="mb-3 rounded-full bg-steel-50 p-3 text-steel-600">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <p className="font-medium text-gray-900">{title}</p>
      {message && <p className="mt-1 max-w-sm text-gray-600">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
