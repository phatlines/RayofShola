import type { RouteRecord } from 'vite-react-ssg'
import Layout from './pages/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// /work and /privacy are added in Phase 6.
export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
