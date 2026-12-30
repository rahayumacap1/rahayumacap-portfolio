// Ilustrasi bergerak untuk proyek yang belum punya gambar asli (bukan hasil karya proyek).
const c = { blue: '#1e4fc2', sky: '#dce8ff', green: '#0b7a54', leaf: '#35b386', orange: '#f26a1b', ink: '#0e2358' }

const scenes = {
  pameran: (
    <>
      {[[50, 40, c.blue], [145, 25, c.green], [240, 45, c.ink]].map(([x, y, col], i) => (
        <g key={x} className="art-float" style={{ animationDelay: `${-i * 1.3}s` }}>
          <rect x={x} y={y} width="70" height="90" rx="6" fill="white" stroke={col} strokeWidth="5" />
          <circle cx={x + 48} cy={y + 28} r="10" fill={c.orange} />
          <path d={`M${x + 8} ${y + 78}l20-30 14 18 8-10 14 22z`} fill={c.leaf} />
        </g>
      ))}
    </>
  ),
  kedai: (
    <>
      <rect x="58" y="24" width="100" height="134" rx="10" fill="white" />
      <rect x="74" y="40" width="68" height="10" rx="5" fill={c.green} />
      {[66, 86, 106, 126].map((y, i) => (
        <g key={y} className="art-grow" style={{ animationDelay: `${i * 0.25}s` }}>
          <rect x="74" y={y} width="46" height="7" rx="3.5" fill={c.blue} />
          <circle cx="137" cy={y + 3.5} r="5" fill={c.orange} />
        </g>
      ))}
      <path d="M200 98h68v28a26 26 0 0 1-26 26h-16a26 26 0 0 1-26-26z" fill={c.blue} />
      <path d="M268 106a16 16 0 0 1 0 32" fill="none" stroke={c.blue} strokeWidth="8" />
      {[214, 234, 254].map((x, i) => (
        <path key={x} className="art-steam" style={{ animationDelay: `${i * 0.5}s` }} d={`M${x} 88c-10-12 10-18 0-32`} fill="none" stroke={c.green} strokeWidth="6" strokeLinecap="round" />
      ))}
    </>
  ),
  sijokie: (
    <>
      <rect x="128" y="14" width="104" height="172" rx="18" fill={c.ink} />
      <svg x="136" y="28" width="88" height="140" viewBox="0 0 88 140">
        <rect width="88" height="140" fill="white" />
        <g className="art-feed">
          {[c.blue, c.green, c.orange, c.blue, c.green, c.orange].map((col, i) => (
            <rect key={i} x="6" y={6 + i * 50} width="76" height="44" rx="6" fill={col} />
          ))}
        </g>
      </svg>
      {[[88, 60], [266, 44], [262, 128]].map(([x, y], i) => (
        <g key={x} className="art-float" style={{ animationDelay: `${-i}s` }}>
          <circle cx={x} cy={y} r="19" fill="white" />
          <path d={`M${x} ${y + 9}l-9-9a6 6 0 0 1 9-8 6 6 0 0 1 9 8z`} fill={c.orange} />
        </g>
      ))}
    </>
  ),
  grafis: (
    <>
      <g className="art-float"><rect x="52" y="34" width="86" height="120" rx="10" fill="white" /><circle cx="95" cy="80" r="21" fill={c.blue} /><rect x="70" y="112" width="50" height="8" rx="4" fill={c.ink} /><rect x="78" y="128" width="34" height="7" rx="3.5" fill={c.leaf} /></g>
      <g className="art-float" style={{ animationDelay: '-2s' }}><rect x="170" y="24" width="112" height="146" rx="8" fill={c.blue} /><circle className="art-spin" cx="226" cy="78" r="32" fill="none" stroke={c.orange} strokeWidth="12" strokeDasharray="60 20" /><rect x="188" y="128" width="76" height="10" rx="5" fill="white" /><rect x="200" y="146" width="52" height="8" rx="4" fill={c.leaf} /></g>
    </>
  ),
}

export default function Art({ id }) {
  return (
    <svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <rect width="360" height="200" fill={c.sky} />
      <circle className="art-float" cx="24" cy="180" r="56" fill={c.leaf} opacity=".55" />
      <circle className="art-float" style={{ animationDelay: '-3s' }} cx="345" cy="16" r="46" fill={c.blue} opacity=".25" />
      {scenes[id]}
    </svg>
  )
}
