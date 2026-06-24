import { marqueeRows } from '../data/site'

// Repeat an even number of times so the track is two identical halves (the -50%
// loop is seamless) AND each half is wider than any viewport (never shows a gap).
const REPEAT = 4

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const track = Array.from({ length: REPEAT }, () => items).flat()
  return (
    <div className={reverse ? 'marquee rev' : 'marquee'}>
      {track.map((name, i) => (
        <span className="logo-chip" key={i}>
          <span className="dot" />
          {name}
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <section className="marquee-wrap" aria-label="Clientes">
      <p className="marquee-lead" data-reveal>
        Negocios de servicios que ya venden con Ventaplay
      </p>
      <div className="marquee-mask">
        <Row items={marqueeRows[0]} />
        <Row items={marqueeRows[1]} reverse />
      </div>
    </section>
  )
}
