
import { useSelector } from 'react-redux'
import CartItem from '../components/cart/CartItem'
import OrderSummary from '../components/cart/OrderSummary'

const CartPage = () => {

  const cartItems = useSelector((state) => state.cart.cartItems)
  const Mode = useSelector((state) => state.theme.Mode)

  return (
    <div className={`grid grid-cols-3 px-4 gap-3 py-3 items-start min-h-screen ${Mode=="dark" ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>

      <div className='col-span-2 flex flex-col gap-2.5'>

        {cartItems.length > 0 ? (
          cartItems.map((product) => (
            <CartItem
              key={product._id}
              product={product}
            />
          ))
        ) : (
          <p className={`text-center py-10 ${Mode=="dark" ? 'text-slate-400' : 'text-slate-500'}`}>
            Your cart is empty.
          </p>
        )}

      </div>

      <div className='col-span-1 sticky top-4 self-start'>
        <OrderSummary />
      </div>

    </div>
  )
}

export default CartPage
