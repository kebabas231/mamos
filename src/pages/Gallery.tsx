import { useState } from 'react'
import PageIntro from '../components/PageIntro'
import GalleryCard from '../components/GalleryCard'
import { galleryItems } from '../data/site'

export default function Gallery() {
  const [filter, setFilter] = useState('Visi darbai')
  const filters = ['Visi darbai', 'Vainikai', 'Puokštės', 'Kompozicijos', 'Individualūs']
  const items = galleryItems.filter(item => filter === 'Visi darbai' || item.category === filter)
  return <><PageIntro eyebrow="Mūsų kūryba" title="Darbų galerija" description="Kiekviena kompozicija – individualus darbas, kuriame susitinka gėlės, pagarba ir kruopštumas."/>
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8"><div className="flex flex-wrap justify-center gap-2">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={`rounded-full px-5 py-3 text-xs font-medium transition ${filter===f?'bg-navy text-white':'border border-navy/15 bg-white text-navy hover:bg-skywash'}`}>{f}</button>)}</div><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(item=><GalleryCard key={item.title} {...item}/>)}</div><div className="mt-12 rounded-2xl border border-dashed border-bluegray/40 bg-white/70 px-6 py-10 text-center"><p className="font-display text-3xl text-navy">Galerija pildoma</p><p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-500">Tikros atliktų darbų nuotraukos bus įkeltos vėliau. Jas galėsite pridėti į /public/images aplanką ir įrašyti į galerijos duomenų failą.</p></div></section>
  </>
}
