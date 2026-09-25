
export default function About() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* About Us */}
        <div>
          <h1 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl">
            About Us
          </h1>

          <p className="mb-10 max-w-4xl text-base leading-8 text-gray-600 sm:text-lg">
            ProjectHub is a simple project management and showcase platform
            designed to present completed and ongoing projects in a clean and
            professional way.
          </p>

          {/* Quality / Innovation / Reliability */}
         <div className="grid grid-cols-1 min-[350px]:grid-cols-2 gap-4 lg:grid-cols-3">
            <div className="rounded-xl bg-blue-50 p-6">
              <h3 className="mb-2 text-xl font-bold text-gray-900">
                Quality
              </h3>

              <p className="text-gray-600">
                We focus on maintaining high standards throughout every project.
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-6">
              <h3 className="mb-2 text-xl font-bold text-gray-900">
                Innovation
              </h3>

              <p className="text-gray-600">
                We use modern approaches to deliver effective project solutions.
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-6">
              <h3 className="mb-2 text-xl font-bold text-gray-900">
                Reliability
              </h3>

              <p className="text-gray-600">
                Our goal is to provide dependable project management.
              </p>
            </div>

          </div>

          {/* Mission & Vision */}
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:mt-16">

            {/* Mission */}
            <div className="rounded-2xl bg-gray-50 p-6 sm:p-8">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Our Mission
              </h2>

              <p className="leading-7 text-gray-600">
                Our mission is to make project management simple, organized,
                and accessible. We help teams manage project information,
                showcase their work, and maintain a clear overview of their
                progress.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-2xl bg-gray-50 p-6 sm:p-8">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Our Vision
              </h2>

              <p className="leading-7 text-gray-600">
                Our vision is to create a professional platform where projects
                can be managed, presented, and discovered efficiently while
                helping organizations build trust through their work.
              </p>
            </div>

          </div>

          {/* Section 1 - What We Do */}
          <div className="mt-12 lg:mt-16">
            <div className="rounded-2xl bg-blue-500 p-6 text-white sm:p-10">

              <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
                What We Do
              </h2>

              <p className="mb-8 max-w-4xl leading-7 text-blue-50">
                ProjectHub provides a centralized platform for organizing,
                managing, and presenting project information. It helps
                organizations keep important project details in one place
                while making completed work easy to showcase.
              </p>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                <div className="rounded-xl bg-white/10 p-5">
                  <h3 className="mb-2 text-lg font-semibold">
                    Project Management
                  </h3>
                  <p className="text-sm leading-6 text-blue-50">
                    Organize project details, track progress, and maintain
                    important project information.
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 p-5">
                  <h3 className="mb-2 text-lg font-semibold">
                    Project Showcase
                  </h3>
                  <p className="text-sm leading-6 text-blue-50">
                    Present completed and ongoing projects in a professional
                    and easy-to-understand format.
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 p-5">
                  <h3 className="mb-2 text-lg font-semibold">
                    Easy Access
                  </h3>
                  <p className="text-sm leading-6 text-blue-50">
                    Keep project information organized so teams and visitors
                    can find important details quickly.
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Section 2 - Why Choose ProjectHub */}
          <div className="mt-12 lg:mt-16">

            <div className="mb-8">
              <h2 className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                Why Choose ProjectHub?
              </h2>

              <p className="max-w-3xl leading-7 text-gray-600">
                ProjectHub is designed with simplicity, organization, and
                professional presentation in mind.
              </p>
            </div>

            <div className="grid gap-6 grid-cols-1 min-[450px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 text-lg font-bold text-gray-900">
                  Simple
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  A clean interface that makes project information easy to
                  understand and manage.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 text-lg font-bold text-gray-900">
                  Organized
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Keep project information structured and accessible from one
                  centralized platform.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 text-lg font-bold text-gray-900">
                  Professional
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Showcase your projects using a professional and consistent
                  presentation.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 text-lg font-bold text-gray-900">
                  Accessible
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Access important project information quickly across different
                  devices.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
