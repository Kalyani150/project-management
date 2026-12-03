// Form defaults, validation rules and API <-> form conversions for projects.

export const EMPTY_PROJECT = {
  projectName: '',
  clientName: '',
  duration: '',
  projectType: '',
  status: 'in-progress',
  isfeatured: false,
  shortDescription: '',
  projectDescription: '',
  imgHero: '',
  supportingImg: '',
}

export const STATUS_OPTIONS = [
  { value: 'in-progress', label: 'In Progress' },
  { value: 'on-hold', label: 'On Hold' },
  { value: 'completed', label: 'Completed' },
]
export const TYPE_SUGGESTIONS = ['Web Development', 'Mobile App', 'pms', 'epc', 'epcm']

// Characters each text field accepts while typing (anything else is ignored).
// Fields not listed here (descriptions, image URLs) accept any text.
export const FIELD_FILTERS = {
  projectName: /[^A-Za-z &'.,()-]/g, // letters, spaces and & ' . , ( ) -
  clientName: /[^A-Za-z &'.,-]/g, // letters, spaces and & ' . , -
  projectType: /[^A-Za-z &/-]/g, // letters, spaces and & / -
  duration: /[^A-Za-z0-9 -]/g, // letters, numbers, spaces and -  (e.g. "3 months", "2022")
}

// Hint shown under each restricted field
export const FIELD_HINTS = {
  projectName: 'Letters only (no numbers or special characters)',
  clientName: 'Letters only (no numbers or special characters)',
  projectType: 'Letters only — pick a suggestion or type your own',
  duration: 'e.g. "3 months", "1 year" or "2022"',
}

export function filterInput(name, value) {
  const pattern = FIELD_FILTERS[name]
  return pattern ? value.replace(pattern, '') : value
}

const LETTERS_ONLY = /^[A-Za-z &'.,()/-]+$/
const hasLetter = /[A-Za-z]/

const isValidUrl = (value) => {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

// Returns an object of { fieldName: errorMessage } — empty object means valid.
export function validateProject(values) {
  const errors = {}
  const name = values.projectName.trim()
  const client = values.clientName.trim()

  if (!name) errors.projectName = 'Project name is required.'
  else if (!LETTERS_ONLY.test(name) || !hasLetter.test(name)) errors.projectName = 'Project name can contain letters only (no numbers).'
  else if (name.length < 3) errors.projectName = 'Project name must be at least 3 characters.'
  else if (name.length > 100) errors.projectName = 'Project name must be under 100 characters.'

  if (!client) errors.clientName = 'Client name is required.'
  else if (!LETTERS_ONLY.test(client) || !hasLetter.test(client)) errors.clientName = 'Client name can contain letters only (no numbers).'
  else if (client.length < 2) errors.clientName = 'Client name must be at least 2 characters.'

  const duration = values.duration.trim()
  if (!duration) errors.duration = 'Duration is required (e.g. "3 months" or "2022").'
  else if (!/^[A-Za-z0-9 -]+$/.test(duration)) errors.duration = 'Duration can contain only letters, numbers and spaces.'
  else if (!/[0-9]/.test(duration)) errors.duration = 'Duration must include a number (e.g. "3 months" or "2022").'

  const type = values.projectType.trim()
  if (!type) errors.projectType = 'Project type is required.'
  else if (!LETTERS_ONLY.test(type) || !hasLetter.test(type)) errors.projectType = 'Project type can contain letters only (no numbers).'

  if (!STATUS_OPTIONS.some((s) => s.value === values.status)) errors.status = 'Please select a valid status.'

  const short = values.shortDescription.trim()
  if (!short) errors.shortDescription = 'Short description is required.'
  else if (short.length < 10) errors.shortDescription = 'Short description must be at least 10 characters.'
  else if (short.length > 200) errors.shortDescription = 'Short description must be under 200 characters.'

  const desc = values.projectDescription.trim()
  if (desc && desc.length < 20) errors.projectDescription = 'Description must be at least 20 characters if provided.'

  if (values.imgHero.trim() && !isValidUrl(values.imgHero.trim())) errors.imgHero = 'Please enter a valid image URL (http/https).'

  const extra = values.supportingImg
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean)
  if (extra.some((u) => !isValidUrl(u))) errors.supportingImg = 'Every supporting image must be a valid URL.'

  return errors
}

// Converts form values into the payload shape the API expects.
export function toPayload(values) {
  return {
    projectName: values.projectName.trim(),
    clientName: values.clientName.trim(),
    duration: values.duration.trim(),
    projectType: values.projectType.trim(),
    status: values.status,
    isfeatured: values.isfeatured,
    shortDescription: values.shortDescription.trim(),
    projectDescription: values.projectDescription.trim(),
    imgHero: values.imgHero.trim(),
    supportingImg: values.supportingImg
      .split(/[\n,]/)
      .map((s) => s.trim())
      .filter(Boolean),
  }
}

// Converts an API project into form values.
export function fromProject(project) {
  return {
    ...EMPTY_PROJECT,
    ...Object.fromEntries(Object.keys(EMPTY_PROJECT).map((k) => [k, project[k] ?? EMPTY_PROJECT[k]])),
    isfeatured: Boolean(project.isfeatured),
    supportingImg: Array.isArray(project.supportingImg) ? project.supportingImg.join('\n') : '',
  }
}
