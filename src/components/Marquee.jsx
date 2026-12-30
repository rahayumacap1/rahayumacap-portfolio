// Baris berjalan tanpa putus: isi digandakan, salinannya disembunyikan dari pembaca layar.
export default function Marquee({ children, copy, reverse, duration = 40, className = '' }) {
  return (
    <div className={`marquee ${className}`}>
      <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`} style={{ animationDuration: `${duration}s` }}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group marquee-copy" aria-hidden="true">{copy ?? children}</div>
      </div>
    </div>
  )
}
