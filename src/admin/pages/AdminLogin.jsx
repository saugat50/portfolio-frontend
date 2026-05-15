import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { loginAdmin } from "../api/adminApi"

const AdminLogin = () => {

  const navigate = useNavigate()

  const [formData,setFormData] = useState({
    email:"",
    password:""
  })

  const [error,setError] = useState("")

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const res = await loginAdmin(formData)

      localStorage.setItem(
        "token",
        res.data.token
      )

      navigate("/admin/dashboard")

    } catch (error) {

      setError("Invalid Credentials")

    }

  }

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white/5 border border-cyan-500/20 rounded-3xl p-10">

        <h2 className="text-4xl font-bold text-cyan-400 mb-8 text-center cyber-font">
          Admin Login
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <input
            type="email"
            name="email"
            placeholder="Admin Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-[#081121]
            border border-cyan-500/20
            rounded-2xl p-4
            focus:outline-none
            focus:border-cyan-400"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-[#081121]
            border border-cyan-500/20
            rounded-2xl p-4
            focus:outline-none
            focus:border-cyan-400"
          />

          {error && (
            <p className="text-red-400">
              {error}
            </p>
          )}

          <button
            className="w-full bg-cyan-500 hover:bg-cyan-400
            text-black py-4 rounded-2xl
            font-semibold transition"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  )
}

export default AdminLogin