import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import Navbar from '../components/Navbar'
import { initiateUPIPayment } from '../services/api'

export default function UPIPayment() {
  const location = useLocation()
  const navigate = useNavigate()
  const bill = location.state?.bill

  const [upiId, setUpiId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)

  if (!bill) {
    navigate('/')
    return null
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await initiateUPIPayment({
        upi_id: upiId,
        bill_id: bill.id,
      })
      setSuccess(res.data)
    } catch (err) {
      setError(err.response?.data?.error || 'Payment failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-md mx-auto p-6 mt-8">
        {!success ? (
          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-center mb-6">
              <div className="text-4xl mb-2">Pay</div>
              <h2 className="text-xl font-bold text-gray-800">UPI Payment</h2>
              <p className="text-gray-500 text-sm mt-1">Simulated UPI - no real money</p>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">Provider</span>
                <span className="font-semibold text-sm">{bill.provider_name}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">Bill Month</span>
                <span className="font-semibold text-sm">{bill.bill_month}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">Due Date</span>
                <span className="font-semibold text-sm">{bill.due_date}</span>
              </div>
              <div className="flex justify-between border-t pt-2 mt-2">
                <span className="text-gray-800 font-bold">Amount</span>
                <span className="text-blue-600 font-bold text-lg">Rs.{bill.bill_amount}</span>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  UPI ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. sandeep@upi or name@okaxis"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
                <p className="text-xs text-gray-400 mt-1">
                  Use <span className="font-mono bg-gray-100 px-1">fail@upi</span> to simulate failure
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || !upiId}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 font-semibold"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Processing payment...
                  </span>
                ) : `Pay Rs.${bill.bill_amount}`}
              </button>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="w-full bg-gray-100 text-gray-600 py-2 rounded-lg hover:bg-gray-200 transition text-sm"
              >
                Cancel
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <div className="text-5xl mb-4">Done</div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h2>
            <p className="text-gray-500 text-sm mb-6">Your payment has been processed</p>

            <div className="bg-green-50 rounded-lg p-4 mb-6 text-left">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">Transaction ID</span>
                <span className="font-mono text-xs font-semibold">{success.transaction_id}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">Amount Paid</span>
                <span className="font-bold text-green-600">Rs.{success.amount}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">UPI ID</span>
                <span className="font-semibold text-sm">{success.upi_id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 text-sm">Status</span>
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                  SUCCESS
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate('/')}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
