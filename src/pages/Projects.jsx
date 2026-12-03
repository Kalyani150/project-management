import { useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard.jsx'
import { ErrorState, SkeletonGrid } from '../components/Feedback.jsx'
import { SearchIcon, XIcon } from '../components/Icons.jsx'
import { useProjects } from '../hooks/useProjects.js'
import { STATUS_FILTERS } from '../utils/display.js'

export default function Projects() {
  const { projects, loading, error, retry } = useProjects()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return projects.filter((p) => {
      const matchesSearch = !q || [p.projectName, p.clientName, p.projectType].some((v) => v?.toLowerCase().includes(q))
      return matchesSearch && (statusFilter === 'all' || p.status === statusFilter)
    })
  }, [projects, search, statusFilter])

  const countFor = (value) => (value === 'all' ? projects.length : projects.filter((p) => p.status === value).length)

  return (
    <section className="bg-gray-50">
      {/* Page header */}
      <div className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-8 py-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">Project Management</p>
            <h1 className="mt-3 text-4xl font-bold md:text-5xl">Our Projects</h1>
            <p className="mt-3 max-w-2xl text-slate-300">Browse all our projects and click any project to see its full details.</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-8 py-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setStatusFilter(f.value)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  statusFilter === f.value ? 'bg-blue-600 text-white' : 'border border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {f.label}
                {!loading && <span className="ml-1.5 opacity-70">({countFor(f.value)})</span>}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
          <div className="relative flex-1 lg:w-80">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-9 pl-9 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {search && (
              <button onClick={() => setSearch('')} aria-label="Clear search" className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-600">
                <XIcon className="h-4 w-4" />
              </button>
            )}
          </div>
          </div>
        </div>

        <div className="mt-10">
          {loading ? (
            <SkeletonGrid />
          ) : error ? (
            <ErrorState message={error} onRetry={retry} />
          ) : filtered.length === 0 ? (
            <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm">
              <p className="text-2xl font-bold text-gray-900">No projects found</p>
              <p className="mt-2 text-gray-600">Try a different search or filter.</p>
              <button
                onClick={() => {
                  setSearch('')
                  setStatusFilter('all')
                }}
                className="mt-6 rounded-lg border border-gray-300 px-5 py-2.5 font-medium text-gray-700 hover:bg-gray-100"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <p className="mb-6 text-sm text-gray-500">
                Showing {filtered.length} of {projects.length} projects
              </p>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((project) => (
                  <ProjectCard key={project._id} project={project} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

    </section>
  )
}
