import Marquee from './Marquee.jsx'

const rows = [
  [['bocahcare', 'bocah-3'], ['omahcake', 'omah-1'], ['ppdb', 'ppdb-1'], ['bocahcare', 'bocah-1'], ['omahcake', 'omah-4'], ['ppdb', 'ppdb-4'], ['bocahcare', 'bocah-2'], ['omahcake', 'omah-8']],
  [['enenik', 'enenik-1'], ['enenik', 'enenik-7'], ['enenik', 'enenik-3'], ['enenik', 'enenik-6'], ['enenik', 'enenik-5'], ['enenik', 'enenik-4'], ['enenik', 'enenik-2'], ['enenik', 'enenik-8']],
]

// Galeri karya berjalan. Klik gambar untuk membuka detail proyeknya.
export default function Showcase({ projects, onOpen }) {
  const tiles = (row, size, clone) => row.map(([id, img]) => {
    const title = projects.find((p) => p.id === id).title
    return (
      <button key={img} type="button" tabIndex={clone ? -1 : 0} onClick={() => onOpen(id)} aria-label={`Buka proyek ${title}`}
        className={`shrink-0 cursor-pointer overflow-hidden rounded-2xl border-4 border-white bg-white shadow-md shadow-sky transition duration-300 hover:scale-105 hover:border-orange ${size}`}>
        <img src={`images/${img}.webp`} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
      </button>
    )
  })
  return (
    <div className="relative left-1/2 mb-14 w-screen -translate-x-1/2 overflow-hidden bg-mist py-6" data-cursor="Buka">
      <Marquee duration={50} copy={tiles(rows[0], 'h-40 w-56', true)}>{tiles(rows[0], 'h-40 w-56')}</Marquee>
      <Marquee duration={58} reverse className="mt-4" copy={tiles(rows[1], 'h-48 w-36', true)}>{tiles(rows[1], 'h-48 w-36')}</Marquee>
    </div>
  )
}
