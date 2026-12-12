import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Download, IndianRupee, MapPin, Building2, Trees } from 'lucide-react';
import sportsEntry from '../assets/pdf-projects/sports-cantt-entry.jpg';
import sportsEntrance from '../assets/pdf-projects/sports-cantt-grand-entrance.jpg';
import sportsComplex from '../assets/pdf-projects/sports-cantt-sports-complex.jpg';
import sportsClubhouse from '../assets/pdf-projects/sports-cantt-clubhouse.jpg';

const facilities = [
  'Cricket ground with 200 m, five-lane running track',
  'Badminton, basketball, squash, table tennis and pickleball',
  'All-weather 25 m x 12.5 m swimming pool',
  '25 m shooting room and boxing room',
  'Sports cafe, dining, snooker, card room and private boxes',
  'Banquet hall with indoor and outdoor event areas',
];

export default function SportsCentreProjectPage({ onOpenContact }) {
  const photos = [
    [sportsEntry, 'Arrival plaza and club entry', 'A grand entrance with fountain, drop-off plaza, parking and landscaped edges.'],
    [sportsEntrance, 'Grand entrance view', 'The clubhouse presents a contemporary glazed facade and striking truss roof.'],
    [sportsComplex, 'Sports complex', 'Indoor and outdoor courts are organized around clear circulation and spectator seating.'],
    [sportsClubhouse, 'Clubhouse', 'A social and hospitality hub with pool, dining, terrace and event spaces.'],
  ];

  return (
    <main className="bg-[#F7F6F2] pb-20 text-[#0B0F17] md:pb-28">
      <section className="border-b border-[#E2DFD7] pt-28 md:pt-32">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <Link to="/work" className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#5A606D] uppercase hover:text-[#8E6234]">
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>
          <div className="grid items-end gap-8 pb-10 md:grid-cols-[1fr_auto] md:pb-14">
            <div>
              <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">03 / Sports & Recreation</p>
              <h1 className="max-w-5xl font-display text-[clamp(2.7rem,6vw,6.2rem)] leading-[0.92] tracking-[-0.055em]">
                Sports Centre<span className="block text-[#8E6234]">Cantt, Lucknow</span>
              </h1>
            </div>
            <a href="/pdf/Sports-Centre-Cantt-Lucknow-compressed.pdf" download className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D8D6D1] bg-white px-5 py-3 font-mono text-[11px] tracking-[0.12em] uppercase hover:border-[#B4834E] hover:bg-[#B4834E] hover:text-white">
              <Download className="h-4 w-4" /> Download PDF
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 pt-7 md:px-10 md:pt-10">
        <div className="grid overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white lg:grid-cols-[1.55fr_0.45fr]">
          <div className="aspect-[16/10] overflow-hidden bg-[#E4E1D9]"><img src={sportsEntry} alt="Sports Centre arrival plaza" className="h-full w-full object-cover" /></div>
          <div className="grid grid-cols-2 border-t border-[#E2DFD7] lg:grid-cols-1 lg:border-t-0 lg:border-l">
            {[['Authority', 'Lucknow Cantonment'], ['Location', 'Cantt, Lucknow'], ['Site Area', '16,324.26 sq.m / 4.03 acre'], ['Status', 'Concept Proposal']].map(([label, value]) => (
              <div key={label} className="border-r border-b border-[#E2DFD7] p-5 last:border-b-0 md:p-7 lg:border-r-0">
                <p className="font-mono text-[9px] tracking-[0.14em] text-[#8E6234] uppercase">{label}</p>
                <p className="mt-2 text-sm font-medium leading-snug md:text-base">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">Project Brief</p>
          <div>
            <h2 className="max-w-4xl font-display text-3xl leading-[1.12] tracking-[-0.025em] md:text-5xl">A complete destination for sport, wellness, dining, and community events.</h2>
            <p className="mt-6 max-w-3xl text-base leading-7 text-[#5A606D] md:text-lg">The proposal brings a full-size cricket ground, multi-sport complex, clubhouse and landscaped public realm together on a 4.03-acre cantonment site. Contemporary architecture and active frontages create a welcoming civic sports destination.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E2DFD7] bg-white">
        <div className="mx-auto grid max-w-[1380px] divide-y divide-[#E2DFD7] px-5 md:grid-cols-4 md:divide-x md:divide-y-0 md:px-10">
          {[
            [MapPin, '4.03 acre', 'Total site area'],
            [Building2, 'G+2', 'Clubhouse and sports complex'],
            [Trees, '200 m', 'Five-lane running track'],
            [IndianRupee, 'Multi-use', 'Sports and event facilities'],
          ].map(([Icon, value, label]) => (
            <div key={label} className="flex items-center gap-4 py-7 md:px-7 md:first:pl-0">
              <Icon className="h-5 w-5 shrink-0 text-[#8E6234]" />
              <div><p className="font-display text-xl md:text-2xl">{value}</p><p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-[#5A606D] uppercase">{label}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
        <div className="mb-10 border-b border-[#E2DFD7] pb-5">
          <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">Four Project Views</p>
          <h2 className="font-display text-3xl md:text-5xl">Architecture and sports planning</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {photos.map(([image, title, caption]) => (
            <figure key={title} className="group overflow-hidden rounded-xl border border-[#E2DFD7] bg-white">
              <div className="aspect-[16/10] overflow-hidden"><img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></div>
              <figcaption className="p-5"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 text-sm leading-6 text-[#5A606D]">{caption}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-y border-[#E2DFD7] bg-white">
        <div className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
          <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">Programme</p>
          <h2 className="font-display text-3xl md:text-5xl">Facilities included</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[#E2DFD7] bg-[#E2DFD7] md:grid-cols-2">
            {facilities.map((facility, index) => (
              <div key={facility} className="flex gap-4 bg-[#F7F6F2] p-5 md:p-7">
                <span className="font-mono text-[10px] text-[#8E6234]">{String(index + 1).padStart(2, '0')}</span>
                <p className="text-sm leading-relaxed md:text-base">{facility}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#B4834E] p-7 text-white md:flex-row md:items-end md:p-10">
          <div><p className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/75">Sports & Community Project</p><h2 className="mt-3 max-w-2xl font-display text-3xl md:text-5xl">Plan a high-performance sports or recreation campus.</h2></div>
          <button type="button" onClick={onOpenContact} className="inline-flex items-center gap-2 rounded-full bg-[#0B0F17] px-6 py-3.5 font-mono text-xs tracking-[0.12em] uppercase">Start a conversation<ArrowUpRight className="h-4 w-4" /></button>
        </div>
      </section>
    </main>
  );
}
