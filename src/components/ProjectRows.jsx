import Art from './Art.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

// Proyek tanpa gambar asli: daftar ringkas dengan ilustrasi yang membesar saat disorot.
export default function ProjectRows({ items, onOpen }) {
  return (
    <ul className="border-t-2 border-ink">
      {items.map((p) => (
        <Reveal as="li" key={p.id} className="border-b-2 border-ink">
          <button type="button" onClick={() => onOpen(p.id)} aria-haspopup="dialog" data-cursor="Buka"
            className="group flex w-full cursor-pointer flex-col gap-4 py-5 text-left transition-colors hover:bg-mist sm:flex-row sm:items-center sm:gap-7 sm:px-4">
            <span className="relative block h-32 w-full shrink-0 overflow-hidden rounded-2xl transition-all duration-500 sm:h-24 sm:w-40 sm:group-hover:h-36 sm:group-hover:w-64">
              <Art id={p.id} />
              <span className="absolute right-2 bottom-2 rounded-full bg-white px-2 text-xs">Ilustrasi</span>
            </span>
            <span className="flex-1">
              <span className="block text-sm font-bold text-green">{p.category}, {p.year}{p.dummy && ', proyek latihan (dummy)'}</span>
              <span className="mt-1 block font-head text-2xl font-bold sm:text-3xl">{p.title}</span>
              <span className="mt-1 block text-soft">{p.summary}</span>
            </span>
            <span className="grid size-14 shrink-0 place-items-center self-end rounded-full bg-ink text-white transition duration-300 group-hover:rotate-45 group-hover:bg-ember sm:self-center"><Icon name="arrow" className="size-6" /></span>
          </button>
        </Reveal>
      ))}
    </ul>
  )
}
