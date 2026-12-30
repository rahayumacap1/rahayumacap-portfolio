// Transisi antar section: gelombang berwarna sama dengan section berikutnya.
export default function Wave({ className, flip }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" className={`block h-10 w-full md:h-20 ${flip ? '-scale-x-100' : ''} ${className}`}>
      <path fill="currentColor" d="M0 45C180 95 360 95 600 55S1080-5 1440 40V91H0Z" />
    </svg>
  )
}
