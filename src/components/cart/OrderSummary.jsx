
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  RiReceiptLine,
  RiInformationLine,
  RiLockLine,
  RiArrowRightLine,
  RiStore2Line,
  RiShieldCheckLine,
  RiRefreshLine,
  RiCustomerService2Line,
  RiBankCardLine,
} from "@remixicon/react";


/* ---------- Sub-components ---------- */
const Row = ({ label, info, children }) => (
  <div className="flex items-center justify-between text-base sm:text-lg">
    <span className="flex items-center gap-2 text-slate-700">
      {label}
      {info && <RiInformationLine className="h-4 w-4 text-slate-400" />}
    </span>
    {children}
  </div>
);

const Perk = ({ icon: Icon, title, subtitle }) => (
  <div className="flex flex-col items-center px-1 text-center">
    <span className="mb-2 text-blue-600">
      <Icon className="h-6 w-6" />
    </span>
    <span className="text-xs font-bold text-slate-800 sm:text-sm">
      {title}
    </span>
    <span className="text-xs text-slate-500 sm:text-sm">
      {subtitle}
    </span>
  </div>
);

/* ---------- Main Component ---------- */
export default function OrderSummary() {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const discount = cartItems.reduce(
    (total, item) =>
      total + Math.max(0, (item.mrp - item.price) * item.quantity),
    0
  );
  const shippingFee = subtotal > 0 ? 0 : 0;
  const total = subtotal + shippingFee;
  const handleCardNumber = (value) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 16);
    setCardNumber(cleaned.replace(/(.{4})/g, "$1 ").trim());
  };
  const handleExpiry = (value) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 4);
    setExpiry(
      cleaned.length > 2
        ? `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`
        : cleaned
    );
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    navigate("/checkout");
  };

  return (
    <aside className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

      {/* Title */}
      <h2 className="flex items-center gap-3 text-xl font-bold text-slate-900 sm:text-2xl">
        <RiReceiptLine className="h-7 w-7 text-blue-600" />
        Order Summary
      </h2>

      {/* Price Details */}
      <div className="mt-6 space-y-5">
        <Row label="Subtotal">
          <span className="font-semibold text-slate-900">
            {`$${(subtotal).toFixed(2)}`}
          </span>
        </Row>

        <Row label="Discount">
          <span className="font-semibold text-emerald-600">
            - {`$${(discount).toFixed(2)}`}
          </span>
        </Row>

        <Row label="Shipping Fee" info>
          {shippingFee === 0 ? (
            <span className="font-bold text-emerald-600">FREE</span>
          ) : (
            <span className="font-semibold text-slate-900">
              {`$${(shippingFee).toFixed(2)}`}
            </span>
          )}
        </Row>
      </div>

      <hr className="my-5 border-slate-200" />

      {/* Total */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-base font-bold text-slate-900 sm:text-lg">
          Total Amount
        </span>
        <span className="text-2xl font-bold text-slate-900 sm:text-3xl">
         {`$${(total).toFixed(2)}`}
        </span>
      </div>

      {/* Payment Method */}
      <div className="mt-6">
        <h3 className="mb-3 text-base font-bold text-slate-900">
          Payment Method
        </h3>

        <button
          type="button"
          onClick={() => setPaymentMethod("card")}
          className={`flex w-full items-center justify-between rounded-xl border p-3 transition ${
            paymentMethod === "card"
              ? "border-blue-600 bg-blue-50"
              : "border-slate-200 hover:border-blue-300"
          }`}
        >
          <span className="flex items-center gap-3">
            <RiBankCardLine className="h-6 w-6 text-blue-600" />
            <span className="text-sm font-semibold text-slate-800">
              Credit / Debit Card
            </span>
          </span>

          <span
            className={`h-4 w-4 rounded-full border-2 ${
              paymentMethod === "card"
                ? "border-blue-600 bg-blue-600 ring-2 ring-blue-100"
                : "border-slate-300"
            }`}
          />
        </button>

        {/* Card Details */}
        {paymentMethod === "card" && (
          <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="text-sm font-bold text-slate-800">
              Card Details
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Card Number
              </label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={(e) => handleCardNumber(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Expiry Date
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => handleExpiry(e.target.value)}
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  CVV
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="•••"
                  maxLength={4}
                  value={cvv}
                  onChange={(e) =>
                    setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Checkout */}
      <button
        type="button"
        onClick={handleCheckout}
        disabled={cartItems.length === 0}
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-base font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <RiLockLine className="h-4 w-4" />
        Proceed to Checkout
        <RiArrowRightLine className="h-4 w-4" />
      </button>

      {/* Continue Shopping */}
      <div className="my-4 flex items-center gap-4 text-sm text-slate-500">
        <span className="h-px flex-1 bg-slate-200" />
        or
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <button
        type="button"
        onClick={() => navigate("/")}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-blue-500 bg-white text-base font-semibold text-blue-600 transition hover:bg-blue-50"
      >
        <RiStore2Line className="h-5 w-5" />
        Continue Shopping
      </button>

      {/* Trust Badges */}
      <div className="mt-5 grid grid-cols-3 divide-x divide-slate-200 rounded-xl bg-blue-50/70 py-4">
        <Perk icon={RiShieldCheckLine} title="Secure" subtitle="Payments" />
        <Perk icon={RiRefreshLine} title="Easy Returns" subtitle="Within 7 Days" />
        <Perk icon={RiCustomerService2Line} title="24/7" subtitle="Support" />
      </div>
    </aside>
  );
}
