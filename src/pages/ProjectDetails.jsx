import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ErrorState, Spinner, StatusBadge } from '../components/Feedback.jsx'
import { Cover } from '../components/ProjectCard.jsx'
import { ArrowLeftIcon, ArrowRightIcon, DocIcon, ImageIcon, InfoIcon, StarIcon, XIcon } from '../components/Icons.jsx'
import { useProjects } from '../hooks/useProjects.js'
import { formatDate } from '../utils/display.js'

function Card({ title, icon: IconCmp, action, children }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <header className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
        <h2 className="flex items-center gap-2 font-semibold text-gray-900">
          {IconCmp && <IconCmp className="h-5 w-5 text-blue-600" />}
          {title}
        </h2>
        {action}
      </header>
      <div className="p-5">{children}</div>
    </section>
  )
}

// Public, read-only project details (data comes from the same API the admin panel manages)
export default function ProjectDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { projects, loading, error, retry } = useProjects()
  const [lightbox, setLightbox] = useState('')

  const base = '/projects'
  const pad = 'mx-auto max-w-7xl px-6 py-10 md:px-8'

  if (loading) return <Spinner label="Loading project..." />
  if (error)
    return (
      <div className={`${pad} py-16`}>
        <ErrorState message={error} onRetry={retry} />
      </div>
    )

  const index = projects.findIndex((p) => p._id === id)
  const project = projects[index]

  if (!project)
    return (
      <div className={`${pad} py-24 text-center`}>
        <h1 className="text-2xl font-bold text-gray-900">Project not found</h1>
        <p className="mt-2 text-gray-600">It may have been deleted.</p>
        <Link to={base} className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700">
          Back to Projects
        </Link>
      </div>
    )

  const prev = projects[index - 1]
  const next = projects[index + 1]
  const gallery = [...new Set((project.supportingImg || []).filter(Boolean))].filter((src) => src !== project.imgHero)
  const description = project.projectDescription?.trim()

  const rows = [
    ['Client', project.clientName],
    ['Category', project.projectType],
    ['Duration', project.duration],
    ['Status', project.status ? <StatusBadge status={project.status} /> : '—'],
    ['Featured', project.isfeatured ? <span className="inline-flex items-center gap-1 font-medium text-yellow-600"><StarIcon className="h-4 w-4 fill-current" /> Yes</span> : 'No'],
    ['Images', `${(project.imgHero ? 1 : 0) + gallery.length}`],
    ['Created', formatDate(project.createdAt)],
    ['Last Updated', formatDate(project.updatedAt)],
  ]

  return (
    <div className={pad}>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500">
        <Link to={base} className="hover:text-blue-600">
          Projects
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-gray-900">{project.projectName}</span>
      </nav>

      {/* Header */}
      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">{project.projectName}</h1>
            {project.status && <StatusBadge status={project.status} />}
            {project.isfeatured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-medium text-yellow-700 ring-1 ring-yellow-600/20">
                <StarIcon className="h-3.5 w-3.5 fill-current" /> Featured
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {project.clientName} · Last updated {formatDate(project.updatedAt)}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Main column */}
        <div className="space-y-6 xl:col-span-2">
          <Card title="Cover Image" icon={ImageIcon}>
            <div className="aspect-video overflow-hidden rounded-lg bg-gray-100">
              <Cover project={project} textSize="text-7xl" />
            </div>
          </Card>

          <Card title="Description" icon={DocIcon}>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Short Description</h3>
            <p className="mt-1 text-gray-800">{project.shortDescription || <span className="italic text-gray-400">Not provided</span>}</p>
            <h3 className="mt-5 text-xs font-semibold uppercase tracking-wide text-gray-500">Project Description</h3>
            {description ? (
              <div className="mt-1 space-y-3 leading-7 text-gray-700">
                {description.split(/\n+/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            ) : (
              <p className="mt-1 italic text-gray-400">Not provided</p>
            )}
          </Card>

          <Card title={`Gallery (${gallery.length})`} icon={ImageIcon}>
            {gallery.length ? (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                {gallery.map((src) => (
                  <button key={src} onClick={() => setLightbox(src)} className="aspect-square overflow-hidden rounded-lg bg-gray-100 ring-1 ring-gray-200 hover:ring-blue-400">
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm italic text-gray-400">No supporting images.</p>
            )}
          </Card>
        </div>

        {/* Side column */}
        <div className="space-y-6">
          <Card title="Project Information" icon={InfoIcon}>
            <dl className="divide-y divide-gray-100 text-sm">
              {rows.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <dt className="text-gray-500">{label}</dt>
                  <dd className="text-right font-medium text-gray-900">{value || '—'}</dd>
                </div>
              ))}
            </dl>
          </Card>

        </div>
      </div>

      {/* Previous / Next */}
      <div className="mt-10 flex items-center justify-between gap-4 border-t border-gray-200 pt-6">
        <button
          onClick={() => prev && navigate(`${base}/${prev._id}`)}
          disabled={!prev}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
        >
          <ArrowLeftIcon className="h-4 w-4" /> Previous
        </button>
        <button
          onClick={() => next && navigate(`${base}/${next._id}`)}
          disabled={!next}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
        >
          Next <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setLightbox('')}>
          <button aria-label="Close" className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
            <XIcon className="h-6 w-6" />
          </button>
          <img src={lightbox} alt="" className="max-h-[90vh] max-w-full rounded-xl object-contain" />
        </div>
      )}

    </div>
  )
}
