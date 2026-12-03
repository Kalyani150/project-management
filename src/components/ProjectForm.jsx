import { useState } from 'react'
import { AlertIcon, DocIcon, ImageIcon, InfoIcon, StarIcon } from './Icons.jsx'
import { EMPTY_PROJECT, FIELD_HINTS, STATUS_OPTIONS, TYPE_SUGGESTIONS, filterInput, toPayload, validateProject } from '../utils/projectForm.js'

function Field({ label, name, error, required, hint, children }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
          <AlertIcon className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-slate-400">{hint}</p>
      )}
    </div>
  )
}

function Section({ icon: IconCmp, title, description, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center gap-3 border-b border-slate-100 px-6 py-4 sm:px-8">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <IconCmp className="h-[18px] w-[18px]" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500">{description}</p>
        </div>
      </header>
      <div className="space-y-5 p-6 sm:p-8">{children}</div>
    </section>
  )
}

const STATUS_COLORS = {
  'in-progress': 'peer-checked:border-amber-400 peer-checked:bg-amber-50 peer-checked:text-amber-800',
  'on-hold': 'peer-checked:border-slate-400 peer-checked:bg-slate-100 peer-checked:text-slate-800',
  completed: 'peer-checked:border-emerald-400 peer-checked:bg-emerald-50 peer-checked:text-emerald-800',
}

