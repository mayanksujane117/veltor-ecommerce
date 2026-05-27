import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart } from '../redux/slices/cartSlice'
import Navbar from '../components/common/Navbar'

function Cart() {
  const { cartItems } = useSelector((state) => state.cart)
  const dispatch = useDispatch()

  return (
    <>
      <Navbar />

      <div className="p-10">
        <h1 className="text-5xl font-bold mb-10">
          Shopping Cart
        </h1>

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="bg-zinc-900 p-5 rounded-2xl mb-5 flex justify-between items-center"
          >
            <div>
              <h1 className="text-2xl">{item.name}</h1>
              <p className="text-yellow-500 mt-2">₹{item.price}</p>
            </div>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="bg-red-500 px-5 py-3 rounded-xl"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

export default Cart