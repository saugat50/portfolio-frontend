const StatsCards = ({ messages }) => {

  const totalMessages = messages.length

  const latestMessage =
    messages[0]?.name || "No Messages"

  const uniqueEmails =
    new Set(messages.map(m=>m.email)).size

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-10">

      {/* Total */}
      <div
        className="bg-white/5 border border-cyan-500/20
        rounded-3xl p-8"
      >

        <p className="text-gray-400">
          Total Messages
        </p>

        <h2 className="text-5xl font-bold text-cyan-400 mt-4">
          {totalMessages}
        </h2>

      </div>

      {/* Latest */}
      <div
        className="bg-white/5 border border-cyan-500/20
        rounded-3xl p-8"
      >

        <p className="text-gray-400">
          Latest Contact
        </p>

        <h2 className="text-2xl font-bold text-cyan-400 mt-4">
          {latestMessage}
        </h2>

      </div>

      {/* Unique */}
      <div
        className="bg-white/5 border border-cyan-500/20
        rounded-3xl p-8"
      >

        <p className="text-gray-400">
          Unique Emails
        </p>

        <h2 className="text-5xl font-bold text-cyan-400 mt-4">
          {uniqueEmails}
        </h2>

      </div>

    </div>
  )
}

export default StatsCards