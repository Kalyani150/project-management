import { Link } from 'react-router-dom'

const HIGHLIGHTS = [
  { value: '40+', label: 'Years of Experience' },
  { value: '160+', label: 'Active Projects' },
  { value: '7', label: 'Major Sectors' },
  { value: 'PAN', label: 'India Presence' },
]

const STRENGTHS = [
  'Innovation-driven engineering solutions',
  'Highly skilled technical workforce',
  'Experience across diversified infrastructure sectors',
  'Focus on engineering and execution excellence',
  'Capability to execute large-scale projects',
]

const EXPERTISE = [
  { title: 'Buildings', description: 'Industrial, commercial, residential, healthcare, educational and large-scale building projects.' },
  { title: 'Water & Environment', description: 'Water supply, drainage, wastewater and environmental infrastructure solutions.' },
  { title: 'Transportation', description: 'Roads, highways and major transportation infrastructure connecting communities.' },
  { title: 'Railways', description: 'Railway infrastructure, freight corridors and private railway siding projects.' },
  { title: 'Irrigation', description: 'Large-scale irrigation infrastructure supporting agriculture and water management.' },
  { title: 'Mining', description: 'Mining, overburden removal, extraction and transportation infrastructure.' },
  { title: 'Electrical (T&D)', description: 'Transmission, distribution, substations and electrical infrastructure projects.' },
]

const PROCESS = [
  { step: '01', title: 'Plan', text: 'Understand client goals, scope, budget and timelines.' },
  { step: '02', title: 'Design', text: 'Engineer safe, efficient and sustainable solutions.' },
  { step: '03', title: 'Execute', text: 'Build with skilled teams, quality materials and strict safety.' },
  { step: '04', title: 'Deliver', text: 'Hand over on schedule and support long-term operation.' },
]

const SECTORS = [
  { tag: 'Infrastructure', title: 'Buildings & Development', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900' },
  { tag: 'Connectivity', title: 'Roads & Transportation', img: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?w=900' },
  { tag: 'Engineering', title: 'Water & Environment', img: 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=900' },
]

export default function Home() {
  return (
    <div className="bg-white text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/95 to-blue-950/80" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-36">
          <div className="max-w-4xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-blue-400">Building India's Infrastructure</p>
            <h1 className="mb-7 text-4xl leading-tight font-bold md:text-6xl lg:text-7xl">
              Building Today.
              <span className="block text-blue-400">Shaping Tomorrow.</span>
            </h1>
            <p className="mb-9 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Delivering large-scale construction and infrastructure projects through engineering excellence, innovation,
              quality and commitment.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/projects" className="rounded-md bg-blue-600 px-7 py-3.5 font-semibold transition hover:bg-blue-700">
                Explore Projects
              </Link>
              <a href="#expertise" className="rounded-md border border-white/30 px-7 py-3.5 font-semibold transition hover:bg-white/10">
                Our Expertise
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-b bg-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => (
            <div
              key={h.label}
              className={`border-slate-200 px-6 py-10 text-center ${i % 2 === 0 ? 'border-r' : 'md:border-r'} ${i > 1 ? 'border-t md:border-t-0' : ''} ${
                i === 3 ? 'md:border-r-0' : ''
              }`}
            >
              <p className="text-4xl font-bold text-blue-700">{h.value}</p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center md:px-8">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">A Legacy of Transformation</p>
            <h2 className="mb-6 text-3xl leading-tight font-bold text-slate-900 md:text-5xl">
              Over four decades of
              <span className="text-blue-600"> infrastructure excellence</span>
            </h2>
            <p className="mb-5 leading-8 text-slate-600">
              Our organization has grown from a construction-focused enterprise into a multidisciplinary infrastructure
              company delivering complex projects across India.
            </p>
            <p className="leading-8 text-slate-600">
              With expertise across buildings, transportation, water and environment, railways, irrigation, mining and
              electrical transmission and distribution, we focus on quality, engineering excellence and timely project
              delivery.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900 p-8 text-white md:p-10">
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-400">Our Strength</p>
            <h3 className="mb-6 text-3xl font-bold">Multi-disciplinary engineering expertise</h3>
            <ul className="space-y-4 text-slate-300">
              {STRENGTHS.map((s) => (
                <li key={s} className="flex gap-3">
                  <span className="text-blue-400">✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="scroll-mt-20 bg-slate-50 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl md:px-8">
          <div className="mb-10 max-w-xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Our Expertise</p>
            <h2 className="mb-5 text-3xl font-bold text-slate-900 md:text-5xl">Building infrastructure across diverse sectors</h2>
            <p className="leading-8 text-slate-600">
              Our multidisciplinary capabilities allow us to deliver infrastructure solutions across multiple sectors and
              regions.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERTISE.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
              >
                <h3 className="mb-3 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl md:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">How We Work</p>
            <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">From plan to delivery</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.step} className="relative rounded-xl bg-white p-7 shadow-md">
                <span className="text-5xl font-bold text-blue-100">{p.step}</span>
                <h3 className="mt-3 text-xl font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="bg-slate-50 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">What We Build</p>
              <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">Key Sectors</h2>
              <p className="mt-5 leading-8 text-slate-600">
                Buildings, transportation, water, railways, irrigation, mining and electrical infrastructure.
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SECTORS.map((s) => (
              <div key={s.title} className="group relative h-72 overflow-hidden rounded-xl shadow-md">
                <img src={s.img} alt={s.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/35 transition group-hover:bg-blue-600/40" />
                <div className="relative flex h-full flex-col justify-end p-8 text-white">
                  <p className="mb-2 text-sm uppercase tracking-widest text-blue-200">{s.tag}</p>
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
