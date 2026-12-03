import { Link } from 'react-router-dom'
import { StatusBadge } from './Feedback.jsx'
import { DocIcon, EditIcon, ImageIcon, InfoIcon, StarIcon, TrashIcon, XIcon } from './Icons.jsx'
import { formatDate } from '../utils/display.js'

function Section({ icon: IconCmp, title, description, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center gap-3 border-b border-slate-100 px-6 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <IconCmp className="h-[18px] w-[18px]" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">{description}</p>
        </div>
      </header>
      <div className="space-y-5 p-6">{children}</div>
    </section>
  )
}

// Read-only "form field"
function Field({ label, children, multiline }) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-slate-700">{label}</p>
      <div
        className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 ${
          multiline ? 'min-h-24 leading-6 whitespace-pre-line' : 'min-h-[42px] break-words'
        }`}
      >
        {children || <span className="text-slate-400">—</span>}
      </div>
    </div>
  )
}

// Admin "View project" pop-up, laid out like the Add Project form
export default function ProjectViewModal({ project, onClose, onDelete }) {
  if (!project) return null
  const gallery = [...new Set((project.supportingImg || []).filter(Boolean))].filter((src) => src !== project.imgHero)

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:p-8" onClick={onClose}>
      <div className="w-full max-w-3xl rounded-2xl bg-gray-50 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between gap-4 rounded-t-2xl border-b border-gray-200 bg-white px-6 py-5">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-gray-900">Project Details</h2>
            <p className="truncate text-sm text-gray-500">
              Created {formatDate(project.createdAt)} · Last updated {formatDate(project.updatedAt)}
            </p>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800">
            <XIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-6 p-4 sm:p-6">
          <Section icon={InfoIcon} title="Basic Information" description="Name, client and classification of the project">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Project Name">{project.projectName}</Field>
              <Field label="Client Name">{project.clientName}</Field>
              <Field label="Project Type">{project.projectType}</Field>
              <Field label="Duration">{project.duration}</Field>
              <Field label="Status">{project.status && <StatusBadge status={project.status} />}</Field>
              <Field label="Featured Project">
                {project.isfeatured ? (
                  <span className="inline-flex items-center gap-1 font-medium text-yellow-600">
                    <StarIcon className="h-4 w-4 fill-current" /> Yes
                  </span>
                ) : (
                  'No'
                )}
              </Field>
            </div>
          </Section>

          <Section icon={DocIcon} title="Description" description="What this project is about">
            <Field label="Short Description">{project.shortDescription}</Field>
            <Field label="Project Description" multiline>
              {project.projectDescription?.trim()}
            </Field>
          </Section>

          <Section icon={ImageIcon} title="Media" description="Images shown on the project card and details page">
            <div>
              <p className="mb-1.5 text-sm font-medium text-slate-700">Hero Image</p>
              {project.imgHero ? (
                <img src={project.imgHero} alt={project.projectName} className="aspect-video w-full rounded-xl border border-slate-200 object-cover" />
              ) : (
                <div className="flex aspect-video items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-sm text-slate-400">
                  No hero image
                </div>
              )}
            </div>
            <div>
              <p className="mb-1.5 text-sm font-medium text-slate-700">Supporting Images ({gallery.length})</p>
              {gallery.length ? (
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {gallery.map((src) => (
                    <a key={src} href={src} target="_blank" rel="noreferrer" className="aspect-square overflow-hidden rounded-lg ring-1 ring-slate-200 hover:ring-blue-400">
                      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400">No supporting images.</p>
              )}
            </div>
          </Section>
        </div>

        {/* Footer actions */}
        <div className="flex flex-col-reverse gap-3 rounded-b-2xl border-t border-gray-200 bg-white px-6 py-4 sm:flex-row sm:justify-end">
          <button onClick={onClose} className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
            Close
          </button>
          <button
            onClick={() => onDelete(project)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <TrashIcon className="h-4 w-4" /> Delete
          </button>
          <Link
            to={`/admin/projects/${project._id}/edit`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <EditIcon className="h-4 w-4" /> Edit Project
          </Link>
        </div>
      </div>
    </div>
  )
}
