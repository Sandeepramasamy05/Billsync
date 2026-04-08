import { useEffect, useState } from 'react'
import { getAnalytics } from '../services/api'
import Navbar from '../components/Navbar'

export default function Analytics() {
  const [data, setData] = useState(null)

  useEffect(() => {
    getAnalytics().then(res => setData(res.data))
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Analytics</h2>
        {data && (
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-gray-500 text-sm">Total Due</p>
              <p className="text-3xl font-bold text-yellow-500">₹{data.total_due}</p>
            </div>
            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-gray-500 text-sm">Total Paid</p>
              <p className="text-3xl font-bold text-green-500">₹{data.total_paid}</p>
            </div>
            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-gray-500 text-sm">Total Bills</p>
              <p className="text-3xl font-bold text-blue-500">{data.total_bills}</p>
            </div>
            <div className="bg-white rounded-xl shadow p-5">
              <p className="text-gray-500 text-sm mb-2">By Category</p>
              {Object.entries(data.by_category).map(([key, val]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span className="capitalize text-gray-600">{key}</span>
                  <span className="font-semibold">₹{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}