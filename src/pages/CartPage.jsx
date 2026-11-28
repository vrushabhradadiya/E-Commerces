
import { useSelector } from 'react-redux'
import CartItem from '../components/cart/CartItem'
import OrderSummary from '../components/cart/OrderSummary'

const CartPage = () => {

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  )

  return (
    <div className='grid grid-cols-3 px-4 gap-3 py-3 items-start'>

      {/* Cart Items */}
      <div className='col-span-2 flex flex-col gap-2.5'>

        {cartItems.length > 0 ? (
          cartItems.map((product) => (
            <CartItem
              key={product._id}
              product={product}
            />
          ))
        ) : (
          <p className="text-center text-slate-500 py-10">
            Your cart is empty.
          </p>
        )}

      </div>

      {/* Sticky Order Summary */}
      <div className='col-span-1 sticky top-4 self-start'>
        <OrderSummary />
      </div>

    </div>
  )
}

export default CartPage
