import { useState } from 'react'
import { Link } from 'react-router-dom'
import { gradientFor, initials } from '../utils/display.js'
import { BuildingIcon, ClockIcon, StarIcon, TagIcon } from './Icons.jsx'
import { StatusBadge } from './Feedback.jsx'

// Cover image with gradient + initials fallback
export function Cover({ project, className = '', textSize = 'text-5xl' }) {
  const [failed, setFailed] = useState(false)
  if (project.imgHero && !failed) {
    return (
      <img
        src={project.imgHero}
        alt={project.projectName}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }
  return (
    <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradientFor(project._id)} ${className}`}>
      <span className={`font-bold text-white/90 ${textSize}`}>{initials(project.projectName)}</span>
    </div>
  )
}

// Public, read-only project card
export default function ProjectCard({ project }) {
  const { _id, projectName, clientName, duration, projectType, status, isfeatured, shortDescription, projectDescription } = project
  const href = `/projects/${_id}`

  return (
    <Link to={href} className="group flex flex-col rounded-xl bg-white p-4 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden rounded-lg">
        <Cover project={project} className="transition duration-500 group-hover:scale-105" />
        {isfeatured && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white shadow">
            <StarIcon className="h-3.5 w-3.5 fill-current" /> Featured
          </span>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-3">
        <h2 className="text-xl font-bold text-gray-900 transition group-hover:text-blue-600">{projectName || 'Untitled project'}</h2>
        {status && <StatusBadge status={status} className="mt-1 shrink-0" />}
      </div>

      <div className="mt-2 space-y-1 text-gray-600">
        <p className="flex items-center gap-2">
          <BuildingIcon className="h-4 w-4 shrink-0 text-gray-400" />
          <span className="truncate">{clientName || 'Unknown client'}</span>
        </p>
        {projectType && (
          <p className="flex items-center gap-2">
            <TagIcon className="h-4 w-4 shrink-0 text-gray-400" /> {projectType}
          </p>
        )}
        {duration && (
          <p className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4 shrink-0 text-gray-400" /> {duration}
          </p>
        )}
      </div>

      <p className="mt-2 text-gray-700">{shortDescription || <span className="italic text-gray-400">No description provided.</span>}</p>
      {projectDescription && <p className="mt-2 line-clamp-2 text-gray-400">{projectDescription}</p>}

    </Link>
  )
}