export default function ProjectForm({ initialValues = EMPTY_PROJECT, onSubmit, submitLabel = 'Save', onCancel }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const [previewFailedFor, setPreviewFailedFor] = useState('')

  const inputClass = (name) =>
    `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${
      errors[name] && touched[name]
        ? 'border-rose-300 bg-rose-50/40 focus:border-rose-400 focus:ring-rose-100'
        : 'border-slate-200 focus:border-blue-400 focus:ring-blue-100'
    }`

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    // Restricted fields drop characters that aren't allowed (e.g. numbers in Project Name)
    const next = { ...values, [name]: type === 'checkbox' ? checked : filterInput(name, value) }
    setValues(next)
    if (touched[name]) setErrors(validateProject(next))
  }

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }))
    setErrors(validateProject(values))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validation = validateProject(values)
    setErrors(validation)
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])))
    if (Object.keys(validation).length > 0) return

    setSubmitting(true)
    try {
      await onSubmit(toPayload(values), () => {
        setValues(EMPTY_PROJECT)
        setTouched({})
        setErrors({})
      })
    } finally {
      setSubmitting(false)
    }
  }

  const err = (name) => (touched[name] ? errors[name] : undefined)
  const errorCount = Object.keys(errors).filter((k) => touched[k]).length

  const heroUrl = values.imgHero.trim()
  const showPreview = heroUrl && !errors.imgHero && previewFailedFor !== heroUrl
  const shortLen = values.shortDescription.trim().length

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {errorCount > 0 && (
        <div role="alert" className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertIcon className="h-5 w-5 shrink-0" />
          Please fix {errorCount} {errorCount === 1 ? 'error' : 'errors'} before submitting.
        </div>
      )}

      <Section icon={InfoIcon} title="Basic Information" description="Name, client and classification of the project">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Project Name" name="projectName" required error={err('projectName')} hint={FIELD_HINTS.projectName}>
            <input id="projectName" name="projectName" value={values.projectName} onChange={handleChange} onBlur={handleBlur} className={inputClass('projectName')} placeholder="e.g. Airport Terminal Expansion" maxLength={100} />
          </Field>
          <Field label="Client Name" name="clientName" required error={err('clientName')} hint={FIELD_HINTS.clientName}>
            <input id="clientName" name="clientName" value={values.clientName} onChange={handleChange} onBlur={handleBlur} className={inputClass('clientName')} placeholder="e.g. ABC Company" maxLength={100} />
          </Field>
          <Field label="Project Type" name="projectType" required error={err('projectType')} hint={FIELD_HINTS.projectType}>
            <input id="projectType" name="projectType" list="project-types" value={values.projectType} onChange={handleChange} onBlur={handleBlur} className={inputClass('projectType')} placeholder="e.g. Web Development" />
            <datalist id="project-types">
              {TYPE_SUGGESTIONS.map((t) => (
                <option key={t} value={t} />
              ))}
            </datalist>
          </Field>
          <Field label="Duration" name="duration" required error={err('duration')} hint={FIELD_HINTS.duration}>
            <input id="duration" name="duration" value={values.duration} onChange={handleChange} onBlur={handleBlur} className={inputClass('duration')} placeholder="e.g. 3 months" maxLength={30} />
          </Field>
        </div>

        <fieldset>
          <legend className="mb-1.5 block text-sm font-medium text-slate-700">
            Status <span className="text-rose-500">*</span>
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {STATUS_OPTIONS.map((s) => (
              <label key={s.value} className="cursor-pointer">
                <input type="radio" name="status" value={s.value} checked={values.status === s.value} onChange={handleChange} className="peer sr-only" />
                <span className={`flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:border-slate-300 peer-focus-visible:ring-4 peer-focus-visible:ring-blue-100 ${STATUS_COLORS[s.value]}`}>
                  {s.label}
                </span>
              </label>
            ))}
          </div>
          {err('status') && <p className="mt-1.5 text-xs font-medium text-rose-600">{err('status')}</p>}
        </fieldset>

        <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3">
          <span>
            <span className="flex items-center gap-1.5 text-sm font-medium text-slate-800">
              <StarIcon className="h-4 w-4 text-amber-500" /> Featured project
            </span>
            <span className="text-xs text-slate-500">Featured projects are highlighted with a badge.</span>
          </span>
          <input type="checkbox" name="isfeatured" checked={values.isfeatured} onChange={handleChange} className="peer sr-only" />
          <span className="relative h-6 w-11 shrink-0 rounded-full bg-slate-300 transition after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:bg-blue-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-blue-100" />
        </label>
      </Section>

      <Section icon={DocIcon} title="Description" description="Tell people what this project is about">
        <Field
          label="Short Description"
          name="shortDescription"
          required
          error={err('shortDescription')}
          hint={<span className={shortLen > 200 ? 'text-rose-500' : ''}>{shortLen}/200 characters</span>}
        >
          <input id="shortDescription" name="shortDescription" value={values.shortDescription} onChange={handleChange} onBlur={handleBlur} className={inputClass('shortDescription')} placeholder="One-line summary of the project" maxLength={200} />
        </Field>
        <Field label="Project Description" name="projectDescription" error={err('projectDescription')} hint="Optional · scope, goals and outcome">
          <textarea id="projectDescription" name="projectDescription" rows={5} value={values.projectDescription} onChange={handleChange} onBlur={handleBlur} className={inputClass('projectDescription')} placeholder="Detailed description of the project" />
        </Field>
      </Section>

      <Section icon={ImageIcon} title="Media" description="Optional images shown on the card and details page">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_12rem]">
          <Field label="Hero Image URL" name="imgHero" error={err('imgHero')} hint="Main image for the project card">
            <input id="imgHero" name="imgHero" value={values.imgHero} onChange={handleChange} onBlur={handleBlur} className={inputClass('imgHero')} placeholder="https://example.com/image.jpg" />
          </Field>
          <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 md:mt-7">
            {showPreview ? (
              <img src={heroUrl} alt="Preview" className="h-full w-full object-cover" onError={() => setPreviewFailedFor(heroUrl)} />
            ) : (
              <span className="flex flex-col items-center gap-1 text-xs text-slate-400">
                <ImageIcon className="h-6 w-6" />
                {heroUrl && previewFailedFor === heroUrl ? 'Image could not load' : 'Preview'}
              </span>
            )}
          </div>
        </div>
        <Field label="Supporting Image URLs" name="supportingImg" error={err('supportingImg')} hint="One URL per line (or comma-separated)">
          <textarea id="supportingImg" name="supportingImg" rows={3} value={values.supportingImg} onChange={handleChange} onBlur={handleBlur} className={inputClass('supportingImg')} placeholder={'https://example.com/1.jpg\nhttps://example.com/2.jpg'} />
        </Field>
      </Section>

      <div className="sticky bottom-0 z-10 -mx-4 flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50/90 px-4 py-4 backdrop-blur sm:mx-0 sm:flex-row sm:justify-end sm:rounded-2xl sm:border sm:bg-white/90 sm:px-6">
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
            Cancel
          </button>
        )}
        <button type="submit" disabled={submitting} className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-500/30 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
          {submitting && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
