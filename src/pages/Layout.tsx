import { Outlet } from 'react-router-dom'
import { useSmoothScroll } from '../motion/lenis'

export default function Layout() {
  useSmoothScroll()
  return <Outlet />
}
