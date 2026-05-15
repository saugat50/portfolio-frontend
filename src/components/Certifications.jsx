const certs = [
  "Blue Team Junior Analyst (BTJA)",
  "Google Cybersecurity Professional Certificate",
  "Cisco Networking Fundamentals",
  "MERN Full Stack",
  "Social Engineering"
]

const Certifications = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">

      <h2 className="text-5xl md:text-5xl py-4 font-bold text-cyan-400 cyber-font">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {certs.map((cert,index)=>(
          <div
            key={index}
            className="bg-white/5 border border-cyan-500/20
            rounded-2xl p-8 hover:border-cyan-400
            hover:-translate-y-2 transition duration-300"
          >

            <h3 className="text-xl font-semibold">
              {cert}
            </h3>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Certifications