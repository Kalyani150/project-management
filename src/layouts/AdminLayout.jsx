import { Outlet } from 'react-router-dom'
import AdminSidebar from '../components/AdminSidebar.jsx'

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      <main className="pt-16 md:pt-0 md:pl-64">
        <Outlet />
      </main>
    </div>
  )
}
