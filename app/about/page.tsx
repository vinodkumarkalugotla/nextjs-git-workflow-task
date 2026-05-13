export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-25"></div>

        <div className="relative z-10 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-wide mb-6 text-blue-400">
            About SpaceX
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 leading-relaxed">
            Pushing the boundaries of innovation and building the future of
            space exploration.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="px-8 md:px-20 py-24 bg-gray-950">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-blue-400">
              Our Vision
            </h2>

            <p className="text-gray-300 text-lg leading-8 mb-4">
              SpaceX was founded with the goal of making life multi-planetary.
              Through reusable rocket technology and advanced spacecraft systems,
              the company is transforming space travel into a more accessible
              and sustainable future.
            </p>

            <p className="text-gray-400 leading-7">
              From launching satellites to transporting astronauts, SpaceX
              continues to lead innovation in aerospace engineering and deep
              space exploration.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
            <img
              src="https://images.unsplash.com/photo-1517976487492-576ea6b2936d?q=80&w=2070&auto=format&fit=crop"
              alt="SpaceX Rocket"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="px-8 md:px-20 py-24 bg-black">
        <h2 className="text-4xl font-bold text-center mb-16 text-blue-400">
          Key Achievements
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">
              Reusable Rockets
            </h3>

            <p className="text-gray-400 leading-7">
              Successfully developed reusable launch systems that dramatically
              reduce mission costs.
            </p>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">
              Human Spaceflight
            </h3>

            <p className="text-gray-400 leading-7">
              Became the first private company to send astronauts to the
              International Space Station.
            </p>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">
              Mars Missions
            </h3>

            <p className="text-gray-400 leading-7">
              Building Starship to enable future missions to the Moon, Mars,
              and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">
        <p>© 2026 SpaceX About Page</p>
      </footer>
    </main>
  );
}