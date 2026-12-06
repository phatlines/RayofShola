import type { RouteRecord } from 'vite-react-ssg'
import Layout from './pages/Layout'
import Home from './pages/Home'
import WorkPage from './pages/WorkPage'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'work', element: <WorkPage /> },
      { path: 'privacy', element: <Privacy /> },
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
