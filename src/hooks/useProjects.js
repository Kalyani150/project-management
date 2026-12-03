import { useEffect, useState } from 'react'
import { getProjects } from '../api/projectApi.js'

// Loads all projects (newest first) with loading / error / refresh state.
export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    getProjects()
      .then((data) => {
        if (cancelled) return
        data.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        setProjects(data)
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => {
        if (cancelled) return
        setLoading(false)
        setRefreshing(false)
      })
    return () => {
      cancelled = true
    }
  }, [reloadKey])

  // Full reload after an error (shows the loading state)
  const retry = () => {
    setLoading(true)
    setError('')
    setReloadKey((k) => k + 1)
  }

  // Background refresh (keeps current data visible)
  const refresh = () => {
    setRefreshing(true)
    setReloadKey((k) => k + 1)
  }

  return { projects, setProjects, loading, refreshing, error, retry, refresh }
}
