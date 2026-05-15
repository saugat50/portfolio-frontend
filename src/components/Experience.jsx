const experiences = [
  {
    role:"Teaching Assistant",
    company:"Vignan’s Foundation for Science, Technology & Research",
    period:"2026 – Present",
    description:
      "Assisting in cybersecurity fundamentals, mentoring students, and conducting hands-on security lab sessions covering networking, threats, and security principles."
  }
]

const Experience = () => {
  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto px-6 py-24"
    >

      <h2 className="text-5xl md:text-5xl py-4 font-bold text-cyan-400 cyber-font">
        Experience
      </h2>

      <div className="space-y-10">

        {experiences.map((item,index)=>(
          <div
            key={index}
            className="bg-white/5 border border-cyan-500/20
            rounded-3xl p-8 hover:border-cyan-400
            transition duration-300"
          >

            <p className="text-cyan-400 text-sm mb-3">
              {item.period}
            </p>

            <h3 className="text-3xl font-bold mb-2">
              {item.role}
            </h3>

            <p className="text-gray-400 mb-6">
              {item.company}
            </p>

            <p className="text-gray-300 leading-8 text-lg">
              {item.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Experience