import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Flower2, Phone } from 'lucide-react'
import { site } from '../data/site'

const links = [
  { to: '/', label: 'Pradžia' },
  { to: '/apie-mus', label: 'Apie mus' },
  { to: '/galerija', label: 'Galerija' },
  { to: '/kontaktai', label: 'Kontaktai' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white"><Flower2 size={22} strokeWidth={1.5} /></span>
          <span><span className="block font-display text-2xl font-semibold leading-none text-navy">Dangiškos Gėlės</span><span className="mt-1 block text-[9px] uppercase tracking-[.25em] text-bluegray">Pagarba, išreikšta gėlėmis</span></span>
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `text-sm transition hover:text-navy ${isActive ? 'font-semibold text-navy' : 'text-slate-500'}`}>{link.label}</NavLink>)}
        </nav>
        <a href={`tel:${site.phone}`} className="hidden items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-medium text-white transition hover:bg-[#244f78] md:flex"><Phone size={15} />{site.phoneDisplay}</a>
        <button className="rounded-lg p-2 text-navy md:hidden" onClick={() => setOpen(!open)} aria-label="Atidaryti meniu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="border-t border-slate-100 bg-white px-5 py-3 md:hidden">{links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block rounded-lg px-3 py-3 text-sm ${isActive ? 'bg-skywash font-semibold text-navy' : 'text-slate-600'}`}>{link.label}</NavLink>)}<a href={`tel:${site.phone}`} className="mt-2 flex items-center gap-2 rounded-lg bg-navy px-3 py-3 text-sm text-white"><Phone size={15}/>{site.phoneDisplay}</a></nav>}
    </header>
  )
}
