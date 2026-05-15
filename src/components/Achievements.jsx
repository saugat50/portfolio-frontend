const achievements = [
  {
    title:"CTF Winner – 1st Place",
    org:"Vignan University",
    year:"2025",
    description:
      "Secured first place in a Capture The Flag cybersecurity competition involving web security, cryptography, and exploitation challenges."
  },

  {
    title:"3rd Position – Project Expo 2025",
    org:"Engineers Day Exhibition",
    year:"2025",
    description:
      "Recognized for cybersecurity project presentation and innovation during university technical expo."
  }
]

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="max-w-6xl mx-auto px-6 py-24"
    >

      <h2 className="text-5xl md:text-5xl font-bold py-6 text-cyan-400 cyber-font">
        Achievements
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {achievements.map((item,index)=>(
          <div
            key={index}
            className="bg-white/5 border border-cyan-500/20
            rounded-3xl p-8 hover:border-cyan-400
            hover:-translate-y-2 transition duration-300"
          >

            <p className="text-cyan-400 text-sm mb-3">
              {item.year}
            </p>

            <h3 className="text-2xl font-bold leading-tight">
              {item.title}
            </h3>

            <p className="text-gray-400 mt-3">
              {item.org}
            </p>

            <p className="text-gray-300 leading-7 mt-6">
              {item.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Achievements