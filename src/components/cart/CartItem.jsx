
import { RiImageLine, RiSubtractLine, RiAddLine, RiDeleteBin6Line, RiCheckboxCircleLine, RiStarSFill } from "@remixicon/react";
import { useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../../redux/slices/cartSlice";

/* ---------- Helpers ---------- */
const percentOff = (price, mrp) =>
  Math.round(((mrp - price) / mrp) * 100);

/* ---------- Icons ---------- */
const Star = ({ fill }) => (
  <span className="relative inline-block h-[18px] w-[18px]">
    <RiStarSFill className="absolute inset-0 h-full w-full text-slate-200" />
    <span
      className="absolute inset-0 overflow-hidden"
      style={{ width: `${fill * 100}%` }}
    >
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

/* ---------- Sub-components ---------- */

const QtyStepper = ({ qty, onIncrease, onDecrease }) => (
  <div className="flex h-12 w-36 items-center overflow-hidden rounded-xl border border-slate-200 bg-white">
    <button
      type="button"
      onClick={onDecrease}
      disabled={qty <= 1}
      aria-label="Decrease quantity"
      className="flex h-full w-11 items-center justify-center text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300"
    >
      <RiSubtractLine className="h-4 w-4" />
    </button>

    <span className="flex h-full flex-1 items-center justify-center border-x border-slate-200 text-sm font-semibold text-slate-900">
      {qty}
    </span>

    <button
      type="button"
      onClick={onIncrease}
      aria-label="Increase quantity"
      className="flex h-full w-11 items-center justify-center text-slate-800 transition hover:bg-slate-50"
    >
      <RiAddLine className="h-4 w-4" />
    </button>
  </div>
);

const Price = ({ price, mrp }) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
    <span className="text-2xl font-bold text-slate-900">
      {`$${price}`}
    </span>

    <span className="text-base text-slate-400 line-through">
      {`$${mrp}`}
    </span>

    <span className="rounded-md bg-rose-500 px-2.5 py-1 text-xs font-bold text-white">
      {percentOff(price, mrp)}% OFF
    </span>
  </div>
);

const Actions = ({ qty, onIncrease, onDecrease, onRemove }) => (
  <div className="flex items-center gap-3">
    <QtyStepper
      qty={qty}
      onIncrease={onIncrease}
      onDecrease={onDecrease}
    />

    <button
      type="button"
      onClick={onRemove}
      aria-label="Remove item"
      className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
    >
      <RiDeleteBin6Line className="h-5 w-5" />
    </button>
  </div>
);

/* ---------- Main Component ---------- */

export default function CartItem({ product }) {
  const dispatch = useDispatch();

  const {
    _id,
    name,
    image,
    rating = 4.5,
    reviews = "12.8k",
    price,
    mrp,
    inStock = true,
    quantity
  } = product;

  const handleIncrease = () => {
    dispatch(increaseQuantity(_id));
  };

  const handleDecrease = () => {
    dispatch(decreaseQuantity(_id));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(_id));
  };

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex gap-4 sm:gap-6">

        {/* Image */}
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-slate-50 sm:h-32 sm:w-32 md:h-36 md:w-36">
          {image ? (
            <img
              src={image}
              alt={name}
              className="h-full w-full object-contain"
            />
          ) : (
            <RiImageLine className="h-10 w-10 text-slate-300" />
          )}
        </div>

        {/* Details */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 md:flex-row md:gap-6">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-slate-900 sm:text-xl md:text-2xl">
              {name}
            </h3>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500 sm:text-base">
              <Stars rating={rating} />
              <span>
                {rating} ({reviews} reviews)
              </span>
            </div>

            <p className={`mt-4 inline-flex items-center gap-2 text-base font-semibold ${
              inStock ? "text-emerald-600" : "text-rose-500"
            }`}>
              <RiCheckboxCircleLine className="h-5 w-5" />
              {inStock ? "In Stock" : "Out of Stock"}
            </p>
          </div>

          {/* Desktop */}
          <div className="hidden shrink-0 flex-col items-end gap-5 md:flex">
            <Price price={price} mrp={mrp} />

            <Actions
              qty={quantity}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              onRemove={handleRemove}
            />
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 md:hidden">
        <Price price={price} mrp={mrp} />

        <Actions
          qty={quantity}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
        />
      </div>
    </article>
  );
}
