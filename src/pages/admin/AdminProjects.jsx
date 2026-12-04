import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteProject } from '../../api/projectApi.js'
import { ConfirmDialog, ErrorState, StatusBadge, TableSkeleton } from '../../components/Feedback.jsx'
import { Cover } from '../../components/ProjectCard.jsx'
import AddProjectModal from '../../components/AddProjectModal.jsx'
import ProjectViewModal from '../../components/ProjectViewModal.jsx'
import { CheckCircleIcon, ClockIcon, EditIcon, EyeIcon, FolderIcon, PlusIcon, SearchIcon, StarIcon, TrashIcon, XIcon } from '../../components/Icons.jsx'
import { useToast } from '../../context/toast.js'
import { useProjects } from '../../hooks/useProjects.js'
import { STATUS_FILTERS, formatDate } from '../../utils/display.js'

const PAGE_SIZE = 5

export default function AdminProjects() {
  const toast = useToast()
  const { projects, setProjects, loading, error, retry, refresh } = useProjects()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [toDelete, setToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [viewing, setViewing] = useState(null)
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return projects.filter((p) => {
      const matchesSearch = !q || [p.projectName, p.clientName, p.projectType].some((v) => v?.toLowerCase().includes(q))
      return matchesSearch && (statusFilter === 'all' || p.status === statusFilter)
    })
  }, [projects, search, statusFilter])

  // Pagination: 5 projects per page (page is clamped if the list gets shorter, e.g. after a delete)
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * PAGE_SIZE
  const pageItems = filtered.slice(start, start + PAGE_SIZE)
  // Only 2 page-number buttons are shown at a time (e.g. 1 2, then 3 4 …)
  const windowStart = Math.max(1, Math.min(currentPage - ((currentPage - 1) % 2), totalPages - 1))
  const pageNumbers = [windowStart, windowStart + 1].filter((n) => n <= totalPages)

  // Changing the search or filter starts again at page 1
  const changeSearch = (value) => {
    setSearch(value)
    setPage(1)
  }
  const changeFilter = (value) => {
    setStatusFilter(value)
    setPage(1)
  }

  const count = (fn) => projects.filter(fn).length
  const stats = [
    { label: 'Total Projects', value: projects.length, icon: FolderIcon, tint: 'bg-blue-50 text-blue-600' },
    { label: 'Featured', value: count((p) => p.isfeatured), icon: StarIcon, tint: 'bg-yellow-50 text-yellow-600' },
    { label: 'In Progress', value: count((p) => p.status === 'in-progress'), icon: ClockIcon, tint: 'bg-orange-50 text-orange-600' },
    { label: 'Completed', value: count((p) => p.status === 'completed'), icon: CheckCircleIcon, tint: 'bg-green-50 text-green-600' },
  ]

  const confirmDelete = async () => {
    setDeleting(true)
    try {
      await deleteProject(toDelete._id)
      setProjects((list) => list.filter((p) => p._id !== toDelete._id))
      toast(`"${toDelete.projectName}" was deleted successfully.`, 'success')
      setToDelete(null)
    } catch (err) {
      toast(`Failed to delete project: ${err.message}`, 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="p-6 md:p-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
          <p className="mt-1 text-gray-600">Manage all projects — view details, edit or delete.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700"
        >
          <PlusIcon className="h-5 w-5" /> Add Project
        </button>
      </div>

      {loading ? (
        <TableSkeleton />
      ) : error ? (
        <div className="py-12">
          <ErrorState message={error} onRetry={retry} />
        </div>
      ) : (
        <>
          {/* Stats */}
          {/* 1 card below 300px, 2 from 300px, 3 from 640px, 4 from 1024px */}
          <div className="mt-8 grid grid-cols-1 gap-4 min-[300px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {stats.map(({ label, value, icon: IconCmp, tint }) => (
              <div key={label} className="flex min-w-0 items-center gap-3 rounded-xl bg-white p-4 shadow-sm xl:gap-4 xl:p-5">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl xl:h-12 xl:w-12 ${tint}`}>
                  <IconCmp className="h-5 w-5 xl:h-6 xl:w-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-2xl font-bold text-gray-900">{value}</p>
                  <p className="text-sm leading-tight text-gray-500">{label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Toolbar */}
          <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {STATUS_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => changeFilter(f.value)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    statusFilter === f.value ? 'bg-blue-600 text-white' : 'border border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1 lg:w-72">
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => changeSearch(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-9 pl-9 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                {search && (
                  <button onClick={() => changeSearch('')} aria-label="Clear search" className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-600">
                    <XIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm lg:min-w-0">
                <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Project</th>
                    <th className="px-5 py-4">Client</th>
                    <th className="hidden px-5 py-4 xl:table-cell">Category</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="hidden px-5 py-4 xl:table-cell">Created</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-12 text-center text-gray-500">
                        No projects found.
                      </td>
                    </tr>
                  ) : (
                    pageItems.map((p) => (
                      <tr key={p._id} className="transition hover:bg-gray-50">
                        <td className="px-5 py-4">
                          <button onClick={() => setViewing(p)} className="flex items-center gap-3 text-left">
                            <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg">
                              <Cover project={p} textSize="text-base" />
                            </div>
                            <div className="min-w-0">
                              <p className="flex items-center gap-1.5 font-semibold text-gray-900 hover:text-blue-600">
                                {p.projectName}
                                {p.isfeatured && <StarIcon className="h-4 w-4 shrink-0 fill-yellow-400 text-yellow-400" />}
                              </p>
                              <p className="text-xs text-gray-500">{p.duration}</p>
                            </div>
                          </button>
                        </td>
                        <td className="px-5 py-4 text-gray-700">{p.clientName}</td>
                        <td className="hidden px-5 py-4 text-gray-700 xl:table-cell">{p.projectType}</td>
                        <td className="px-5 py-4">{p.status ? <StatusBadge status={p.status} /> : <span className="text-gray-400">—</span>}</td>
                        <td className="hidden px-5 py-4 whitespace-nowrap text-gray-500 xl:table-cell">{formatDate(p.createdAt)}</td>
                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-1">
                            <button onClick={() => setViewing(p)} title="View details" aria-label="View details" className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600">
                              <EyeIcon className="h-[18px] w-[18px]" />
                            </button>
                            <Link to={`/admin/projects/${p._id}/edit`} title="Edit" aria-label="Edit" className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600">
                              <EditIcon className="h-[18px] w-[18px]" />
                            </Link>
                            <button onClick={() => setToDelete(p)} title="Delete" aria-label="Delete" className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600">
                              <TrashIcon className="h-[18px] w-[18px]" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-500">
                {filtered.length === 0
                  ? 'No projects to show'
                  : `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, filtered.length)} of ${filtered.length} projects`}
              </p>
              {totalPages > 1 && (
                <nav className="flex flex-wrap items-center gap-1" aria-label="Pagination">
                  <button
                    onClick={() => setPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ← Previous
                  </button>
                  {pageNumbers.map((n) => (
                    <button
                      key={n}
                      onClick={() => setPage(n)}
                      aria-current={n === currentPage ? 'page' : undefined}
                      className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${
                        n === currentPage ? 'bg-blue-600 text-white' : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next →
                  </button>
                </nav>
              )}
            </div>
          </div>
        </>
      )}

      <ProjectViewModal
        project={viewing}
        onClose={() => setViewing(null)}
        onDelete={(p) => {
          setViewing(null)
          setToDelete(p)
        }}
      />

      <AddProjectModal
        open={showForm}
        onClose={() => setShowForm(false)}
        onAdded={() => {
          setSearch('')
          setStatusFilter('all')
          setPage(1)
          refresh()
        }}
      />

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete project?"
        message={`"${toDelete?.projectName}" will be permanently removed. This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => !deleting && setToDelete(null)}
        loading={deleting}
      />
    </div>
  )
}
