import { useState, useEffect } from "react"
import { HiMenuAlt3, HiX } from "react-icons/hi"
import logo from "../assets/logo.png"

const navLinks = [
  { name: "About", path: "#about" },
  { name: "Skills", path: "#skills" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" },
]

const Navbar = () => {

  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)

  }, [])

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${
          scrolled
            ? "bg-black/80 backdrop-blur-lg border-b border-cyan-500/20"
            : "bg-transparent"
        }`}
      >

        <div className="max-w-7xl mx-auto px-6 h-[75px] flex items-center justify-between">

          {/* LOGO */}
          <a href="/" className="flex items-center">

            <img
              src={logo}
              alt="logo"
              className="h-25 md:h-35 w-auto object-contain
              drop-shadow-[0_0_15px_rgba(6,182,212,0.7)]"
            />

          </a>

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex items-center gap-12">

            {navLinks.map((link,index)=>(
              <li key={index}>

                <a
                  href={link.path}
                  className="text-gray-300 hover:text-cyan-400
                  transition text-xl font-medium"
                >
                  {link.name}
                </a>

              </li>
            ))}

          </ul>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={()=>setOpen(true)}
            className="md:hidden text-cyan-400 text-4xl"
          >
            <HiMenuAlt3 />
          </button>

        </div>

      </nav>

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-screen w-[75%]
        bg-[#020617] border-l border-cyan-500/20
        z-[100] transform transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >

        {/* TOP */}
        <div className="flex justify-between items-center p-6 border-b border-cyan-500/20">

          <img
            src={logo}
            alt="logo"
            className="h-12 object-contain"
          />

          <button
            onClick={()=>setOpen(false)}
            className="text-4xl text-cyan-400"
          >
            <HiX />
          </button>

        </div>

        {/* LINKS */}
        <ul className="flex flex-col gap-10 px-10 mt-12">

          {navLinks.map((link,index)=>(
            <li key={index}>

              <a
                href={link.path}
                onClick={()=>setOpen(false)}
                className="text-2xl text-gray-300 hover:text-cyan-400 transition"
              >
                {link.name}
              </a>

            </li>
          ))}

        </ul>

      </div>

      {/* BACKDROP */}
      {open && (
        <div
          onClick={()=>setOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        ></div>
      )}

    </>
  )
}

export default Navbar