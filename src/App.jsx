import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetails from './pages/ProjectDetails.jsx'
import NotFound from './pages/NotFound.jsx'
import AdminProjects from './pages/admin/AdminProjects.jsx'
import EditProject from './pages/admin/EditProject.jsx'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      {/* Public website: Navbar + page + Footer */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin panel: Sidebar + page */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/projects" replace />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="projects/:id/edit" element={<EditProject />} />
      </Route>
    </Routes>
  )
}
