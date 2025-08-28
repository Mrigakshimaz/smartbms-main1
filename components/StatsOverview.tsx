import { BatteryData } from '../lib/mockData'
import { Battery, Thermometer, Zap, Activity } from 'lucide-react'

interface StatsOverviewProps {
  batteryData: BatteryData[]
}

export function StatsOverview({ batteryData }: StatsOverviewProps) {
  const avgSoc = batteryData.reduce((sum, b) => sum + b.soc, 0) / batteryData.length
  const avgTemp = batteryData.reduce((sum, b) => sum + b.temperature, 0) / batteryData.length
  const totalCurrent = batteryData.reduce((sum, b) => sum + Math.abs(b.current), 0)
  const avgVoltage = batteryData.reduce((sum, b) => sum + b.voltage, 0) / batteryData.length

  const stats = [
    { name: 'Average SOC', value: `${avgSoc.toFixed(1)}%`, icon: Battery, color: 'bg-green-500' },
    { name: 'Average Temp', value: `${avgTemp.toFixed(1)}°C`, icon: Thermometer, color: 'bg-red-500' },
    { name: 'Total Current', value: `${totalCurrent.toFixed(1)}A`, icon: Zap, color: 'bg-yellow-500' },
    { name: 'Average Voltage', value: `${avgVoltage.toFixed(2)}V`, icon: Activity, color: 'bg-blue-500' },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map(stat => (
        <div key={stat.name} className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className={`p-3 rounded-full ${stat.color}`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
