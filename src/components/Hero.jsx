import { motion } from "framer-motion"

const Hero = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-32 md:pt-24"
    >

      {/* Glow */}
      <div className="absolute top-20 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-cyan-500/20 blur-3xl rounded-full"></div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto">

        {/* Top Text */}
        <motion.p
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ duration:1 }}
          className="text-cyan-400 uppercase
          tracking-[3px] md:tracking-[8px]
          mb-6 text-[10px] sm:text-sm md:text-base"
        >
          Cybersecurity Student | Security Automation | MERN Developer
        </motion.p>

        {/* Heading */}
        <motion.h1
          initial={{ opacity:0, y:50 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:1 }}
          className="font-bold leading-[1.1] cyber-font"
        >

          <span className="block text-white
          text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
            Hey, am
          </span>

          <span className="block text-cyan-400 mt-4
          text-5xl sm:text-7xl md:text-8xl lg:text-[110px]">
            Saugat Chaudhary
          </span>

        </motion.h1>

        {/* Description */}
        <motion.p
  initial={{ opacity:0 }}
  animate={{ opacity:1 }}
  transition={{ delay:0.5 }}
  className="mt-10 text-gray-300
  text-sm sm:text-lg md:text-2xl
  max-w-4xl mx-auto leading-8"
>
  Passionate cybersecurity undergraduate focused on
  SOC operations, SIEM/SOAR technologies, threat detection,
  penetration testing, and security automation using Python.
  Experienced in hands-on labs, CTF competitions, and
  cybersecurity research, with additional knowledge in
  modern web application development.
</motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:0.8 }}
          className="mt-12 flex flex-col sm:flex-row justify-center gap-5"
        >

          <a
            href="/Saugat_chaudhary_resume.pdf"
            download
            className="w-full sm:w-auto
            bg-cyan-500 hover:bg-cyan-400
            px-10 py-5 rounded-2xl
            text-lg font-semibold
            transition duration-300
            shadow-lg shadow-cyan-500/30"
          >
            Download Resume
          </a>

          <a
            href="#projects"
            className="w-full sm:w-auto
            border border-cyan-500
            hover:bg-cyan-500/10
            px-10 py-5 rounded-2xl
            text-lg transition duration-300"
          >
            View Projects
          </a>

        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity:0, y:40 }}
          animate={{ opacity:1, y:0 }}
          transition={{ delay:1 }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
        >

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
            <h2 className="text-4xl font-bold text-cyan-400">
              5+
            </h2>

            <p className="text-gray-400 mt-3">
              Security Projects
            </p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
            <h2 className="text-4xl font-bold text-cyan-400">
              10+
            </h2>

            <p className="text-gray-400 mt-3">
              Security Tools
            </p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
            <h2 className="text-4xl font-bold text-cyan-400">
              1
            </h2>

            <p className="text-gray-400 mt-3">
              Research Publication
            </p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
            <h2 className="text-4xl font-bold text-cyan-400">
              1st
            </h2>

            <p className="text-gray-400 mt-3">
              CTF Champion
            </p>
          </div>

        </motion.div>

      </div>

    </section>
  )
}

export default Hero