"use client";

import React from "react";
import {
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
  CheckCircle2,
  QrCode,
  Building2,
  Info,
} from "lucide-react";
import Input from "@/components/Input";

// Helper function to identify card type based on number prefix
const detectCardBrand = (cardNumber = "") => {
  const clean = cardNumber.replace(/\s+/g, "");
  if (/^4/.test(clean)) return { brand: "Visa", icon: "VISA", bg: "bg-blue-600 text-white" };
  if (/^(5[1-5]|2[2-7])/.test(clean)) return { brand: "Mastercard", icon: "MC", bg: "bg-amber-600 text-white" };
  if (/^3[47]/.test(clean)) return { brand: "Amex", icon: "AMEX", bg: "bg-cyan-600 text-white" };
  if (/^6(?:011|5)/.test(clean)) return { brand: "Discover", icon: "DISC", bg: "bg-orange-600 text-white" };
  return { brand: "Unknown", icon: null, bg: null };
};

// Formatter for card number (groups of 4)
const formatCardNumber = (value) => {
  const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
  const matches = v.match(/\d{4,16}/g);
  const match = (matches && matches[0]) || "";
  const parts = [];

  for (let i = 0, len = match.length; i < len; i += 4) {
    parts.push(match.substring(i, i + 4));
  }

  if (parts.length) {
    return parts.join(" ");
  } else {
    return v;
  }
};

// Formatter for Expiration Date MM/YY
const formatExpiryDate = (value) => {
  const clear = value.replace(/[^0-9]/g, "");
  if (clear.length >= 3) {
    return `${clear.slice(0, 2)}/${clear.slice(2, 4)}`;
  }
  return clear;
};

