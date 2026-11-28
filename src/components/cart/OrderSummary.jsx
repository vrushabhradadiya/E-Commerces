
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

const Row = ({ label, info, children, Mode }) => (
  <div className="flex items-center justify-between text-base sm:text-lg">
    <span className={`flex items-center gap-2 ${Mode === "dark" ? "text-slate-300" : "text-slate-700"}`}>
      {label}
      {info && <RiInformationLine className="h-4 w-4 text-slate-400" />}
    </span>
    {children}
  </div>
);

const Perk = ({ icon: Icon, title, subtitle, Mode }) => (
  <div className="flex flex-col items-center px-1 text-center">
    <span className="mb-2 text-blue-600">
      <Icon className="h-6 w-6" />
    </span>
    <span className={`text-xs font-bold sm:text-sm ${Mode === "dark" ? "text-white" : "text-slate-800"}`}>
      {title}
    </span>
    <span className={`text-xs sm:text-sm ${Mode === "dark" ? "text-slate-400" : "text-slate-500"}`}>
      {subtitle}
    </span>
  </div>
);

export default function OrderSummary() {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const Mode = useSelector((state) => state.theme.Mode);

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const discount = cartItems.reduce((total, item) => total + Math.max(0, (item.mrp - item.price) * item.quantity), 0);
  const shippingFee = subtotal > 0 ? 0 : 0;
  const total = subtotal + shippingFee;

  const handleCardNumber = (value) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 16);
    setCardNumber(cleaned.replace(/(.{4})/g, "$1 ").trim());
  };

  const handleExpiry = (value) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 4);
    setExpiry(cleaned.length > 2 ? `${cleaned.slice(0, 2)}/${cleaned.slice(2)}` : cleaned);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    navigate("/checkout");
  };

  return (
    <aside className={`w-full max-w-md rounded-3xl border p-5 shadow-sm transition-colors sm:p-6 ${
      Mode === "dark"
        ? "border-slate-700 bg-slate-900"
        : "border-slate-200 bg-white"
    }`}>
      <h2 className={`flex items-center gap-3 text-xl font-bold sm:text-2xl ${Mode === "dark" ? "text-white" : "text-slate-900"}`}>
        <RiReceiptLine className="h-7 w-7 text-blue-600" />
        Order Summary
      </h2>

      <div className="mt-6 space-y-5">
        <Row label="Subtotal" Mode={Mode}>
          <span className={`font-semibold ${Mode === "dark" ? "text-white" : "text-slate-900"}`}>
            ${subtotal.toFixed(2)}
          </span>
        </Row>

        <Row label="Discount" Mode={Mode}>
          <span className="font-semibold text-emerald-500">
            - ${discount.toFixed(2)}
          </span>
        </Row>

        <Row label="Shipping Fee" info Mode={Mode}>
          {shippingFee === 0 ? (
            <span className="font-bold text-emerald-500">FREE</span>
          ) : (
            <span className={`font-semibold ${Mode === "dark" ? "text-white" : "text-slate-900"}`}>
              ${shippingFee.toFixed(2)}
            </span>
          )}
        </Row>
      </div>

      <hr className={`my-5 ${Mode === "dark" ? "border-slate-700" : "border-slate-200"}`} />

      <div className="flex items-center justify-between gap-3">
        <span className={`text-base font-bold sm:text-lg ${Mode === "dark" ? "text-white" : "text-slate-900"}`}>
          Total Amount
        </span>
        <span className={`text-2xl font-bold sm:text-3xl ${Mode === "dark" ? "text-white" : "text-slate-900"}`}>
          ${total.toFixed(2)}
        </span>
      </div>

      <div className="mt-6">
        <h3 className={`mb-3 text-base font-bold ${Mode === "dark" ? "text-white" : "text-slate-900"}`}>
          Payment Method
        </h3>

        <button
          type="button"
          onClick={() => setPaymentMethod("card")}
          className={`flex w-full items-center justify-between rounded-xl border p-3 transition ${
            paymentMethod === "card"
              ? Mode === "dark" ? "border-blue-500 bg-blue-950" : "border-blue-600 bg-blue-50"
              : Mode === "dark" ? "border-slate-700 bg-slate-800" : "border-slate-200 hover:border-blue-300"
          }`}
        >
          <span className="flex items-center gap-3">
            <RiBankCardLine className="h-6 w-6 text-blue-600" />
            <span className={`text-sm font-semibold ${Mode === "dark" ? "text-white" : "text-slate-800"}`}>
              Credit / Debit Card
            </span>
          </span>

          <span className={`h-4 w-4 rounded-full border-2 ${
            paymentMethod === "card" ? "border-blue-600 bg-blue-600 ring-2 ring-blue-300" : "border-slate-400"
          }`} />
        </button>

        {paymentMethod === "card" && (
          <div className={`mt-4 space-y-3 rounded-xl border p-4 ${
            Mode === "dark" ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-slate-50"
          }`}>
            <div className={`text-sm font-bold ${Mode === "dark" ? "text-white" : "text-slate-800"}`}>
              Card Details
            </div>

            {[
              { label: "Card Number", value: cardNumber, change: handleCardNumber, placeholder: "1234 5678 9012 3456", type: "text" },
              { label: "Expiry Date", value: expiry, change: handleExpiry, placeholder: "MM/YY", type: "text" },
              { label: "CVV", value: cvv, change: (value) => setCvv(value.replace(/\D/g, "").slice(0, 4)), placeholder: "•••", type: "password" },
            ].map((field, index) => (
              <div key={field.label}>
                <label className={`mb-1 block text-xs font-medium ${Mode === "dark" ? "text-slate-300" : "text-slate-600"}`}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  inputMode="numeric"
                  autoComplete={index === 0 ? "cc-number" : index === 1 ? "cc-exp" : "cc-csc"}
                  placeholder={field.placeholder}
                  maxLength={index === 0 ? 19 : index === 1 ? 5 : 4}
                  value={field.value}
                  onChange={(e) => field.change(e.target.value)}
                  className={`h-11 w-full rounded-lg border px-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${
                    Mode === "dark"
                      ? "border-slate-600 bg-slate-900 text-white placeholder:text-slate-500"
                      : "border-slate-200 bg-white text-slate-900"
                  }`}
                />
              </div>
            ))}
          </div>
        )}
      </div>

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

      <div className={`my-4 flex items-center gap-4 text-sm ${Mode === "dark" ? "text-slate-400" : "text-slate-500"}`}>
        <span className={`h-px flex-1 ${Mode === "dark" ? "bg-slate-700" : "bg-slate-200"}`} />
        or
        <span className={`h-px flex-1 ${Mode === "dark" ? "bg-slate-700" : "bg-slate-200"}`} />
      </div>

      <button
        type="button"
        onClick={() => navigate("/")}
        className={`flex h-12 w-full items-center justify-center gap-2 rounded-lg border text-base font-semibold transition ${
          Mode === "dark"
            ? "border-blue-500 bg-slate-900 text-blue-400 hover:bg-slate-800"
            : "border-blue-500 bg-white text-blue-600 hover:bg-blue-50"
        }`}
      >
        <RiStore2Line className="h-5 w-5" />
        Continue Shopping
      </button>

      <div className={`mt-5 grid grid-cols-3 divide-x rounded-xl py-4 ${
        Mode === "dark"
          ? "divide-slate-700 bg-slate-800"
          : "divide-slate-200 bg-blue-50/70"
      }`}>
        <Perk icon={RiShieldCheckLine} title="Secure" subtitle="Payments" Mode={Mode} />
        <Perk icon={RiRefreshLine} title="Easy Returns" subtitle="Within 7 Days" Mode={Mode} />
        <Perk icon={RiCustomerService2Line} title="24/7" subtitle="Support" Mode={Mode} />
      </div>
    </aside>
  );
}
