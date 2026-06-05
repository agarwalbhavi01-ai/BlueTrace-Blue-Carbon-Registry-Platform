import { Link } from "react-router-dom";
function Home() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-32 px-6">

        <h1 className="text-6xl md:text-7xl font-extrabold leading-tight max-w-6xl">

          Transparent
          <span className="text-cyan-400"> Blue Carbon </span>
          Monitoring Using Blockchain

        </h1>

        <p className="text-gray-400 mt-8 text-lg max-w-3xl leading-relaxed">

          A decentralized registry platform for Monitoring,
          Reporting and Verification (MRV) of blue carbon
          restoration projects with secure blockchain-based
          carbon credit tracking.

        </p>

        <div className="flex gap-6 mt-10">
        <Link to="/about-blue-carbon"className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-2xl font-semibold text-black">
        Explore Projects
        </Link>
        <Link to="/registry"className="border border-cyan-500 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-500 hover:text-black transition">
        View Registry
        </Link>

        </div>

      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10 pb-24">

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-cyan-500 transition">

          <h2 className="text-3xl font-bold text-cyan-400">
            Monitoring
          </h2>

          <p className="text-gray-400 mt-4 leading-relaxed">

            Track restoration activities, ecosystem growth,
            and carbon absorption data in real time.

          </p>

        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-cyan-500 transition">

          <h2 className="text-3xl font-bold text-cyan-400">
            Verification
          </h2>

          <p className="text-gray-400 mt-4 leading-relaxed">

            Ensure trust and transparency with immutable
            blockchain verification records.

          </p>

        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-cyan-500 transition">

          <h2 className="text-3xl font-bold text-cyan-400">
            Carbon Registry
          </h2>

          <p className="text-gray-400 mt-4 leading-relaxed">

            Maintain secure and traceable carbon credit
            records accessible through a public registry.

          </p>

        </div>

      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10 pb-28">

        <div className="bg-gray-950 rounded-3xl p-10 border border-gray-800 text-center">

          <h1 className="text-5xl font-extrabold text-cyan-400">
            120+
          </h1>

          <p className="text-gray-400 mt-4">
            Registered Projects
          </p>

        </div>

        <div className="bg-gray-950 rounded-3xl p-10 border border-gray-800 text-center">

          <h1 className="text-5xl font-extrabold text-cyan-400">
            8500+
          </h1>

          <p className="text-gray-400 mt-4">
            Carbon Credits Issued
          </p>

        </div>

        <div className="bg-gray-950 rounded-3xl p-10 border border-gray-800 text-center">

          <h1 className="text-5xl font-extrabold text-cyan-400">
            100%
          </h1>

          <p className="text-gray-400 mt-4">
            Blockchain Verified
          </p>

        </div>

      </section>

    </div>
  );
}

export default Home;