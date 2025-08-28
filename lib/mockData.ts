export interface BatteryData {
  id: string
  name: string
  voltage: number
  current: number
  temperature: number
  soc: number // State of Charge
  soh: number // State of Health
  status: 'charging' | 'discharging' | 'idle'
  timestamp: Date
}

export interface Alert {
  id: string
  batteryId: string
  type: 'warning' | 'error' | 'info'
  message: string
  timestamp: Date
}

// Simulate real-time battery data
export const generateBatteryData = (): BatteryData[] => {
  return [
    {
      id: 'battery-1',
      name: 'Main Battery Pack',
      voltage: 3.7 + Math.random() * 0.8,
      current: -2 + Math.random() * 4,
      temperature: 25 + Math.random() * 15,
      soc: 75 + Math.random() * 20,
      soh: 95 + Math.random() * 5,
      status: Math.random() > 0.5 ? 'charging' : 'discharging',
      timestamp: new Date(),
    },
    {
      id: 'battery-2',
      name: 'Backup Battery',
      voltage: 3.6 + Math.random() * 0.9,
      current: -1 + Math.random() * 2,
      temperature: 22 + Math.random() * 18,
      soc: 60 + Math.random() * 30,
      soh: 88 + Math.random() * 8,
      status: Math.random() > 0.3 ? 'idle' : 'charging',
      timestamp: new Date(),
    },
    {
      id: 'battery-3',
      name: 'Emergency Battery',
      voltage: 3.8 + Math.random() * 0.6,
      current: -0.5 + Math.random() * 1,
      temperature: 20 + Math.random() * 10,
      soc: 90 + Math.random() * 10,
      soh: 92 + Math.random() * 6,
      status: 'idle',
      timestamp: new Date(),
    },
  ]
}

export const generateAlerts = (batteryData: BatteryData[]): Alert[] => {
  const alerts: Alert[] = []
  
  batteryData.forEach(battery => {
    if (battery.temperature > 35) {
      alerts.push({
        id: `alert-${battery.id}-temp`,
        batteryId: battery.id,
        type: 'warning',
        message: `${battery.name}: High temperature (${battery.temperature.toFixed(1)}°C)`,
        timestamp: new Date(),
      })
    }
    
    if (battery.soc < 20) {
      alerts.push({
        id: `alert-${battery.id}-soc`,
        batteryId: battery.id,
        type: 'error',
        message: `${battery.name}: Low battery (${battery.soc.toFixed(1)}%)`,
        timestamp: new Date(),
      })
    }
    
    if (battery.voltage > 4.0) {
      alerts.push({
        id: `alert-${battery.id}-volt`,
        batteryId: battery.id,
        type: 'info',
        message: `${battery.name}: High voltage (${battery.voltage.toFixed(2)}V)`,
        timestamp: new Date(),
      })
    }
  })
  
  return alerts
}
