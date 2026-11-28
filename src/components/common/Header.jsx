import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToggleTheme } from '../../redux/slices/ThemeSlice'
import { useDispatch, useSelector } from 'react-redux'
import {
  RiUser3Line,
  RiMoonFill,
  RiShoppingCart2Line,
  RiSearchLine,
  RiArrowDownSLine,
  RiArrowRightSLine,
  RiTruckLine,
  RiSunFill
} from "@remixicon/react";


const LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" }
]

const Badge = ({ count }) =>
  count > 0 ? (
    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0a6cff] px-1 text-[10px] font-bold leading-none text-white">
      {count > 99 ? "99+" : count}
    </span>
  ) : null;

// Label is hidden on phones (icon only) and shown from md upwards
const NavItem = ({ icon, label, ariaLabel, badge, onClick, Mode }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={ariaLabel || label}
    className={`relative flex items-center gap-2 rounded p-1 text-sm font-medium transition-colors hover:text-[#0a6cff] ${Mode === 'dark' ? 'text-white' : 'text-slate-800'
      }`}
  >
    <span className="relative text-xl">
      {icon}
      {badge !== undefined && <Badge count={badge} />}
    </span>
    {label && <span className="hidden md:inline">{label}</span>}
  </button>
)

export default function Header() {
  const nav = useNavigate()

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch()
  const Mode = useSelector((state) => state.theme.Mode)

  const handleSubmit = (e) => {
    e.preventDefault()

    let temp = new FormData(e.target)
    let SearchValue = temp.get("search")
    nav(`/search/${SearchValue}`)
    console.log(SearchValue)
  }
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  )


  let Categories = useSelector((state) => state.category)

  return (


    <header className={`relative z-30 w-full border-b font-sans transition-colors duration-300 ${Mode === 'dark'
      ? 'border-slate-700 bg-slate-900 text-white'
      : 'border-slate-100 bg-white text-slate-900'
      }`}>      {/* ================= TOP ROW: logo / search / actions ================= */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6 md:h-16 md:flex-nowrap md:gap-x-6 md:py-0 lg:gap-x-10 lg:px-7">
        {/* Logo */}
        <Link
          to="/"
          className="order-1 flex shrink-0 items-center gap-1"
          aria-label="ShopNow home"
        >

          <RiShoppingCart2Line color="blue" size={30} />
          <span className={`text-xl font-bold tracking-tight ${Mode == "light" ? "text-slate-900" : "text-amber-50"}  sm:text-2xl`}>
            Shop<span className="text-[#0a6cff]">Now</span>
          </span>
        </Link>

        {/* Actions */}


        <div
          className="order-2 ml-auto flex shrink-0 items-center gap-5 pr-2 sm:gap-6 md:order-3 md:ml-0 md:gap-7 lg:gap-8"
          role="group"
          aria-label="User actions"
        >
          <NavItem
            icon={<RiUser3Line />}
            label="Account"
            Mode={Mode}
            onClick={() => nav("/login")}
          />

          <NavItem
            icon={Mode === 'dark' ? <RiSunFill /> : <RiMoonFill />}
            ariaLabel={Mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            Mode={Mode}
            onClick={() => dispatch(ToggleTheme())}
          />

          <NavItem
            icon={<RiShoppingCart2Line />}
            label="Cart"
            badge={cartItems.length}
            Mode={Mode}
            onClick={() => nav('/cart')}
          />
        </div>

        {/* Search */}
        <form
          onSubmit={handleSubmit}
          role="search"
          className="order-3 flex w-full min-w-0 md:order-2 md:w-auto md:flex-1 md:justify-center"
        >
          <div className="flex w-full md:max-w-2xl">
            <input
              type="text"
              name="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for products, brands and more..."
              className={`h-10 w-full min-w-0 truncate rounded-l-md border border-r-0 px-3 text-sm outline-none sm:px-4 ${Mode === 'dark'
                ? 'border-slate-700 bg-slate-800 text-white placeholder-slate-400'
                : 'border-slate-200 bg-white text-slate-800 placeholder-slate-400'
                }`}

            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-10 w-12 shrink-0 items-center justify-center rounded-r-md bg-[#0a6cff] text-white transition-colors hover:bg-[#0858d1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a6cff]/50"
            >
              <RiSearchLine />
            </button>
          </div>
        </form>
      </div>

      {/* ================= BOTTOM ROW: categories / links / shipping ================= */}
      <nav
        aria-label="Main navigation"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2 sm:px-6 lg:gap-8 lg:px-7">
          {/* All Categories dropdown */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-haspopup="true"
              className="flex items-center gap-3 rounded-lg bg-[#0a6cff] px-4 py-2.5 text-sm font-semibold text-white  transition-colors hover:bg-[#0858d1] sm:gap-4 sm:px-5 lg:w-64 lg:justify-between"
            >
              <span className="flex items-center gap-3">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
                <span className="hidden sm:inline">All Categories</span>
                <span className="sm:hidden">Categories</span>
              </span>
              <RiArrowDownSLine className={`transition-all ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
              <>
                {/* click outside to close */}
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 z-10 cursor-default"
                />

                <ul className={`absolute left-0 top-full z-20 mt-2 max-h-80 w-64 overflow-y-auto rounded-xl border py-1 scrollbar-none shadow-lg ${Mode === 'dark'
                  ? 'border-slate-700 bg-slate-800'
                  : 'border-slate-200 bg-white'
                  }`}>
                  {Categories.allCategory.map((data, idx) => (
                    <Link to={`/category/${data.slug}`} key={idx}>
                      <button
                        type="button"
                        className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-slate-100 hover:text-[#0a6cff] ${Mode === 'dark'
                          ? 'text-white hover:bg-slate-700'
                          : 'text-slate-800'
                          }`}

                      >
                        {data.name}
                        <RiArrowRightSLine size={18} />
                      </button>
                    </Link>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Links (scroll sideways on small screens) */}
          <ul className="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto whitespace-nowrap lg:gap-10">
            {LINKS.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.href}
                  className={`text-sm font-semibold transition-colors hover:text-[#0a6cff] ${Mode === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Free shipping note */}
          <p className={`hidden shrink-0 items-center gap-2 text-sm font-medium lg:flex ${Mode === 'dark' ? 'text-white' : 'text-slate-800'
            }`}>
            <RiTruckLine />
            Free Shipping on Orders Above $9.99
          </p>
        </div>
      </nav>
    </header>

  );
}
