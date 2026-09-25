import { Link } from "react-router-dom";

export default function Home() {
  const expertise = [
    {
      title: "Buildings",
      description:
        "Industrial, commercial, residential, healthcare, educational and large-scale building projects.",
    },
    {
      title: "Water & Environment",
      description:
        "Water supply, drainage, wastewater and environmental infrastructure solutions.",
    },
    {
      title: "Transportation",
      description:
        "Roads, highways and major transportation infrastructure connecting communities.",
    },
    {
      title: "Railways",
      description:
        "Railway infrastructure, freight corridors and private railway siding projects.",
    },
    {
      title: "Irrigation",
      description:
        "Large-scale irrigation infrastructure supporting agriculture and water management.",
    },
    {
      title: "Mining",
      description:
        "Mining, overburden removal, extraction and transportation infrastructure.",
    },
    {
      title: "Electrical (T&D)",
      description:
        "Transmission, distribution, substations and electrical infrastructure projects.",
    },
  ];

  return (
    <div className="bg-white text-slate-800">

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/95 to-blue-950/80" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-36">
          <div className="max-w-4xl">

            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
              Building India's Infrastructure
            </p>

            <h1 className="mb-7 text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
              Building Today.
              <span className="block text-blue-400">
                Shaping Tomorrow.
              </span>
            </h1>

            <p className="mb-9 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Delivering large-scale construction and infrastructure projects
              through engineering excellence, innovation, quality and
              commitment.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="rounded-md bg-blue-600 px-7 py-3.5 font-semibold transition hover:bg-blue-700"
              >
                Explore Projects
              </Link>

              
            </div>
          </div>
        </div>
      </section>

      {/* Legacy / Statistics */}
      <section className="border-b bg-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">

          <div className="border-r border-slate-200 px-6 py-10 text-center">
            <p className="text-4xl font-bold text-blue-700">40+</p>
            <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
              Years of Experience
            </p>
          </div>

          <div className="border-r-0 border-slate-200 px-6 py-10 text-center md:border-r">
            <p className="text-4xl font-bold text-blue-700">160+</p>
            <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
              Active Projects
            </p>
          </div>

          <div className="border-r border-t border-slate-200 px-6 py-10 text-center md:border-t-0">
            <p className="text-4xl font-bold text-blue-700">7</p>
            <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
              Major Sectors
            </p>
          </div>

          <div className="border-t border-slate-200 px-6 py-10 text-center md:border-t-0">
            <p className="text-4xl font-bold text-blue-700">PAN</p>
            <p className="mt-2 text-sm font-medium uppercase tracking-wide text-slate-500">
              India Presence
            </p>
          </div>

        </div>
      </section>

      {/* About */}
      <section className="px-6 py-8 md:py-12">
  <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 md:grid-cols-2 md:items-center md:gap-10 md:px-8 md:py-12">

    <div>
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
        A Legacy of Transformation
      </p>

      <h2 className="mb-6 text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
        Over four decades of
        <span className="text-blue-600"> infrastructure excellence</span>
      </h2>

      <p className="mb-5 leading-8 text-slate-600">
        Our organization has grown from a construction-focused
        enterprise into a multidisciplinary infrastructure company
        delivering complex projects across India.
      </p>

      <p className="leading-8 text-slate-600">
        With expertise across buildings, transportation, water and
        environment, railways, irrigation, mining and electrical
        transmission and distribution, we focus on quality,
        engineering excellence and timely project delivery.
      </p>

      <Link
        to="/projects"
        className="mt-6 inline-block font-semibold text-blue-600 hover:text-blue-800"
      >
        Discover our projects →
      </Link>
    </div>

    <div className="rounded-2xl bg-slate-900 p-8 text-white md:p-10">
      <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-400">
        Our Strength
      </p>

      <h3 className="mb-5 text-3xl font-bold">
        Multi-disciplinary engineering expertise
      </h3>

      <ul className="space-y-4 text-slate-300">
        <li className="flex gap-3">
          <span className="text-blue-400">✓</span>
          Innovation-driven engineering solutions
        </li>

        <li className="flex gap-3">
          <span className="text-blue-400">✓</span>
          Highly skilled technical workforce
        </li>

        <li className="flex gap-3">
          <span className="text-blue-400">✓</span>
          Experience across diversified infrastructure sectors
        </li>

        <li className="flex gap-3">
          <span className="text-blue-400">✓</span>
          Focus on engineering and execution excellence
        </li>

        <li className="flex gap-3">
          <span className="text-blue-400">✓</span>
          Capability to execute large-scale projects
        </li>
      </ul>
    </div>

  </div>
</section>

      {/* Expertise */}
      <section id="expertise" className="bg-slate-50 px-6 py-10 md:px-8 md:py-14">
  <div className="mx-auto max-w-7xl px-6 py-8 md:grid-cols-2 md:items-center md:gap-10 md:px-8 md:py-12">

    <div className="mb-10 max-w-xl">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
        Our Expertise
      </p>

      <h2 className="mb-5 text-3xl font-bold text-slate-900 md:text-5xl">
        Building infrastructure across diverse sectors
      </h2>

      <p className="leading-8 text-slate-600">
        Our multidisciplinary capabilities allow us to deliver
        infrastructure solutions across multiple sectors and regions.
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {expertise.map((item, index) => (
        <div
          key={item.title}
          className="group rounded-xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
        >
          

          <h3 className="mb-3 text-xl font-bold text-slate-900">
            {item.title}
          </h3>

          <p className="text-sm leading-7 text-slate-600">
            {item.description}
          </p>
        </div>
      ))}
    </div>

  </div>
</section>

      {/* Projects */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 py-8 md:grid-cols-2 md:items-center md:gap-10 md:px-8 md:py-12">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Projects Showcase
              </p>

              <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">
                Key Projects
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Explore our portfolio of projects across buildings,
                transportation, water, railways, irrigation, mining and
                electrical infrastructure.
              </p>
            </div>

            <Link
              to="/projects"
              className="w-fit rounded-md bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              View All Projects
            </Link>

          </div>

<div className="mt-12 grid gap-6 md:grid-cols-3">

  {/* Buildings & Development */}
  <div className="group relative h-72 overflow-hidden rounded-xl shadow-md">
    <img
      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
      alt="Buildings and Development"
      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
    />

    <div className="absolute inset-0 bg-black/35 transition group-hover:bg-blue-600/40" />

    <div className="relative flex h-full flex-col justify-end p-8 text-white">
      <p className="mb-2 text-sm uppercase tracking-widest text-blue-200">
        Infrastructure
      </p>

      <h3 className="text-2xl font-bold">
        Buildings & Development
      </h3>
    </div>
  </div>

  {/* Roads & Transportation */}
  <div className="group relative h-72 overflow-hidden rounded-xl shadow-md">
    <img
      src="https://images.unsplash.com/photo-1545459720-aac8509eb02c"
      alt="Roads and Transportation"
      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
    />

    <div className="absolute inset-0 bg-black/35 transition group-hover:bg-blue-600/40" />

    <div className="relative flex h-full flex-col justify-end p-8 text-white">
      <p className="mb-2 text-sm uppercase tracking-widest text-blue-200">
        Connectivity
      </p>

      <h3 className="text-2xl font-bold">
        Roads & Transportation
      </h3>
    </div>
  </div>

  {/* Water & Environment */}
  <div className="group relative h-72 overflow-hidden rounded-xl shadow-md">
    <img
      src="https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2"
      alt="Water and Environment"
      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
    />

    <div className="absolute inset-0 bg-black/35 transition group-hover:bg-blue-600/40" />

    <div className="relative flex h-full flex-col justify-end p-8 text-white">
      <p className="mb-2 text-sm uppercase tracking-widest text-blue-200">
        Engineering
      </p>

      <h3 className="text-2xl font-bold">
        Water & Environment
      </h3>
    </div>
  </div>

</div>


        </div>
      </section>

      
      {/* CTA */}
      <section className="bg-blue-600 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">

          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
            Explore Our Work
          </p>

          <h2 className="mb-5 text-3xl font-bold md:text-5xl">
            Discover projects that shape the future
          </h2>

          <p className="mb-8 text-lg leading-8 text-blue-100">
            Explore our project portfolio and discover how engineering,
            technology and experience come together to create infrastructure.
          </p>

          <Link
            to="/projects"
            className="inline-block rounded-md bg-white px-7 py-3.5 font-semibold text-blue-700 transition hover:bg-slate-100"
          >
            Explore Projects
          </Link>

        </div>
      </section>

    </div>
  );
}
