import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="px-4 py-24 text-center">
      <p className="text-8xl font-bold text-blue-600">404</p>
      <p className="mt-4 text-lg text-slate-600">This page does not exist.</p>
      <Link to="/" className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
        Go to projects
      </Link>
    </div>
  )
}
