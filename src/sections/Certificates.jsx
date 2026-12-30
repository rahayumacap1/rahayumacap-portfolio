import Title from '../components/Title.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { certificates } from '../data/certificates.js'

export default function Certificates() {
  const empty = certificates.every((c) => !c.name)
  return (
    <section id="certificates" aria-labelledby="certificates-title" className="bg-mist py-20 md:py-28">
      <div className="wrap">
        <Title id="certificates-title">Certificates</Title>
        <p className="mt-3 text-lg text-soft">{empty ? 'Daftar sertifikasi dan pelatihan akan segera ditambahkan.' : 'Sertifikasi dan pelatihan.'}</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal as="li" key={i} delay={i * 0.12} from={{ y: 60, rotate: [-6, 0, 6][i % 3] }}>
              <div className={`ticket flex h-full items-stretch overflow-hidden rounded-2xl bg-white ${c.name ? '' : 'border-2 border-dashed border-blue/50'}`}>
                <span className={`grid w-20 shrink-0 place-items-center text-white ${['bg-blue', 'bg-green', 'bg-ember'][i % 3]}`}><Icon name="file" className="size-8" /></span>
                <div className="p-5">
                  <h3 className="text-xl">{c.name || 'Nama sertifikat'}</h3>
                  <p className="mt-1 text-soft">{c.issuer || 'Lembaga penerbit'}</p>
                  <p className="text-green">{c.year || 'Tahun'}</p>
                  {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="mt-2 inline-block font-bold text-ember underline">Lihat sertifikat</a>}
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
