import { useEffect, useState } from 'react'
import { getProviders, addProvider, deleteProvider } from '../services/api'
import Navbar from '../components/Navbar'

export default function Providers() {
  const [providers, setProviders] = useState([])
  const [form, setForm] = useState({
    provider_type: 'electricity', provider_name: '', username: '', password: ''
  })
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { fetchProviders() }, [])

  const fetchProviders = async () => {
    const res = await getProviders()
    setProviders(res.data)
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    await addProvider(form)
    setShowForm(false)
    fetchProviders()
  }

  const handleDelete = async (id) => {
    await deleteProvider(id)
    fetchProviders()
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">My Providers</h2>
          <button onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm">
            + Add Provider
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAdd} className="bg-white rounded-xl shadow p-5 mb-6 space-y-3">
            <select value={form.provider_type}
              onChange={(e) => setForm({ ...form, provider_type: e.target.value })}
              className="w-full border rounded-lg px-4 py-2">
              <option value="electricity">Electricity</option>
              <option value="water">Water</option>
              <option value="broadband">Broadband</option>
              <option value="insurance">Insurance</option>
            </select>
            <input type="text" placeholder="Provider name (e.g. TNEB)"
              className="w-full border rounded-lg px-4 py-2"
              value={form.provider_name}
              onChange={(e) => setForm({ ...form, provider_name: e.target.value })} />
            <input type="text" placeholder="Your account username"
              className="w-full border rounded-lg px-4 py-2"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })} />
            <input type="password" placeholder="Your account password"
              className="w-full border rounded-lg px-4 py-2"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              Save Provider
            </button>
          </form>
        )}

        <div className="space-y-3">
          {providers.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-800">{p.provider_name}</p>
                <p className="text-sm text-gray-500 capitalize">{p.provider_type} · {p.username}</p>
              </div>
              <button onClick={() => handleDelete(p.id)}
                className="text-red-500 hover:text-red-700 text-sm">
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}