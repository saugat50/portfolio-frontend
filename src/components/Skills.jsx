const categories = [
  {
    title: "SIEM / SOAR",
    skills: ["Wazuh", "TheHive", "Shuffle", "Elasticsearch", "Kibana"]
  },
  {
    title: "Security Tools",
    skills: ["Wireshark", "Burp Suite", "Nmap", "Metasploit", "OpenVAS", "Nessus"]
  },
  {
    title: "Programming",
    skills: ["Python", "JavaScript", "C++", "MERN Stack"]
  },
  {
    title: "Infrastructure",
    skills: ["Linux", "Docker", "VMware", "VirtualBox", "Active Directory"]
  }
]

const Skills = () => {
  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 py-24"
    >

      <h2 className="text-4xl font-bold text-cyan-400 mb-10 cyber-font">
        Technical Skills
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {categories.map((category, index) => (
          <div
            key={index}
            className="
            bg-white/5
            border border-cyan-500/20
            rounded-2xl
            p-6
            hover:border-cyan-400
            transition
            "
          >

            <h3 className="text-2xl font-bold mb-6 text-cyan-300">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-3">

              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="
                  px-4 py-2
                  rounded-xl
                  bg-cyan-500/10
                  border border-cyan-500/20
                  hover:bg-cyan-500/20
                  transition
                  text-sm md:text-base
                  "
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Skills