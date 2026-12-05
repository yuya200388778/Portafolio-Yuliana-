import { createContext, useEffect, useReducer, useState } from 'react'

export const CatalogContext = createContext(null)
export const emptyFilters = { category: '', technology: '' }

function reducer(state, action) {
  switch (action.type) {
    case 'filter':
      return { filters: action.filters, page: 1 }
    case 'page':
      return { ...state, page: action.page }
    default:
      return state
  }
}

export function CatalogProvider({ children }) {
  const [catalog, setCatalog] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [error, setError] = useState(false)
  const [state, dispatch] = useReducer(reducer, { filters: emptyFilters, page: 1 })
  useEffect(() => {
    let active = true
    setError(false)
    import('../data/projects').then(module => {
      if (active) setCatalog(module)
    }).catch(() => { if (active) setError(true) })
    return () => { active = false }
  }, [attempt])

  return <CatalogContext.Provider value={{ catalog, error, retry: () => setAttempt(n => n + 1), state, dispatch }}>
    {children}
  </CatalogContext.Provider>
}
