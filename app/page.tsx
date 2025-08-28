import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-700 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">Smart-BMS</h1>
        <p className="text-xl mb-8">Intelligent Battery Management System</p>
        <p className="text-lg mb-8 opacity-90">
          Real-time monitoring, predictive analytics, and intelligent alerts for optimal battery performance
        </p>
        <Link 
          href="/dashboard"
          className="bg-white text-blue-900 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          View Dashboard
        </Link>
      </div>
    </div>
  )
}
