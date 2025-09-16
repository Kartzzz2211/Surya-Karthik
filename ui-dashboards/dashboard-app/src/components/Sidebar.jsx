import { Link, useLocation } from 'react-router-dom'
import { BarChart3, CreditCard, Grid3X3, Table, TableProperties } from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/cards1', label: 'Cards 1', icon: CreditCard },
    { path: '/cards2', label: 'Cards 2', icon: Grid3X3 },
    { path: '/charts', label: 'Charts', icon: BarChart3 },
    { path: '/table', label: 'Table', icon: Table },
    { path: '/table-paginated', label: 'Table (Paginated)', icon: TableProperties },
  ]

  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="p-6">
        <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

export default Sidebar
