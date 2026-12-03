import { addProject } from '../api/projectApi.js'
import { useToast } from '../context/toast.js'
import ProjectForm from './ProjectForm.jsx'
import { XIcon } from './Icons.jsx'

// Pop-up "Add New Project" form: validates, POSTs to the API and shows success / error messages.
export default function AddProjectModal({ open, onClose, onAdded }) {
  const toast = useToast()
  if (!open) return null

  const handleSubmit = async (payload, resetForm) => {
    try {
      await addProject(payload)
      toast(`Project "${payload.projectName}" was added successfully!`, 'success')
      resetForm()
      onClose()
      onAdded?.()
    } catch (err) {
      toast(`Failed to add project: ${err.message}`, 'error')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:p-8">
      <div className="w-full max-w-3xl rounded-2xl bg-gray-50 shadow-2xl">
        <div className="flex items-center justify-between rounded-t-2xl border-b border-gray-200 bg-white px-6 py-5">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Add New Project</h2>
            <p className="text-sm text-gray-500">Fields marked with * are required.</p>
          </div>
          <button onClick={onClose} aria-label="Close form" className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800">
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="p-4 sm:p-6">
          <ProjectForm onSubmit={handleSubmit} submitLabel="Add Project" onCancel={onClose} />
        </div>
      </div>
    </div>
  )
}
