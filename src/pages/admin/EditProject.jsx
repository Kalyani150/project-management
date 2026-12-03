import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getProjectById, updateProject } from '../../api/projectApi.js'
import ProjectForm from '../../components/ProjectForm.jsx'
import { ArrowLeftIcon } from '../../components/Icons.jsx'
import { fromProject } from '../../utils/projectForm.js'
import { ErrorState, FormSkeleton } from '../../components/Feedback.jsx'
import { useToast } from '../../context/toast.js'

export default function EditProject() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [initialValues, setInitialValues] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    getProjectById(id)
      .then((project) => {
        if (!cancelled) setInitialValues(fromProject(project))
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [id, reloadKey])

  const retry = () => {
    setLoading(true)
    setError('')
    setReloadKey((k) => k + 1)
  }

  const handleSubmit = async (payload) => {
    try {
      await updateProject(id, payload)
      toast(`Project "${payload.projectName}" was updated successfully!`, 'success')
      navigate('/admin/projects')
    } catch (err) {
      toast(`Failed to update project: ${err.message}`, 'error')
    }
  }

  if (loading) return <FormSkeleton />
  if (error)
    return (
      <div className="px-4 py-16">
        <ErrorState message={error} onRetry={retry} />
      </div>
    )

  return (
    <div className="mx-auto max-w-4xl p-6 md:p-10">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600">
        <ArrowLeftIcon className="h-4 w-4" /> Back
      </button>
            <h1 className="mt-4 text-3xl font-bold text-gray-900">Edit Project</h1>
      <p className="mt-1 text-gray-600">Update the project details and save your changes.</p>
      <div className="mt-8">
        <ProjectForm initialValues={initialValues} onSubmit={handleSubmit} submitLabel="Save Changes" onCancel={() => navigate(-1)} />
      </div>
    </div>
  )
}
