'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { BatteryData } from '../lib/mockData'
import { useState, useEffect } from 'react'

interface ChartDataPoint {
  time: string
  voltage: number
  current: number
  temperature: number
  soc: number
}

interface RealTimeChartProps {
  batteryData: BatteryData[]
}

export function RealTimeChart({ batteryData }: RealTimeChartProps) {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([])

  useEffect(() => {
    const mainBattery = batteryData.find(b => b.id === 'battery-1')
    if (mainBattery) {
      const newPoint: ChartDataPoint = {
        time: new Date().toLocaleTimeString(),
        voltage: parseFloat(mainBattery.voltage.toFixed(2)),
        current: parseFloat(mainBattery.current.toFixed(2)),
        temperature: parseFloat(mainBattery.temperature.toFixed(1)),
        soc: parseFloat(mainBattery.soc.toFixed(1)),
      }
      
      setChartData(prev => {
        const updated = [...prev, newPoint]
        return updated.slice(-20) // Keep last 20 points
      })
    }
  }, [batteryData])

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">Real-time Monitoring</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line 
              yAxisId="left" 
              type="monotone" 
              dataKey="voltage" 
              stroke="#8884d8" 
              name="Voltage (V)"
              strokeWidth={2}
            />
            <Line 
              yAxisId="left" 
              type="monotone" 
              dataKey="current" 
              stroke="#82ca9d" 
              name="Current (A)"
              strokeWidth={2}
            />
            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="temperature" 
              stroke="#ffc658" 
              name="Temperature (°C)"
              strokeWidth={2}
            />
            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="soc" 
              stroke="#ff7300" 
              name="SOC (%)"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
