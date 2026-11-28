
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { SetError, SetLoading, SetProduct } from "../redux/slices/SingleProductSlices";
import { addToCart } from "../redux/slices/cartSlice";
import axios from "axios";

const PATHS = {
  heart: "M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z",
  cart: "M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6M10 20.5h.01M18 20.5h.01",
  truck: "M2 6h12v10H2zM14 9h4l4 4v3h-8zM5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M16 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",
  shield: "M12 3 4 6v6c0 5 3.4 8 8 9.5 4.6-1.5 8-4.5 8-9.5V6zM8.5 12l2.5 2.5 4.5-5",
  refresh: "M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4",
  expand: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
  minus: "M5 12h14",
  plus: "M12 5v14M5 12h14"
};

const Icon = ({ name, className = "h-5 w-5", fill = "none" }) => (
  <svg viewBox="0 0 24 24" className={className} fill={fill} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
);

const FEATURES = [
  { icon: "truck", title: "Free Shipping", text: "Above ₹999" },
  { icon: "shield", title: "Secure Payments", text: "100% Secure" },
  { icon: "refresh", title: "Easy Returns", text: "Within 7 Days" }
];

export default function ProductDetail() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { Product, Loading, Error } = useSelector((state) => state.singleProduct);
  const Mode = useSelector((state) => state.theme.Mode);

  const IsDark = Mode === "dark";

  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!inStock || qty < 1 || qty > Product.stock) return;

    const cartProduct = {
      _id: Product.id,
      name: Product.title,
      image: Product.thumbnail || Product.images?.[0],
      rating: Product.rating,
      reviews: Product.reviews?.length || 0,
      price: Product.price,
      mrp: Number((Product.price / (1 - Product.discountPercentage / 100)).toFixed(2)),
      inStock: Product.stock > 0,
      stock: Product.stock,
      quantity: qty
    };

    dispatch(addToCart(cartProduct));
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const handleBuyNow = () => {
    if (!inStock || qty < 1 || qty > Product.stock) return;
    handleAddToCart();
    navigate("/checkout");
  };

  useEffect(() => {
    const FetchProduct = async () => {
      try {
        dispatch(SetLoading(true));
        dispatch(SetError(null));
        setActive(0);
        setQty(1);

        const result = await axios.get(`https://dummyjson.com/products/${id}`);
        dispatch(SetProduct(result.data));
      } catch (error) {
        dispatch(SetError(error.response?.data?.message || error.message));
      } finally {
        dispatch(SetLoading(false));
      }
    };

    FetchProduct();
  }, [id, dispatch]);

  const Skeleton = IsDark
    ? "bg-slate-700"
    : "bg-slate-200";

  if (Loading) {
    return (
      <section className={`mx-auto w-full max-w-7xl rounded-2xl p-4 animate-pulse sm:p-6 ${IsDark ? "bg-slate-900" : "bg-white"}`}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-5 lg:gap-10">
          <div className="flex flex-col gap-3 md:col-span-2 lg:flex-row-reverse">
            <div className={`aspect-square w-full rounded-2xl lg:flex-1 ${Skeleton}`} />
            <div className="flex gap-3 lg:w-24 lg:flex-col">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className={`h-16 w-16 shrink-0 rounded-xl lg:h-24 lg:w-24 ${Skeleton}`} />
              ))}
            </div>
          </div>

          <div className="col-span-3 min-w-0">
            <div className={`h-9 w-3/4 rounded-lg ${Skeleton}`} />
            <div className={`mt-4 h-5 w-48 rounded ${Skeleton}`} />
            <div className="mt-5 flex gap-3">
              <div className={`h-10 w-32 rounded ${Skeleton}`} />
              <div className={`h-7 w-24 rounded ${Skeleton}`} />
              <div className={`h-7 w-20 rounded-full ${Skeleton}`} />
            </div>
            <div className="mt-5 space-y-2">
              <div className={`h-4 w-full rounded ${Skeleton}`} />
              <div className={`h-4 w-full rounded ${Skeleton}`} />
              <div className={`h-4 w-2/3 rounded ${Skeleton}`} />
            </div>
            <div className={`mt-5 h-24 rounded-lg ${Skeleton}`} />
            <div className={`mt-5 h-12 rounded-lg ${Skeleton}`} />
            <div className={`mt-4 h-12 rounded-lg ${Skeleton}`} />
          </div>
        </div>
      </section>
    );
  }

  if (Error) {
    return (
      <div className={`p-10 text-center ${IsDark ? "bg-slate-950 text-red-400" : "bg-slate-100 text-red-500"}`}>
        {Error}
      </div>
    );
  }

  if (!Product) {
    return (
      <div className={`p-10 text-center ${IsDark ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-900"}`}>
        Product not found
      </div>
    );
  }

  const images = Product.images || [];
  const inStock = Product.stock > 0;

  const dimensions = {
    Depth: Product.dimensions?.depth,
    Height: Product.dimensions?.height,
    Width: Product.dimensions?.width
  };

  const TextMuted = IsDark ? "text-slate-400" : "text-slate-500";
  const Border = IsDark ? "border-slate-700" : "border-slate-200";
  const SecondaryBg = IsDark ? "bg-slate-800" : "bg-slate-50";

  return (
    <section className={`mx-auto w-full max-w-7xl  p-4 font-sans transition-colors duration-300 sm:p-6 ${IsDark ? "bg-slate-900 text-white" : "bg-white text-slate-900"}`}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-5 lg:gap-10">

        <div className="flex w-full flex-col gap-3 md:col-span-2 lg:flex-row-reverse">
          <div className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl lg:flex-1 ${SecondaryBg}`}>
            {images[active] ? (
              <img src={images[active]} alt={Product.title} className="h-full w-full object-contain" />
            ) : (
              <span className={TextMuted}>No image</span>
            )}

            <span className="absolute left-3 top-3 rounded-md bg-green-600 px-3 py-1 text-sm font-semibold text-white">
              Best Seller
            </span>

            <button type="button" onClick={() => setLiked(!liked)} className={`absolute right-3 top-3 rounded-full p-2.5 shadow-sm transition-colors hover:text-red-500 ${IsDark ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}>
              <Icon name="heart" className={`h-5 w-5 ${liked ? "text-red-500" : ""}`} fill={liked ? "currentColor" : "none"} />
            </button>

            <button type="button" aria-label="Zoom image" className={`absolute bottom-3 right-3 rounded-full p-2.5 shadow-sm ${IsDark ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}>
              <Icon name="expand" />
            </button>
          </div>

          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto lg:w-24 lg:flex-col lg:overflow-visible">
              {images.map((src, i) => (
                <button key={src} type="button" onClick={() => setActive(i)} className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 lg:h-24 lg:w-24 ${SecondaryBg} ${active === i ? "border-[#0a6cff]" : Border}`}>
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="col-span-3 min-w-0">
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl lg:text-4xl">
            {Product.title}
          </h1>

          <div className={`mt-2 flex flex-wrap items-center gap-2 text-sm ${TextMuted}`}>
            <div className="relative flex text-xl">
              <div className="text-gray-500">★★★★★</div>
              <div className="absolute left-0 top-0 overflow-hidden text-yellow-400" style={{ width: `${(Product.rating / 5) * 100}%` }}>
                ★★★★★
              </div>
            </div>
            <span>{Product.rating.toFixed(1)} ({Product.reviews?.length || 0} reviews)</span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-3xl font-bold sm:text-4xl">${Product.price}</span>
            <span className={`text-lg line-through ${TextMuted}`}>
              ${(Product.price / (1 - Product.discountPercentage / 100)).toFixed(2)}
            </span>
            <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-bold text-white">
              {Product.discountPercentage.toFixed(1)}% OFF
            </span>
          </div>

          <p className={`mt-4 ${IsDark ? "text-slate-300" : "text-slate-700"}`}>
            {Product.description}
          </p>

          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {Object.keys(dimensions).map((label) => (
              <div key={label} className="flex gap-1">
                <dt className="font-semibold">{label}:</dt>
                <dd className={TextMuted}>{dimensions[label] ?? "N/A"}</dd>
              </div>
            ))}
          </dl>

          <div className={`mt-5 grid grid-cols-1 gap-4 border-y py-4 sm:grid-cols-3 sm:gap-0 sm:divide-x ${Border} ${IsDark ? "sm:divide-slate-700" : "sm:divide-slate-200"}`}>
            {FEATURES.map((f) => (
              <div key={f.title} className="flex items-center gap-3 sm:justify-center sm:px-3">
                <Icon name={f.icon} className={`h-8 w-8 shrink-0 ${IsDark ? "text-slate-300" : "text-slate-700"}`} />
                <div className="text-sm leading-tight">
                  <p className="font-medium">{f.title}</p>
                  <p className={TextMuted}>{f.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-medium ${inStock ? "border-green-500/30 bg-green-500/10 text-green-500" : "border-red-500/30 bg-red-500/10 text-red-500"}`}>
              <span className={`h-2 w-2 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"}`} />
              {inStock ? "In Stock" : "Out of Stock"}
            </span>
            {inStock && <span className={TextMuted}>Ready to ship</span>}
          </div>

          <div className="mt-4 grid grid-cols-[auto_1fr] gap-3 sm:grid-cols-[auto_1fr_auto]">
            <div className={`flex items-center rounded-lg border ${Border}`}>
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1} className="p-3 disabled:opacity-40">
                <Icon name="minus" className="h-4 w-4" />
              </button>

              <span className="w-8 text-center font-medium">{qty}</span>

              <button type="button" aria-label="Increase quantity" onClick={() => setQty(Math.min(Product.stock, qty + 1))} disabled={!inStock || qty >= Product.stock} className="p-3 disabled:opacity-40">
                <Icon name="plus" className="h-4 w-4" />
              </button>
            </div>

            <button type="button" onClick={handleAddToCart} disabled={!inStock} className="flex items-center justify-center gap-2 rounded-lg bg-[#0a6cff] px-4 py-3 font-semibold text-white hover:bg-[#0858d1] disabled:cursor-not-allowed disabled:bg-slate-500">
              <Icon name="cart" />
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>
          </div>

          <button type="button" onClick={handleBuyNow} disabled={!inStock} className="mt-3 w-full rounded-lg bg-yellow-400 px-4 py-3 font-bold text-slate-900 hover:bg-yellow-300 disabled:bg-slate-500 disabled:text-slate-300">
            Buy Now at ${(Product.price * qty).toFixed(2)}
          </button>

          {inStock && Product.stock <= 10 && (
            <p className={`mt-3 flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium ${IsDark ? "bg-blue-500/10 text-blue-300" : "bg-blue-50 text-slate-700"}`}>
              <Icon name="bolt" className="h-4 w-4 text-amber-500" fill="currentColor" />
              Hurry! Only <span className="text-[#0a6cff]">{Product.stock}</span> items left in stock!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
