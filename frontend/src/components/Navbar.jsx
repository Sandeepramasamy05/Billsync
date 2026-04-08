import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    navigate('/login')
  }

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">BillSync ⚡</Link>
      <div className="flex gap-6 text-sm">
        <Link to="/" className="hover:underline">Dashboard</Link>
        <Link to="/providers" className="hover:underline">Providers</Link>
        <Link to="/analytics" className="hover:underline">Analytics</Link>
        <Link to="/transactions" className="hover:underline">Transactions</Link>
        <button onClick={logout} className="hover:underline">Logout</button>
      </div>
    </nav>
  )
}