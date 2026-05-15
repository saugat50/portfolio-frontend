import projects from "../data/projects"

import {
  FaGithub,
  FaExternalLinkAlt
} from "react-icons/fa"

const Projects = () => {
  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-24"
    >

      {/* Heading */}
      <div className="mb-14">

        <h2 className="text-4xl font-bold text-cyan-400 mb-6 cyber-font">
          Projects
        </h2>

        <p className="text-gray-400 text-lg leading-8 max-w-3xl">
          Security engineering, SIEM/SOAR automation,
          behavioral anomaly detection, web application
          security, and network reconnaissance projects
          focused on practical SOC operations and
          defensive cybersecurity.
        </p>

      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {projects.map((project,index)=>{

          const Icon = project.icon

          return(

            <div
              key={index}
              className="
              group
              bg-white/5
              border border-cyan-500/20
              hover:border-cyan-400
              rounded-3xl
              p-6
              md:p-8
              transition duration-300
              hover:-translate-y-2
              "
            >

              {/* Top */}
              <div className="flex items-start justify-between gap-5">

                <div>

                  <div className="text-cyan-400 text-3xl md:text-4xl mb-5">
                    <Icon />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold leading-tight">
                    {project.title}
                  </h3>

                </div>

              </div>

              {/* Description */}
              <p className="text-gray-400 leading-8 mt-6 text-base md:text-lg">
                {project.description}
              </p>

              {/* Features */}
              <div className="mt-8">

                <h4 className="text-cyan-400 mb-4 font-semibold">
                  Key Features
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  {project.features.map((feature,index)=>(
                    <div
                      key={index}
                      className="
                      bg-cyan-500/5
                      border border-cyan-500/10
                      rounded-xl
                      px-4 py-3
                      text-gray-300
                      text-sm
                      "
                    >
                      {feature}
                    </div>
                  ))}

                </div>

              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-3 mt-8">

                {project.stack.map((tech,index)=>(

                  <span
                    key={index}
                    className="
                    bg-cyan-500/10
                    border border-cyan-500/20
                    text-cyan-300
                    px-4 py-2
                    rounded-xl
                    text-sm
                    "
                  >
                    {tech}
                  </span>

                ))}

              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-10">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="
                  flex items-center justify-center gap-3
                  bg-white/5
                  border border-cyan-500/20
                  hover:border-cyan-400
                  hover:bg-cyan-500/10
                  px-6 py-3
                  rounded-2xl
                  transition
                  "
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="
                  flex items-center justify-center gap-3
                  bg-cyan-500 hover:bg-cyan-400
                  text-black
                  px-6 py-3
                  rounded-2xl
                  font-medium
                  transition
                  "
                >
                  <FaExternalLinkAlt />
                  <span>Live Demo</span>
                </a>

              </div>

            </div>

          )
        })}

      </div>

    </section>
  )
}

export default Projects