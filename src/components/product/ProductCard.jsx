
import { useState } from 'react'
import { RiStarSFill } from '@remixicon/react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../../redux/slices/cartSlice'

export default function ProductCard(props) {
    const {
        thumbnail,
        title = "Nike Running Shoes",
        rating = 4.3,
        reviewss = 892,
        price = 400,
        discountPercentage = 10,
        id = 1,
        stock = 10
    } = props.product

    const dispatch = useDispatch()
    const Mode = useSelector((state) => state.theme.Mode)

    const [added, setAdded] = useState(false)

    const handleAddToCart = () => {
        if (stock <= 0) return

        const cartProduct = {
            _id: id,
            name: title,
            image: thumbnail,
            rating,
            reviewss,
            price,
            mrp: Number((price / (1 - discountPercentage / 100)).toFixed(2)),
            inStock: stock > 0,
            stock,
            quantity: 1
        }

        dispatch(addToCart(cartProduct))
        setAdded(true)

        setTimeout(() => {
            setAdded(false)
        }, 1500)
    }

    return (
        <div className={`w-full max-w-sm rounded-2xl border p-3 font-sans shadow-sm transition-all hover:shadow-lg hover:scale-102 active:scale-99 sm:p-4 ${Mode === 'dark'
            ? 'border-slate-700 bg-slate-800'
            : 'border-slate-200 bg-white'
            }`}>
            <Link to={`/${id}`}>
                <div className={`relative min-h-[200px] overflow-hidden rounded-xl ${Mode === 'dark' ? 'bg-slate-700' : 'bg-slate-50'
                    }`}>
                    <img
                        src={thumbnail}
                        alt={title}
                        className="h-full w-full object-contain"
                        loading="lazy"
                    />
                </div>

                <h3 className={`mt-2 truncate text-base font-semibold ${Mode === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}>
                    {title}
                </h3>

                <div className={`mt-1.5 flex items-center gap-2 text-sm ${Mode === 'dark' ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                    <div className="flex">
                        {Array.from({ length: 5 }, (_, i) => (
                            <span key={i} className="relative">
                                <RiStarSFill size={18} className="text-slate-400" />
                                <span
                                    className="absolute left-0 top-0 overflow-hidden"
                                    style={{
                                        width: `${Math.min(Math.max(rating - i, 0), 1) * 100}%`
                                    }}
                                >
                                    <RiStarSFill size={18} className="text-yellow-400" />
                                </span>
                            </span>
                        ))}
                    </div>

                    <span>
                        {rating.toFixed(1)} ({reviewss.toLocaleString("en-IN")})
                    </span>
                </div>

                <div className="mt-1 flex flex-wrap items-baseline gap-x-1">
                    <span className={`text-lg font-bold ${Mode === 'dark' ? 'text-white' : 'text-slate-900'
                        }`}>
                        {`$${price}`}
                    </span>

                    <span className="text-sm text-slate-400 line-through">
                        {`$${(price / (1 - discountPercentage / 100)).toFixed(2)}`}
                    </span>

                    <span className="text-sm font-bold text-green-500">
                        {discountPercentage.toFixed(1)}% OFF
                    </span>
                </div>
            </Link>

            <button
                type="button"
                onClick={handleAddToCart}
                disabled={stock <= 0}
                className={`mt-2 w-full rounded-lg py-3 text-sm font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a6cff]/50 active:scale-[0.99]
                    ${stock <= 0
                        ? "cursor-not-allowed bg-slate-400"
                        : added
                            ? "bg-emerald-600"
                            : "bg-[#0a6cff] hover:bg-[#0858d1]"
                    }`}
            >
                {stock <= 0
                    ? "Out of Stock"
                    : added
                        ? "✓ Added to Cart"
                        : "Add to Cart"
                }
            </button>
        </div>
    )
}
