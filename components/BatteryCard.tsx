import { BatteryData } from '../lib/mockData'
import { Battery, Thermometer, Zap } from 'lucide-react'

interface BatteryCardProps {
  battery: BatteryData
}

export function BatteryCard({ battery }: BatteryCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'charging': return 'text-green-600'
      case 'discharging': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getSocColor = (soc: number) => {
    if (soc > 60) return 'bg-green-500'
    if (soc > 30) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">{battery.name}</h3>
        <Battery className={`h-6 w-6 ${getStatusColor(battery.status)}`} />
      </div>
      
      <div className="space-y-4">
        {/* State of Charge */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Charge Level</span>
            <span>{battery.soc.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full ${getSocColor(battery.soc)}`}
              style={{ width: `${battery.soc}%` }}
            ></div>
          </div>
        </div>
        
        {/* Voltage */}
        <div className="flex items-center justify-between">
          <span className="flex items-center text-sm text-gray-600">
            <Zap className="h-4 w-4 mr-1" />
            Voltage
          </span>
          <span className="text-sm font-medium">{battery.voltage.toFixed(2)}V</span>
        </div>
        
        {/* Temperature */}
        <div className="flex items-center justify-between">
          <span className="flex items-center text-sm text-gray-600">
            <Thermometer className="h-4 w-4 mr-1" />
            Temperature
          </span>
          <span className="text-sm font-medium">{battery.temperature.toFixed(1)}°C</span>
        </div>
        
        {/* Current */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Current</span>
          <span className="text-sm font-medium">{battery.current.toFixed(2)}A</span>
        </div>
        
        {/* Status */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Status</span>
          <span className={`text-sm font-medium capitalize ${getStatusColor(battery.status)}`}>
            {battery.status}
          </span>
        </div>
        
        {/* State of Health */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Health</span>
            <span>{battery.soh.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="h-2 rounded-full bg-blue-500"
              style={{ width: `${battery.soh}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  )
}
