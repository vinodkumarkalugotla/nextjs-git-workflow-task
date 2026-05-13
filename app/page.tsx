export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center opacity-30"></div>

        <div className="relative z-10 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-wide mb-6">
            SpaceX
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Revolutionizing space technology and making humanity
            multi-planetary.
          </p>

          <a
            href="https://www.spacex.com/"
            target="_blank"
            className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-300 transition duration-300"
          >
            Explore Missions
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="px-8 md:px-20 py-20 bg-gray-950">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-blue-400">
               SpaceX
            </h2>

            <p className="text-gray-300 text-lg leading-8 mb-4">
              SpaceX is an American aerospace company founded in 2002 by Elon
              Musk with the mission of reducing space transportation costs and
              enabling the colonization of Mars.
            </p>

            <p className="text-gray-400 leading-7">
              The company developed reusable rockets like Falcon 9 and powerful
              spacecraft such as Starship. SpaceX became the first private
              company to send astronauts to the International Space Station.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
            <img
              src="https://images.unsplash.com/photo-1516849841032-87cbac4d88f?q=80&w=2070&auto=format&fit=crop"
              alt="Rocket Launch"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
        </div>
      </section>

      {/* Missions Section */}
      <section className="px-8 md:px-20 py-24 bg-black">
        <h2 className="text-4xl font-bold text-center mb-16 text-blue-400">
          Major Missions
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">Falcon 9</h3>

            <p className="text-gray-400 leading-7">
              The world’s first reusable orbital-class rocket helping reduce
              the cost of space travel.
            </p>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">Starship</h3>

            <p className="text-gray-400 leading-7">
              A fully reusable spacecraft designed for missions to the Moon,
              Mars, and beyond.
            </p>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">Starlink</h3>

            <p className="text-gray-400 leading-7">
              A satellite internet constellation providing high-speed internet
              across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">
        <p>© 2026 SpaceX Inspired Next.js Website</p>
      </footer>
    </main>
  );
}