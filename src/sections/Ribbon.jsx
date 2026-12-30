import Marquee from '../components/Marquee.jsx'
import { hardSkills, toolGroups } from '../data/skills.js'

const tools = toolGroups.flatMap((g) => g.tools)
const items = (list) => list.map((t) => (
  <span key={t} className="flex items-center gap-6 whitespace-nowrap">{t}<span className="size-2.5 rotate-45 bg-orange" /></span>
))

export default function Ribbon() {
  return (
    <div className="overflow-hidden bg-white py-10" aria-label="Ringkasan keahlian dan tools" role="group">
      <div className="-mx-4 -rotate-2">
        <Marquee duration={38} className="bg-blue py-3 font-head text-2xl text-white">{items(hardSkills)}</Marquee>
      </div>
      <div className="-mx-4 -mt-2 rotate-1">
        <Marquee duration={46} reverse className="bg-green py-3 font-head text-xl text-white">{items(tools)}</Marquee>
      </div>
    </div>
  )
}
