
import { Link } from "react-router-dom"

const categories = [
  { name: "Laptops", emoji: "💻", bg: "bg-blue-100", href: "/category/laptops" },
  { name: "Mens Shirts", emoji: "👕", bg: "bg-amber-100", href: "/category/mens-shirts" },
  { name: "Home & Living", emoji: "🛋️", bg: "bg-emerald-100", href: "/category/home-decoration" },
  { name: "Skin Care", emoji: "🧴", bg: "bg-pink-100", href: "/category/skin-care" },
  { name: "Sunglasses", emoji: "🕶️", bg: "bg-indigo-100", href: "/category/sunglasses" },
  { name: "Tablets", emoji: "📱", bg: "bg-indigo-100", href: "/category/tablets" },
]

export default function ShopByCategory({ items = categories }) {
  return (
    <section className="w-full py-8">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={`${item.bg} flex flex-col items-center rounded-xl px-3 pb-5 pt-6 text-slate-900 transition-transform duration-200 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
          >
            <div className="mb-5 flex h-24 items-center justify-center text-6xl sm:h-28">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full object-contain"
                />
              ) : (
                item.emoji
              )}
            </div>
            <span className="text-center text-sm font-semibold">
              {item.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
