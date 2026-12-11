import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react'
import type { ReactNode } from 'react'

interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error'
  children: ReactNode
  className?: string
  onClose?: () => void
}

const variantConfig = {
  info: {
    icon: Info,
    styles: 'bg-blue-50 border-blue-200 text-blue-800',
    iconColor: 'text-blue-500',
  },
  success: {
    icon: CheckCircle,
    styles: 'bg-green-50 border-green-200 text-green-800',
    iconColor: 'text-green-500',
  },
  warning: {
    icon: AlertTriangle,
    styles: 'bg-amber-50 border-amber-200 text-amber-800',
    iconColor: 'text-amber-500',
  },
  error: {
    icon: AlertCircle,
    styles: 'bg-red-50 border-red-200 text-red-800',
    iconColor: 'text-red-500',
  },
}

export function Alert({ variant = 'info', children, className = '', onClose }: AlertProps) {
  const config = variantConfig[variant]
  const Icon = config.icon

  return (
    <div className={`
      flex items-start gap-3 rounded-xl border p-4
      animate-fade-in
      ${config.styles}
      ${className}
    `}>
      <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${config.iconColor}`} />
      <div className="flex-1 text-sm font-medium">{children}</div>
      {onClose && (
        <button onClick={onClose} className="shrink-0 opacity-50 hover:opacity-100 transition-opacity">
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      )}
    </div>
  )
}
