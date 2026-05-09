import { useAppSelector } from '@hooks/index'
import { Navigate } from 'react-router-dom'
import { BarChart3, Users, Package, TrendingUp, Edit3, Trash2, Plus } from 'lucide-react'
import { useState } from 'react'

export const Admin = () => {
  const { user, isAuthenticated } = useAppSelector(state => state.auth)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'users'>('dashboard')
  const [products, setProducts] = useState([
    { id: 1, name: 'Classic Black Abaya', price: 89.99, stock: 15 },
    { id: 2, name: 'Modern Blue Abaya', price: 99.99, stock: 8 },
    { id: 3, name: 'Luxury Embroidered Abaya', price: 149.99, stock: 5 },
  ])

  // Check if user is admin
  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/" />
  }

  const stats = [
    { label: 'Total Users', value: '1,234', icon: Users, color: 'bg-blue-500' },
    { label: 'Total Orders', value: '5,678', icon: BarChart3, color: 'bg-green-500' },
    { label: 'Total Revenue', value: '$89,234', icon: TrendingUp, color: 'bg-purple-500' },
    { label: 'Total Products', value: '234', icon: Package, color: 'bg-orange-500' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b">
          {['dashboard', 'products', 'orders', 'users'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as typeof activeTab)}
              className={`px-4 py-2 font-semibold capitalize transition ${
                activeTab === tab
                  ? 'border-b-2 border-primary-600 text-primary-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              {stats.map((stat, idx) => {
                const Icon = stat.icon
                return (
                  <div key={idx} className="bg-white rounded-lg p-6 shadow-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 text-sm font-semibold">{stat.label}</p>
                        <p className="text-3xl font-bold mt-2">{stat.value}</p>
                      </div>
                      <div className={`${stat.color} p-3 rounded-lg text-white`}>
                        <Icon size={24} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Order ID</th>
                    <th className="px-4 py-2 text-left">Customer</th>
                    <th className="px-4 py-2 text-left">Total</th>
                    <th className="px-4 py-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: '#1001', customer: 'Aisha Ahmed', total: '$289.99', status: 'Delivered' },
                    { id: '#1002', customer: 'Fatima Hassan', total: '$199.99', status: 'Shipped' },
                    { id: '#1003', customer: 'Noor Ali', total: '$399.99', status: 'Processing' },
                  ].map((order, idx) => (
                    <tr key={idx} className="border-t">
                      <td className="px-4 py-3 font-semibold">{order.id}</td>
                      <td className="px-4 py-3">{order.customer}</td>
                      <td className="px-4 py-3">{order.total}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Manage Products</h2>
              <button className="btn-primary flex items-center gap-2">
                <Plus size={20} />
                Add Product
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left">Product</th>
                    <th className="px-6 py-3 text-left">Price</th>
                    <th className="px-6 py-3 text-left">Stock</th>
                    <th className="px-6 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id} className="border-t hover:bg-gray-50">
                      <td className="px-6 py-3 font-semibold">{product.name}</td>
                      <td className="px-6 py-3">${product.price}</td>
                      <td className="px-6 py-3">{product.stock}</td>
                      <td className="px-6 py-3 flex gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition">
                          <Edit3 size={18} />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">All Orders</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">Order management interface would go here</p>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">All Users</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">User management interface would go here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
