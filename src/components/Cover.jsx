import Art from './Art.jsx'

// Sampul untuk panel proyek: kolase screenshot yang bergeser saat disorot.
export default function Cover({ project }) {
  if (!project.cover) {
    return (
      <div className="relative h-full overflow-hidden">
        <Art id={project.id} />
        <span className="absolute right-3 bottom-3 rounded-full bg-white px-3 py-0.5 text-xs text-ink">Ilustrasi</span>
      </div>
    )
  }
  const images = project.galleries[0].images
  const extra = images.map((i) => i.src).filter((s) => s !== project.cover)
  const portrait = project.id === 'enenik'
  const shot = (src, cls, alt = '') => <img src={src} alt={alt} loading="lazy" decoding="async" className={`absolute rounded-xl border-4 border-white object-cover object-top shadow-xl shadow-ink/30 transition-transform duration-500 ${cls}`} />
  return (
    <div className="relative h-full overflow-hidden">
      {portrait ? (
        <>
          {shot(extra[0], 'top-[14%] left-[6%] h-[72%] w-[36%] -rotate-6 group-hover:-rotate-12 group-hover:-translate-x-2')}
          {shot(extra[2], 'top-[14%] right-[6%] h-[72%] w-[36%] rotate-6 group-hover:rotate-12 group-hover:translate-x-2')}
          {shot(project.cover, 'top-[8%] left-[30%] h-[84%] w-[40%] group-hover:scale-105', `Sampul proyek ${project.title}`)}
        </>
      ) : (
        <>
          {shot(extra[1], 'top-[8%] left-[6%] aspect-[7/5] w-[62%] -rotate-6 group-hover:-rotate-9 group-hover:-translate-y-2')}
          {shot(extra[3], 'right-[5%] bottom-[7%] aspect-[7/5] w-[58%] rotate-5 group-hover:rotate-9 group-hover:translate-y-2')}
          {shot(project.cover, 'top-[22%] left-[14%] aspect-[7/5] w-[72%] group-hover:scale-105', `Sampul proyek ${project.title}`)}
        </>
      )}
    </div>
  )
}
