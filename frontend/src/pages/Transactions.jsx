import { useEffect, useState } from 'react'

import Navbar from '../components/Navbar'
import { getUPITransactions } from '../services/api'

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getUPITransactions()
      .then((res) => setTransactions(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Transaction History</h2>

        {loading ? (
          <p className="text-center text-gray-500 py-10">Loading...</p>
        ) : transactions.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow">
            <p className="text-4xl mb-3">Pay</p>
            <p className="text-gray-500">No transactions yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((txn) => (
              <div
                key={txn.id}
                className="bg-white rounded-xl shadow p-4 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-gray-800">{txn.bill_name}</p>
                  <p className="text-xs text-gray-400 font-mono">{txn.transaction_id}</p>
                  <p className="text-xs text-gray-500 mt-1">{txn.upi_id}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">Rs.{txn.amount}</p>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      txn.status === 'success'
                        ? 'bg-green-100 text-green-700'
                        : txn.status === 'failed'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {txn.status.toUpperCase()}
                  </span>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(txn.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
