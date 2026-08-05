import { useState, useEffect, useCallback, createContext, useContext, type ReactNode } from 'react'

interface RouterContextType {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextType>({ path: '/', navigate: () => {} })

function getHashPath(): string {
  const hash = window.location.hash.slice(1) || '/'
  return hash.split('?')[0]
}

export function HashRouter({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(getHashPath())

  useEffect(() => {
    const onHashChange = () => setPath(getHashPath())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((to: string) => {
    window.location.hash = to
    setPath(to)
  }, [])

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function useRouter() {
  return useContext(RouterContext)
}

export function useLocation() {
  const { path } = useRouter()
  return { pathname: path }
}

export function Routes({ children }: { children: ReactNode }) {
  const { path } = useRouter()
  const routes: { path: string; element: ReactNode }[] = []

  const childArr = Array.isArray(children) ? children : [children]
  childArr.forEach((child) => {
    if (child && typeof child === 'object' && 'props' in child) {
      const props = (child as { props: { path?: string; element?: ReactNode } }).props
      if (props.path && props.element !== undefined) {
        routes.push({ path: props.path, element: props.element })
      }
    }
  })

  for (const route of routes) {
    if (route.path === path || (route.path === '/' && (path === '' || path === '/'))) {
      return <>{route.element}</>
    }
  }

  if (routes.length > 0) {
    return <>{routes[0].element}</>
  }
  return null
}

export function Route({ path: _p, element: _e }: { path: string; element: ReactNode }) {
  return null
}

export function Link({
  to,
  children,
  className,
  onClick,
}: {
  to: string
  children: ReactNode
  className?: string
  onClick?: () => void
}) {
  const { navigate } = useRouter()

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    navigate(to)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    onClick?.()
  }

  return (
    <a href={`#${to}`} className={className} onClick={handleClick}>
      {children}
    </a>
  )
}
