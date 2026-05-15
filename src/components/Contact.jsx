import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt
} from "react-icons/fa"

import { useState } from "react"

import { sendMessage } from "../api/contactApi"

const Contact = () => {

  const [formData,setFormData] = useState({
    name:"",
    email:"",
    message:""
  })

  const [loading,setLoading] = useState(false)

  const [success,setSuccess] = useState("")

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      setLoading(true)

      const res = await sendMessage(formData)

      setSuccess(res.data.message)

      setFormData({
        name:"",
        email:"",
        message:""
      })

    } catch (error) {

      console.log(error)

      setSuccess("Something went wrong")

    } finally {

      setLoading(false)

    }

  }

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      {/* Heading */}
      <div className="text-center mb-20">

        <h2 className="text-5xl md:text-6xl font-bold text-cyan-400 cyber-font">
          Contact Me
        </h2>

        <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-lg leading-9">
          Interested in cybersecurity, SOC engineering,
          SIEM/SOAR automation, or collaboration opportunities?
          Feel free to connect with me.
        </p>

      </div>

      {/* Grid */}
      <div className="grid lg:grid-cols-2 gap-12 items-start">

        {/* LEFT SIDE */}
        <div className="space-y-8">

          {/* Email */}
          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-6">

            <div className="flex items-center gap-5">

              <div className="bg-cyan-500/10 p-4 rounded-2xl text-cyan-400 text-2xl">
                <FaEnvelope />
              </div>

              <div>
                <p className="text-gray-400 text-sm">
                  Email
                </p>

                <h3 className="text-lg font-semibold">
                  saugatkumarchy@gmail.com
                </h3>
              </div>

            </div>

          </div>

          {/* Phone */}
          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-6">

            <div className="flex items-center gap-5">

              <div className="bg-cyan-500/10 p-4 rounded-2xl text-cyan-400 text-2xl">
                <FaPhoneAlt />
              </div>

              <div>
                <p className="text-gray-400 text-sm">
                  Phone
                </p>

                <h3 className="text-lg font-semibold">
                  +91 8317558570
                </h3>
              </div>

            </div>

          </div>

          {/* Location */}
          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-6">

            <div className="flex items-center gap-5">

              <div className="bg-cyan-500/10 p-4 rounded-2xl text-cyan-400 text-2xl">
                <FaMapMarkerAlt />
              </div>

              <div>
                <p className="text-gray-400 text-sm">
                  Location
                </p>

                <h3 className="text-lg font-semibold">
                  Andhra Pradesh, India
                </h3>
              </div>

            </div>

          </div>

          {/* Social */}
          <div className="flex flex-wrap gap-5 pt-4">

            <a
              href="https://www.linkedin.com/in/saugat-chaudhary-6b2bb42aa"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3
              bg-white/5 border border-cyan-500/20
              hover:border-cyan-400 hover:bg-cyan-500/10
              px-6 py-4 rounded-2xl
              text-cyan-400 transition duration-300"
            >
              <FaLinkedin className="text-2xl" />

              <span className="font-medium">
                LinkedIn
              </span>
            </a>

            <a
              href="https://github.com/saugat50"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3
              bg-white/5 border border-cyan-500/20
              hover:border-cyan-400 hover:bg-cyan-500/10
              px-6 py-4 rounded-2xl
              text-cyan-400 transition duration-300"
            >
              <FaGithub className="text-2xl" />

              <span className="font-medium">
                GitHub
              </span>
            </a>

          </div>

        </div>

        {/* FORM */}
        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 md:p-10">

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Name */}
            <div>

              <label className="block mb-3 text-gray-300">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full bg-[#081121]
                border border-cyan-500/20
                rounded-2xl p-4
                focus:outline-none
                focus:border-cyan-400"
              />

            </div>

            {/* Email */}
            <div>

              <label className="block mb-3 text-gray-300">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full bg-[#081121]
                border border-cyan-500/20
                rounded-2xl p-4
                focus:outline-none
                focus:border-cyan-400"
              />

            </div>

            {/* Message */}
            <div>

              <label className="block mb-3 text-gray-300">
                Message
              </label>

              <textarea
                rows="7"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full bg-[#081121]
                border border-cyan-500/20
                rounded-2xl p-4
                focus:outline-none
                focus:border-cyan-400"
              ></textarea>

            </div>

            {/* Success Message */}
            {success && (
              <p className="text-cyan-400">
                {success}
              </p>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-500 hover:bg-cyan-400
              py-4 rounded-2xl text-lg font-semibold
              transition duration-300
              shadow-lg shadow-cyan-500/20"
            >

              {loading ? "Sending..." : "Send Message"}

            </button>

          </form>

        </div>

      </div>

    </section>
  )
}

export default Contact