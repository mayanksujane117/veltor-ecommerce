function AdminDashboard() {
  return (
    <div className="p-10">
      <h1 className="text-5xl font-bold mb-10">Admin Dashboard</h1>

      <div className="grid grid-cols-4 gap-5">
        <div className="bg-zinc-900 p-8 rounded-2xl">
          <h2>Total Sales</h2>
          <p className="text-4xl font-bold mt-3">₹2.5L</p>
        </div>

        <div className="bg-zinc-900 p-8 rounded-2xl">
          <h2>Total Users</h2>
          <p className="text-4xl font-bold mt-3">4,250</p>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard