import { Flower2 } from 'lucide-react'
type Props = { title: string; category: string; image?: string }
export default function GalleryCard({ title, category, image }: Props) {
  return <article className="group overflow-hidden rounded-2xl border border-white bg-white p-2 shadow-[0_10px_35px_rgba(28,66,100,.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(28,66,100,.12)]">
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#e5f3fb] via-[#f8fcff] to-[#d6eafa]">{image ? <img src={image} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/> : <div className="text-center text-navy/40"><Flower2 className="mx-auto" size={38} strokeWidth={1}/><p className="mt-3 text-[10px] uppercase tracking-[.2em]">Nuotrauka bus įkelta</p></div>}</div>
    <div className="px-4 py-4"><p className="text-[9px] font-semibold uppercase tracking-[.22em] text-bluegray">{category}</p><h3 className="mt-1 font-display text-2xl text-navy">{title}</h3></div>
  </article>
}
