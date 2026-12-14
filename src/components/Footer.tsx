import { Link } from 'react-router-dom'
import { MapPin, Phone, Flower2, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'

export default function Footer() {
  return <footer className="bg-[#102e4c] text-white">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
      <div><div className="flex items-center gap-3"><Flower2 size={27} strokeWidth={1.4}/><span className="font-display text-3xl">{site.name}</span></div><p className="mt-4 max-w-sm text-sm leading-7 text-blue-100/70">Gėlės, padedančios tyliai ir pagarbiai išreikšti tai, kam kartais pritrūksta žodžių.</p></div>
      <div><h3 className="text-xs font-semibold uppercase tracking-[.2em] text-blue-200">Navigacija</h3><div className="mt-5 grid gap-3 text-sm text-blue-100/80"><Link to="/" className="hover:text-white">Pradžia</Link><Link to="/apie-mus" className="hover:text-white">Apie mus</Link><Link to="/galerija" className="hover:text-white">Galerija</Link><Link to="/kontaktai" className="hover:text-white">Kontaktai</Link></div></div>
      <div><h3 className="text-xs font-semibold uppercase tracking-[.2em] text-blue-200">Susisiekime</h3><div className="mt-5 grid gap-4 text-sm text-blue-100/80"><a href={`tel:${site.phone}`} className="flex items-center gap-3 hover:text-white"><Phone size={16}/>{site.phoneDisplay}</a><a href="https://www.google.com/maps/search/?api=1&query=Skongalio+g.+1A+Kedainiai" target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-white"><MapPin size={16} className="mt-0.5 shrink-0"/><span>{site.address}<br/>{site.city}</span><ArrowUpRight size={13}/></a></div></div>
    </div>
    <div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-blue-100/50 sm:flex-row sm:items-center sm:justify-between lg:px-8"><span>© {new Date().getFullYear()} {site.name}. Visos teisės saugomos.</span><span>Sukurta su pagarba ir rūpesčiu.</span></div></div>
  </footer>
}
