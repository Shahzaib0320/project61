const Topbar = () => {
  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-500 cursor-pointer">🔔</span>
        <span className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">👤</span>
      </div>
    </header>
  )
}

export default Topbar