export default function PaymentMethodSelection({
  register,
  errors,
  watch,
  setValue,
  touchedFields,
}) {
  const paymentMethod = watch("paymentMethod") || "card";
  const rawCardNumber = watch("cardDetails.cardNumber") || "";
  const cardBrand = detectCardBrand(rawCardNumber);

  const paymentMethodsList = [
    {
      id: "card",
      title: "Credit / Debit Card",
      subtitle: "Visa, Mastercard, Amex, Discover",
      icon: CreditCard,
      badge: "Popular",
    },
    {
      id: "paypal",
      title: "PayPal Express",
      subtitle: "Fast & secure checkout with PayPal",
      icon: Wallet,
    },
    {
      id: "upi",
      title: "UPI / Net Banking",
      subtitle: "Google Pay, PhonePe, Paytm, VPA",
      icon: QrCode,
    },
    {
      id: "digital_wallet",
      title: "Apple Pay / Google Pay",
      subtitle: "1-Click instant biometric payment",
      icon: Smartphone,
    },
    {
      id: "cod",
      title: "Cash on Delivery",
      subtitle: "Pay cash right upon delivery",
      icon: Building2,
    },
  ];

  const upiHandles = ["@okaxis", "@okhdfcbank", "@paytm", "@ybl", "@gpay"];

  const handleApplyUpiSuffix = (suffix) => {
    const current = watch("upiDetails.upiId") || "";
    const baseName = current.split("@")[0];
    if (baseName.trim()) {
      setValue("upiDetails.upiId", `${baseName.trim()}${suffix}`, { shouldValidate: true });
    } else {
      setValue("upiDetails.upiId", `user${suffix}`, { shouldValidate: true });
    }
  };

  return (
    <div className="border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl p-5 sm:p-6 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-zinc-50 text-lg flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Payment Method
        </h3>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2.5 py-1 rounded-full border border-emerald-200/50 dark:border-emerald-800/30">
          <Lock className="w-3.5 h-3.5" /> 256-Bit Encrypted
        </div>
      </div>

      {/* Payment Method Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {paymentMethodsList.map((method) => {
          const Icon = method.icon;
          const isSelected = paymentMethod === method.id;
          return (
            <label
              key={method.id}
              className={`relative flex flex-col p-4 border rounded-xl cursor-pointer transition-all duration-200 ${
                isSelected
                  ? "border-indigo-600 dark:border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 ring-1 ring-indigo-600 dark:ring-indigo-500 shadow-sm"
                  : "border-slate-200 dark:border-zinc-800 hover:bg-slate-50/80 dark:hover:bg-zinc-800/50"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={isSelected}
                onChange={() => setValue("paymentMethod", method.id, { shouldValidate: true })}
                className="sr-only"
              />

              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-indigo-600 text-white dark:bg-indigo-500"
                        : "bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400"
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 dark:text-zinc-100 block">
                      {method.title}
                    </span>
                  </div>
                </div>
                {method.badge && (
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-950 px-1.5 py-0.5 rounded">
                    {method.badge}
                  </span>
                )}
              </div>

              <p className="text-[12px] text-slate-500 dark:text-zinc-400 font-normal mt-2.5">
                {method.subtitle}
              </p>
            </label>
          );
        })}
      </div>

      {/* Sub-form Panels based on Selected Method */}
      <div className="pt-2">
        {/* 1. Credit / Debit Card Panel */}
        {paymentMethod === "card" && (
          <div className="space-y-4 bg-slate-50/70 dark:bg-zinc-850/40 p-4 sm:p-5 rounded-xl border border-slate-200/80 dark:border-zinc-800 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200/60 dark:border-zinc-800">
              <span className="text-xs font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-wider">
                Enter Card Details
              </span>
              <div className="flex items-center gap-1.5">
                {["VISA", "MC", "AMEX", "DISC"].map((b) => (
                  <span
                    key={b}
                    className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                      cardBrand.icon === b
                        ? cardBrand.bg
                        : "bg-slate-200 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400"
                    }`}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3.5">
              <Input
                label="Cardholder Name"
                placeholder="e.g. Jane Doe"
                error={errors.cardDetails?.cardHolder?.message}
                success={
                  touchedFields.cardDetails?.cardHolder && !errors.cardDetails?.cardHolder
                }
                required
                {...register("cardDetails.cardHolder")}
              />

              <div className="relative">
                <Input
                  label="Card Number"
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  error={errors.cardDetails?.cardNumber?.message}
                  success={
                    touchedFields.cardDetails?.cardNumber && !errors.cardDetails?.cardNumber
                  }
                  required
                  leftIcon={<CreditCard className="w-4.5 h-4.5" />}
                  value={rawCardNumber}
                  onChange={(e) => {
                    const formatted = formatCardNumber(e.target.value);
                    setValue("cardDetails.cardNumber", formatted, { shouldValidate: true });
                  }}
                />
                {cardBrand.icon && (
                  <div className="absolute right-3 top-[38px] pointer-events-none">
                    <span
                      className={`text-[11px] font-extrabold px-2 py-0.5 rounded ${cardBrand.bg}`}
                    >
                      {cardBrand.brand}
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Expiration Date"
                  placeholder="MM/YY"
                  maxLength={5}
                  error={errors.cardDetails?.cardExpiry?.message}
                  success={
                    touchedFields.cardDetails?.cardExpiry && !errors.cardDetails?.cardExpiry
                  }
                  required
                  value={watch("cardDetails.cardExpiry") || ""}
                  onChange={(e) => {
                    const formatted = formatExpiryDate(e.target.value);
                    setValue("cardDetails.cardExpiry", formatted, { shouldValidate: true });
                  }}
                />

                <Input
                  label="CVV / CVC"
                  placeholder="123"
                  type="password"
                  maxLength={4}
                  error={errors.cardDetails?.cardCvv?.message}
                  success={
                    touchedFields.cardDetails?.cardCvv && !errors.cardDetails?.cardCvv
                  }
                  required
                  rightIcon={<Lock className="w-4 h-4 text-slate-400" />}
                  {...register("cardDetails.cardCvv")}
                />
              </div>

              <div className="pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    {...register("cardDetails.saveCard")}
                  />
                  Save card securely for future purchases
                </label>
              </div>
            </div>
          </div>
        )}

        {/* 2. PayPal Panel */}
        {paymentMethod === "paypal" && (
          <div className="space-y-4 bg-slate-50/70 dark:bg-zinc-850/40 p-4 sm:p-5 rounded-xl border border-slate-200/80 dark:border-zinc-800 animate-in fade-in duration-200">
            <div className="flex items-center gap-3 bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg border border-blue-200/50 dark:border-blue-800/30 text-blue-800 dark:text-blue-300 text-xs">
              <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
              <span>
                You will be redirected to PayPal to complete your purchase securely.
              </span>
            </div>

            <Input
              label="PayPal Account Email"
              type="email"
              placeholder="e.g. yourname@domain.com"
              error={errors.paypalDetails?.paypalEmail?.message}
              success={
                touchedFields.paypalDetails?.paypalEmail && !errors.paypalDetails?.paypalEmail
              }
              required
              leftIcon={<Wallet className="w-4.5 h-4.5" />}
              {...register("paypalDetails.paypalEmail")}
            />
          </div>
        )}

        {/* 3. UPI / Net Banking Panel */}
        {paymentMethod === "upi" && (
          <div className="space-y-4 bg-slate-50/70 dark:bg-zinc-850/40 p-4 sm:p-5 rounded-xl border border-slate-200/80 dark:border-zinc-800 animate-in fade-in duration-200">
            <Input
              label="Virtual Payment Address (UPI ID)"
              placeholder="e.g. username@okicici or 9876543210@paytm"
              error={errors.upiDetails?.upiId?.message}
              success={touchedFields.upiDetails?.upiId && !errors.upiDetails?.upiId}
              required
              leftIcon={<QrCode className="w-4.5 h-4.5" />}
              {...register("upiDetails.upiId")}
            />

            <div>
              <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400 block mb-1.5">
                Quick Handle Selector:
              </span>
              <div className="flex flex-wrap gap-2">
                {upiHandles.map((handle) => (
                  <button
                    key={handle}
                    type="button"
                    onClick={() => handleApplyUpiSuffix(handle)}
                    className="text-xs px-2.5 py-1 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-700 dark:text-zinc-300 font-medium hover:border-indigo-500 hover:text-indigo-600 transition-colors"
                  >
                    {handle}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. Digital Wallet (Apple Pay / Google Pay) Panel */}
        {paymentMethod === "digital_wallet" && (
          <div className="space-y-4 bg-slate-50/70 dark:bg-zinc-850/40 p-4 sm:p-5 rounded-xl border border-slate-200/80 dark:border-zinc-800 animate-in fade-in duration-200 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 flex items-center justify-center mx-auto">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-zinc-100">
                Express Digital Wallet
              </h4>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                Use your device's biometric authentication (Face ID / Touch ID / Fingerprint) to complete payment instantly at order submission.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-full">
              <CheckCircle2 className="w-4 h-4" /> Ready for 1-Click Checkout
            </div>
          </div>
        )}

        {/* 5. Cash on Delivery Panel */}
        {paymentMethod === "cod" && (
          <div className="space-y-3 bg-amber-50/60 dark:bg-amber-950/20 p-4 sm:p-5 rounded-xl border border-amber-200/70 dark:border-amber-900/30 animate-in fade-in duration-200">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200 uppercase tracking-wider">
                  Cash on Delivery Terms
                </h4>
                <p className="text-xs text-amber-800 dark:text-amber-300/90 leading-relaxed">
                  You can pay cash directly to the delivery agent when your order arrives. Please ensure exact cash change is available upon delivery.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Trust Badges */}
      <div className="pt-2 border-t border-slate-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 dark:text-zinc-500">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-500" /> Buyer Protection Guaranteed
        </span>
        <span className="flex items-center gap-1">
          PCI-DSS Level 1 Compliant
        </span>
      </div>
    </div>
  );
}
