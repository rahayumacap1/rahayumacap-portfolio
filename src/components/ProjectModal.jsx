import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'

export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null)
  const [zoom, setZoom] = useState(null)

  useEffect(() => { ref.current.showModal() }, [])

  return (
    <dialog ref={ref} data-lenis-prevent aria-labelledby="modal-title" onClose={onClose}
      onCancel={(e) => { if (zoom) { e.preventDefault(); setZoom(null) } }}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      className="max-h-[90dvh] w-[min(56rem,94vw)] rounded-3xl bg-white p-0 text-ink">
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-sky bg-white px-6 py-5 sm:px-8">
        <div>
          <p className="text-sm font-bold text-green">{project.category}, {project.year}</p>
          <h3 id="modal-title" className="mt-1 text-2xl">{project.title}</h3>
        </div>
        <button type="button" onClick={() => (zoom ? setZoom(null) : ref.current.close())} aria-label={zoom ? 'Kembali ke detail' : 'Tutup'}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-mist hover:bg-ember hover:text-white">
          <Icon name="close" />
        </button>
      </div>

      {zoom && (
        <figure className="p-4 sm:p-8">
          <img src={zoom.src} alt={zoom.alt} className="mx-auto max-h-[65dvh] w-full object-contain" />
          <figcaption className="mt-3 text-center text-soft">{zoom.alt}</figcaption>
        </figure>
      )}

      <div hidden={!!zoom} className="space-y-6 p-6 sm:p-8">
        {project.dummy && <p className="rounded-xl bg-mist p-3 text-ember">Ini proyek latihan (dummy), bukan proyek untuk klien.</p>}
        {project.description.map((p) => <p key={p}>{p}</p>)}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h4 className="mb-2 text-lg">Ruang lingkup</h4>
            <ul className="list-disc pl-5 marker:text-orange">{project.scope.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h4 className="mb-2 text-lg">Teknologi</h4>
            {project.tools.length
              ? <ul className="flex flex-wrap gap-2">{project.tools.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
              : <p className="text-soft">Belum dicantumkan.</p>}
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {project.links.length
            ? project.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="btn btn-line">{l.label}</a>)
            : <p className="text-soft">Tautan proyek belum tersedia.</p>}
        </div>
        {project.galleries.map((g) => (
          <div key={g.title}>
            <h4 className="mb-3 text-lg">{g.title}</h4>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {g.images.map((img) => (
                <li key={img.src}>
                  <button type="button" aria-label={`Perbesar: ${img.alt}`}
                    onClick={() => { setZoom(img); ref.current.scrollTop = 0 }}
                    className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-sky bg-mist hover:border-blue">
                    <img src={img.src} alt={img.alt} loading="lazy" className="h-40 w-full object-contain" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </dialog>
  )
}
