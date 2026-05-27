import Navbar from '../components/common/Navbar'

function Checkout() {
  return (
    <>
      <Navbar />

      <div className="p-10 max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold mb-10">Checkout</h1>

        <form className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-zinc-900 p-5 rounded-xl"
          />

          <input
            type="text"
            placeholder="Address"
            className="w-full bg-zinc-900 p-5 rounded-xl"
          />

          <button className="bg-yellow-500 text-black px-10 py-4 rounded-xl font-bold">
            Place Order
          </button>
        </form>
      </div>
    </>
  )
}

export default Checkout