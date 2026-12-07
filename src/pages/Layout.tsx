import { Outlet } from 'react-router-dom'
import { useSmoothScroll } from '../motion/lenis'
import { useScrollMemory } from '../motion/scrollMemory'

export default function Layout() {
  useSmoothScroll()
  useScrollMemory()
  return <Outlet />
}
