const highlights = [
  { icon: "🎓", title: "BTech CSE" },
  { icon: "🛡", title: "Cybersecurity Enthusiast" },
  { icon: "🏆", title: "CTF Winner" },
  { icon: "📄", title: "Springer Publication" },
  { icon: "💻", title: "Web Development" },
];

const About = () => {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <h2 className="text-5xl md:text-5xl py-4 font-bold text-cyan-400 cyber-font">
        About Me
      </h2>

      <p className="text-gray-300 leading-8 text-lg">
        I am a Computer Science student and cybersecurity enthusiast
        passionate about SOC operations, SIEM monitoring, penetration
        testing, threat detection, and security automation using Python.
        I enjoy solving security challenges through hands-on practice,
        CTF competitions, and research. Alongside cybersecurity, I also
        have experience in web development and building modern applications.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-12">
        {highlights.map((item, index) => (
          <div
            key={index}
            className="bg-[#0f172a] border border-cyan-500/20
            rounded-2xl p-6 text-center
            hover:border-cyan-400 hover:-translate-y-2
            transition duration-300"
          >
            <div className="text-4xl mb-3">
              {item.icon}
            </div>

            <p className="text-gray-300 font-medium">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;