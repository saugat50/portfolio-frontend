import {
  FaEnvelope,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa"

const Sidebar = () => {

  const logout = () => {

    localStorage.removeItem("token")

    window.location.href = "/admin"

  }

  return (
    <div
      className="w-[260px] min-h-screen
      bg-[#081121]
      border-r border-cyan-500/20
      p-6"
    >

      {/* Logo */}
      <h2 className="text-3xl font-bold text-cyan-400 cyber-font mb-16">
        Admin Panel
      </h2>

      {/* Links */}
      <div className="space-y-4">

        <button
          className="w-full flex items-center gap-4
          bg-cyan-500/10
          border border-cyan-500/20
          hover:border-cyan-400
          p-4 rounded-2xl transition"
        >

          <FaChartBar />

          <span>
            Dashboard
          </span>

        </button>

        <button
          className="w-full flex items-center gap-4
          bg-white/5
          border border-cyan-500/20
          hover:border-cyan-400
          p-4 rounded-2xl transition"
        >

          <FaEnvelope />

          <span>
            Messages
          </span>

        </button>

      </div>

      {/* Logout */}
      <button
        onClick={logout}
        className="mt-16 w-full flex items-center gap-4
        bg-red-500/20
        border border-red-500/20
        hover:border-red-400
        p-4 rounded-2xl transition"
      >

        <FaSignOutAlt />

        <span>
          Logout
        </span>

      </button>

    </div>
  )
}

export default Sidebar