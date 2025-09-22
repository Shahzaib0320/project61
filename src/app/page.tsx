const Dashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Welcome Back!</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500 text-sm">Users</h3>
          <p className="text-2xl font-bold">1,024</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500 text-sm">Sales</h3>
          <p className="text-2xl font-bold">$45,300</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500 text-sm">Visitors</h3>
          <p className="text-2xl font-bold">12,500</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
