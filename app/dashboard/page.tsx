'use client'
import { BatteryCard } from '../../components/BatteryCard'
import { RealTimeChart } from '../../components/RealTimeChart'
import { AlertsPanel } from '../../components/AlertsPanel'
import { StatsOverview } from '../../components/StatsOverview'
import { useBatteryData } from '../../hooks/useBatteryData'

export default function Dashboard() {
  const { batteryData, alerts, isLoading } = useBatteryData()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Smart-BMS Dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Smart-BMS Dashboard</h1>
            <p className="text-gray-600 mt-2">Real-time battery monitoring and management</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Live Data</span>
          </div>
        </div>
        
        <StatsOverview batteryData={batteryData} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <RealTimeChart batteryData={batteryData} />
          </div>
          <div>
            <AlertsPanel alerts={alerts} />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {batteryData.map(battery => (
            <BatteryCard key={battery.id} battery={battery} />
          ))}
        </div>
      </div>
    </div>
  )
}
