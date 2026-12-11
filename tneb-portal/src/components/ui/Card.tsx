import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  title?: string
  subtitle?: string
  headerRight?: ReactNode
  noPadding?: boolean
}

export function Card({ children, className = '', title, subtitle, headerRight, noPadding }: CardProps) {
  return (
    <div className={`
      bg-white rounded-2xl shadow-lg border border-gray-100
      overflow-hidden animate-fade-in
      ${className}
    `}>
      {(title || subtitle || headerRight) && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-primary-500 to-teal-500">
          <div>
            {title && <h2 className="text-lg font-bold text-white">{title}</h2>}
            {subtitle && <p className="text-sm text-primary-100 mt-0.5">{subtitle}</p>}
          </div>
          {headerRight && <div>{headerRight}</div>}
        </div>
      )}
      <div className={noPadding ? '' : 'p-6'}>
        {children}
      </div>
    </div>
  )
}
