type Props = { eyebrow: string; title: string; description: string }
export default function PageIntro({ eyebrow, title, description }: Props) {
  return <section className="border-b border-white/70 bg-gradient-to-br from-[#e7f5fc] via-[#f5fbff] to-[#d9edfa] px-5 py-16 text-center sm:py-20"><p className="text-[10px] font-semibold uppercase tracking-[.28em] text-bluegray">{eyebrow}</p><h1 className="mt-4 font-display text-5xl font-medium text-navy sm:text-6xl">{title}</h1><p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600">{description}</p><div className="mx-auto mt-7 h-px w-16 bg-bluegray/60"/></section>
}
