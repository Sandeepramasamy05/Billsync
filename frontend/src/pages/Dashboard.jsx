import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getBills, payBill, getProviders, createBill, syncBills } from '../services/api'
import Navbar from '../components/Navbar'

export default function Dashboard() {
  const [bills, setBills] = useState([])
  const [providers, setProviders] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    provider: '',
    bill_amount: '',
    due_date: '',
    bill_month: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    fetchBills()
    fetchProviders()
  }, [])

  const fetchBills = async () => {
    try {
      const res = await getBills()
      setBills(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchProviders = async () => {
    try {
      const res = await getProviders()
      setProviders(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleFetchBills = async () => {
    try {
      setSuccess('')
      setError('')
      setLoading(true)
      await syncBills()
      setSuccess('🤖 Selenium is fetching your bills in background! Refresh in 30 seconds.')
      setTimeout(() => {
        fetchBills()
      }, 30000)
    } catch (err) {
      setError('Sync failed. Make sure all servers are running.')
    } finally {
      setLoading(false)
    }
  }

  const handlePay = async (id) => {
    try {
      await payBill(id)
      fetchBills()
    } catch (err) {
      console.error(err)
    }
  }

  const handleAddBill = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.provider || !form.bill_amount || !form.due_date || !form.bill_month) {
      setError('Please fill all fields')
      return
    }

    try {
      await createBill(form)
      setSuccess('Bill added successfully!')
      setForm({ provider: '', bill_amount: '', due_date: '', bill_month: '' })
      setShowForm(false)
      fetchBills()
    } catch (err) {
      setError('Failed to add bill. Try again.')
    }
  }

  const getStatusColor = (status) => {
    if (status === 'paid') return 'bg-green-100 text-green-700'
    if (status === 'overdue') return 'bg-red-100 text-red-700'
    return 'bg-yellow-100 text-yellow-700'
  }

  const getProviderIcon = (type) => {
    if (type === 'electricity') return '⚡'
    if (type === 'water') return '💧'
    if (type === 'broadband') return '🌐'
    if (type === 'insurance') return '🛡️'
    return '📄'
  }

  const totalDue = bills
    .filter(b => b.status === 'due')
    .reduce((sum, b) => sum + parseFloat(b.bill_amount), 0)

  const totalPaid = bills
    .filter(b => b.status === 'paid')
    .reduce((sum, b) => sum + parseFloat(b.bill_amount), 0)

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-5xl mx-auto p-6">

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow p-4">
            <p className="text-gray-500 text-sm mb-1">Total Bills</p>
            <p className="text-3xl font-bold text-blue-600">{bills.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-4">
            <p className="text-gray-500 text-sm mb-1">Total Due</p>
            <p className="text-3xl font-bold text-yellow-500">
              ₹{totalDue.toFixed(2)}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow p-4">
            <p className="text-gray-500 text-sm mb-1">Total Paid</p>
            <p className="text-3xl font-bold text-green-500">
              ₹{totalPaid.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Header with buttons */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">My Bills</h2>
          <div className="flex gap-3">
            <button
              onClick={handleFetchBills}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm transition disabled:opacity-50 flex items-center gap-2">
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10"
                      stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Fetching...
                </>
              ) : '🤖 Auto Fetch Bills'}
            </button>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm transition">
              + Add Bill Manually
            </button>
          </div>
        </div>

        {/* Messages */}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {success}
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Manual Add Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow p-5 mb-6">
            <h3 className="font-semibold text-gray-700 mb-4">Add Bill Manually</h3>
            <form onSubmit={handleAddBill} className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Provider
                </label>
                <select
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={form.provider}
                  onChange={(e) => setForm({ ...form, provider: e.target.value })}>
                  <option value="">Select provider</option>
                  {providers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.provider_name} ({p.provider_type})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Bill Amount (₹)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 1240"
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={form.bill_amount}
                  onChange={(e) => setForm({ ...form, bill_amount: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={form.due_date}
                  onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Bill Month
                </label>
                <input
                  type="text"
                  placeholder="e.g. April 2026"
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={form.bill_month}
                  onChange={(e) => setForm({ ...form, bill_month: e.target.value })}
                />
              </div>
              <div className="col-span-2 flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                  Save Bill
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition text-sm">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Bills Grid */}
        {bills.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow">
            <p className="text-5xl mb-4">📄</p>
            <p className="text-gray-500 text-lg font-semibold">No bills yet!</p>
            <p className="text-gray-400 text-sm mt-2">
              Add a provider first, then click 🤖 Auto Fetch Bills
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bills.map((bill) => (
              <div key={bill.id} className="bg-white rounded-xl shadow p-5">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-2xl">
                      {getProviderIcon(bill.provider_type)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">
                        {bill.provider_name}
                      </h3>
                      <p className="text-sm text-gray-500 capitalize">
                        {bill.provider_type} · {bill.bill_month}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(bill.status)}`}>
                    {bill.status.toUpperCase()}
                  </span>
                </div>

                <p className="text-3xl font-bold text-blue-600 mb-1">
                  ₹{bill.bill_amount}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  📅 Due: {bill.due_date}
                </p>

                {bill.status !== 'paid' && (
                  <button
                    onClick={() => navigate('/pay', { state: { bill } })}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm font-semibold">
                    Pay via UPI
                  </button>
                )}
                {bill.status === 'paid' && (
                  <div className="text-center bg-green-50 rounded-lg py-2">
                    <p className="text-green-600 text-sm font-semibold">
                      ✓ Paid on {bill.paid_at
                        ? new Date(bill.paid_at).toLocaleDateString('en-IN')
                        : 'N/A'}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}