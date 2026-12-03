import { createContext, useContext } from 'react'

export const ToastContext = createContext(null)

// Returns show(message, type) where type is 'success' | 'error' | 'info'
export function useToast() {
  return useContext(ToastContext)
}
