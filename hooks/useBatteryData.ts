'use client'
import { useState, useEffect } from 'react'
import { generateBatteryData, generateAlerts, BatteryData, Alert } from '../lib/mockData'

export function useBatteryData() {
  const [batteryData, setBatteryData] = useState<BatteryData[]>([])
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initial load
    const initialData = generateBatteryData()
    setBatteryData(initialData)
    setAlerts(generateAlerts(initialData))
    setIsLoading(false)

    // Simulate real-time updates every 2 seconds
    const interval = setInterval(() => {
      const newData = generateBatteryData()
      setBatteryData(newData)
      setAlerts(generateAlerts(newData))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return { batteryData, alerts, isLoading }
}
