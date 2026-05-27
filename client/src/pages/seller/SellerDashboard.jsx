function SellerDashboard() {
  return (
    <div className="p-10">
      <h1 className="text-5xl font-bold mb-10">Seller Dashboard</h1>

      <div className="grid grid-cols-3 gap-5">
        <div className="bg-zinc-900 p-8 rounded-2xl">
          <h2>Total Section</h2>
          <p className="text-4xl font-bold mt-3">150</p>
        </div>

        <div className="bg-zinc-900 p-8 rounded-2xl">
          <h2>Total Revenue</h2>
          <p className="text-4xl font-bold mt-3">₹85K</p>
        </div>
      </div>
    </div>
  )
}

export default SellerDashboard