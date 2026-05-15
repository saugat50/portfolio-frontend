import { useEffect, useState } from "react"

import {
  getMessages,
  deleteMessage
} from "../api/adminApi"

import Sidebar from "../components/Sidebar"

import StatsCards from "../components/StatsCards"

const Dashboard = () => {

  const token = localStorage.getItem("token")

  const [messages,setMessages] = useState([])

  const fetchMessages = async () => {

    try {

      const res = await getMessages(token)

      setMessages(res.data)

    } catch (error) {

      console.log(error)

    }

  }

  useEffect(()=>{

    fetchMessages()

  },[])

  const handleDelete = async (id) => {

    try {

      await deleteMessage(id,token)

      fetchMessages()

    } catch (error) {

      console.log(error)

    }

  }

  return (
    <div className="min-h-screen bg-[#020617] text-white flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex-1 p-8 md:p-12">

        {/* Heading */}
        <div className="mb-10">

          <h1 className="text-5xl font-bold text-cyan-400 cyber-font">
            Dashboard Overview
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Manage contact enquiries and monitor portfolio interactions.
          </p>

        </div>

        {/* Stats */}
        <StatsCards messages={messages} />

        {/* Table */}
        <div
          className="bg-white/5
          border border-cyan-500/20
          rounded-3xl overflow-hidden"
        >

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-cyan-500/10">

                <tr>

                  <th className="p-5 text-left">
                    Name
                  </th>

                  <th className="p-5 text-left">
                    Email
                  </th>

                  <th className="p-5 text-left">
                    Message
                  </th>

                  <th className="p-5 text-left">
                    Date
                  </th>

                  <th className="p-5 text-left">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {messages.map((msg)=>(

                  <tr
                    key={msg._id}
                    className="border-t border-cyan-500/10"
                  >

                    <td className="p-5">
                      {msg.name}
                    </td>

                    <td className="p-5">
                      {msg.email}
                    </td>

                    <td className="p-5 max-w-[300px]">
                      {msg.message}
                    </td>

                    <td className="p-5">
                      {new Date(msg.createdAt)
                        .toLocaleDateString()}
                    </td>

                    <td className="p-5">

                      <button
                        onClick={()=>
                          handleDelete(msg._id)
                        }
                        className="bg-red-500 hover:bg-red-400
                        px-5 py-2 rounded-xl transition"
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Dashboard