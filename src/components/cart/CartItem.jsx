
import { RiImageLine, RiSubtractLine, RiAddLine, RiDeleteBin6Line, RiCheckboxCircleLine, RiStarSFill } from "@remixicon/react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../../redux/slices/cartSlice";

const percentOff = (price, mrp) =>
  Math.round(((mrp - price) / mrp) * 100);

const Star = ({ fill }) => (
  <span className="relative inline-block h-[18px] w-[18px]">
    <RiStarSFill className="absolute inset-0 h-full w-full text-slate-300" />
    <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
      <RiStarSFill className="h-[18px] w-[18px] text-amber-400" />
    </span>
  </span>
);

const Stars = ({ rating }) => (
  <div className="flex" role="img" aria-label={`${rating} out of 5 stars`}>
    {[0, 1, 2, 3, 4].map((i) => (
      <Star key={i} fill={Math.max(0, Math.min(1, rating - i))} />
    ))}
  </div>
);

const QtyStepper = ({ qty, onIncrease, onDecrease, Mode }) => (
  <div className={`flex h-12 w-36 items-center overflow-hidden rounded-xl border ${Mode === "dark" ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`}>
    <button type="button" onClick={onDecrease} disabled={qty <= 1} aria-label="Decrease quantity" className={`flex h-full w-11 items-center justify-center transition ${Mode === "dark" ? "text-white hover:bg-slate-700 disabled:text-slate-600" : "text-slate-800 hover:bg-slate-50 disabled:text-slate-300"}`}>
      <RiSubtractLine className="h-4 w-4" />
    </button>
    <span className={`flex h-full flex-1 items-center justify-center border-x text-sm font-semibold ${Mode === "dark" ? "border-slate-700 text-white" : "border-slate-200 text-slate-900"}`}>
      {qty}
    </span>
    <button type="button" onClick={onIncrease} aria-label="Increase quantity" className={`flex h-full w-11 items-center justify-center transition ${Mode === "dark" ? "text-white hover:bg-slate-700" : "text-slate-800 hover:bg-slate-50"}`}>
      <RiAddLine className="h-4 w-4" />
    </button>
  </div>
);

const Price = ({ price, mrp, Mode }) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
    <span className={`text-2xl font-bold ${Mode === "dark" ? "text-white" : "text-slate-900"}`}>
      {`$${price}`}
    </span>
    <span className="text-base text-slate-400 line-through">{`$${mrp}`}</span>
    <span className="rounded-md bg-rose-500 px-2.5 py-1 text-xs font-bold text-white">
      {percentOff(price, mrp)}% OFF
    </span>
  </div>
);

const Actions = ({ qty, onIncrease, onDecrease, onRemove, Mode }) => (
  <div className="flex items-center gap-3">
    <QtyStepper qty={qty} onIncrease={onIncrease} onDecrease={onDecrease} Mode={Mode} />
    <button type="button" onClick={onRemove} aria-label="Remove item" className={`flex h-12 w-12 items-center justify-center rounded-xl border transition ${Mode === "dark" ? "border-slate-700 bg-slate-800 text-white hover:border-rose-500 hover:bg-rose-950 hover:text-rose-400" : "border-slate-200 bg-slate-50 text-slate-800 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"}`}>
      <RiDeleteBin6Line className="h-5 w-5" />
    </button>
  </div>
);

export default function CartItem({ product }) {
  const dispatch = useDispatch();
  const Mode = useSelector((state) => state.theme.Mode);

  const { _id, name, image, rating = 4.5, reviews = "12.8k", price, mrp, inStock = true, quantity } = product;

  const handleIncrease = () => dispatch(increaseQuantity(_id));
  const handleDecrease = () => dispatch(decreaseQuantity(_id));
  const handleRemove = () => dispatch(removeFromCart(_id));

  return (
    <article className={`rounded-3xl border p-4 shadow-sm sm:p-6 ${Mode === "dark" ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
      <div className="flex gap-4 sm:gap-6">
        <div className={`flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl sm:h-32 sm:w-32 md:h-36 md:w-36 ${Mode === "dark" ? "bg-slate-800" : "bg-slate-50"}`}>
          {image ? <img src={image} alt={name} className="h-full w-full object-contain" /> : <RiImageLine className="h-10 w-10 text-slate-400" />}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 md:flex-row md:gap-6">
          <div className="min-w-0">
            <h3 className={`text-lg font-bold sm:text-xl md:text-2xl ${Mode === "dark" ? "text-white" : "text-slate-900"}`}>
              {name}
            </h3>
            <div className={`mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-base ${Mode === "dark" ? "text-slate-400" : "text-slate-500"}`}>
              <Stars rating={rating} />
              <span>{rating} ({reviews} reviews)</span>
            </div>
            <p className={`mt-4 inline-flex items-center gap-2 text-base font-semibold ${inStock ? "text-emerald-500" : "text-rose-500"}`}>
              <RiCheckboxCircleLine className="h-5 w-5" />
              {inStock ? "In Stock" : "Out of Stock"}
            </p>
          </div>

          <div className="hidden shrink-0 flex-col items-end gap-5 md:flex">
            <Price price={price} mrp={mrp} Mode={Mode} />
            <Actions qty={quantity} onIncrease={handleIncrease} onDecrease={handleDecrease} onRemove={handleRemove} Mode={Mode} />
          </div>
        </div>
      </div>

      <div className={`mt-5 flex flex-wrap items-center justify-between gap-4 border-t pt-5 md:hidden ${Mode === "dark" ? "border-slate-800" : "border-slate-100"}`}>
        <Price price={price} mrp={mrp} Mode={Mode} />
        <Actions qty={quantity} onIncrease={handleIncrease} onDecrease={handleDecrease} onRemove={handleRemove} Mode={Mode} />
      </div>
    </article>
  );
}
