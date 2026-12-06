import Logo from '../components/Logo'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/#packages', label: 'Packages' },
  { href: '/#faq', label: 'FAQ' },
]

export default function Nav() {
  return (
    <header className="relative z-20 mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-5 pt-5 md:px-10 md:pt-7">
      <a href="/" aria-label="Rayofshola home" className="text-[2.6rem] md:text-5xl">
        <Logo />
      </a>
      <nav aria-label="Main" className="flex items-center gap-1 md:gap-6">
        <ul className="hidden items-center gap-6 font-semibold md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/#book"
          className="rounded-full bg-ink px-5 py-3 font-semibold text-paper transition-transform hover:-translate-y-0.5"
        >
          Book a shoot
        </a>
      </nav>
    </header>
  )
}
