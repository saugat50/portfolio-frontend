const Publications = () => {
  return (
    <section
      id="publications"
      className="max-w-6xl mx-auto px-6 py-24"
    >

      <h2 className="text-5xl md:text-5xl py-4 font-bold text-cyan-400 cyber-font">
        Publications
      </h2>

      <div
        className="bg-white/5 border border-cyan-500/20
        rounded-3xl p-8 hover:border-cyan-400
        transition duration-300"
      >

        <p className="text-cyan-400 text-sm mb-3">
          2025
        </p>

        <h3 className="text-3xl font-bold leading-tight">
          Semi-Autonomous SIEM–SOAR Framework
          with Human-in-the-Loop Learning
        </h3>

        <p className="text-gray-400 mt-4">
          Springer Lecture Notes in Networks and Systems (LNNS)
          — Scopus Indexed
        </p>

        <p className="text-gray-300 leading-8 text-lg mt-6">
          Research accepted for publication focusing on
          semi-autonomous SOC architectures integrating
          machine learning-based anomaly detection,
          SIEM visualization, SOAR orchestration,
          and analyst feedback pipelines.
        </p>

      </div>

    </section>
  )
}

export default Publications