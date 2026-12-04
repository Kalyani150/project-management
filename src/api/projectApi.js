// Same-origin path: proxied to the backend by Vercel (vercel.json) and by Vite in dev (vite.config.js),
// so the browser never makes a cross-origin request. Override with VITE_API_URL if needed.
const BASE_URL = import.meta.env.VITE_API_URL || '/api/projects'

// Shared request helper: parses JSON and turns API / network failures into readable errors.
async function request(url, options = {}) {
  let response
  try {
    response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Network error: unable to reach the server. Please check your connection.')
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    // Some responses may have no JSON body
  }

  if (!response.ok || data?.success === false) {
    const message = data?.message || data?.error || `Request failed with status ${response.status}`
    throw new Error(message)
  }
  return data
}

// 1. GET all projects
export async function getProjects() {
  const data = await request(`${BASE_URL}/getprojects`)
  return data?.projects ?? []
}

// Single project (the API has no "get by id" endpoint, so we look it up from the list)
export async function getProjectById(id) {
  const projects = await getProjects()
  const project = projects.find((p) => p._id === id)
  if (!project) throw new Error('Project not found.')
  return project
}

// 2. PUT update project
export function updateProject(id, project) {
  return request(`${BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(project),
  })
}

// 3. DELETE project
export function deleteProject(id) {
  return request(`${BASE_URL}/${id}`, { method: 'DELETE' })
}

// 4. POST add new project
export function addProject(project) {
  return request(`${BASE_URL}/addprojects`, {
    method: 'POST',
    body: JSON.stringify(project),
  })
}
