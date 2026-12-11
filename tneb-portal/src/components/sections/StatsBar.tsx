import { useLanguage } from '../../i18n/useLanguage'
import { Users, Activity, Clock } from 'lucide-react'

export function StatsBar() {
  const { t } = useLanguage()

  const stats = [
    {
      icon: Users,
      label: t.info.visitors,
      value: '629,922,550',
      color: 'text-blue-500',
      bg: 'bg-blue-50',
    },
    {
      icon: Activity,
      label: t.info.transactions,
      value: '251,190,154',
      color: 'text-teal-500',
      bg: 'bg-teal-50',
    },
    {
      icon: Clock,
      label: t.info.avgTime,
      value: '2.1s',
      color: 'text-primary-500',
      bg: 'bg-primary-50',
    },
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`${stat.bg} rounded-xl p-3 text-center hover:shadow-sm transition-shadow`}
        >
          <stat.icon className={`h-5 w-5 ${stat.color} mx-auto mb-1.5`} />
          <p className="text-xs font-bold text-gray-800">{stat.value}</p>
          <p className="text-[10px] text-gray-500 font-medium">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
