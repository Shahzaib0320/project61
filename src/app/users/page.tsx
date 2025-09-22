const Users = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">User List</h2>
      <ul className="bg-white rounded shadow divide-y">
        {['Ali', 'Zara', 'Usman'].map((user, i) => (
          <li key={i} className="p-4 hover:bg-gray-50">{user}</li>
        ))}
      </ul>
    </div>
  )
}

export default Users
