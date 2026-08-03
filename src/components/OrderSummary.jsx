"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Percent,
  X,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { useCartStore } from "@/store/useCartStore";


/**
 * OrderSummary Component
 * 
 * Renders the checkout summary including items list, calculations, coupon discount system,
 * free shipping progress bar, and dynamic action buttons.
 * 
 * @param {Object} props
 * @param {boolean} [props.showItems=false] - Whether to list the items inside the order
 * @param {boolean} [props.showCoupon=true] - Whether to show the promo code input form
 * @param {boolean} [props.isCheckout=false] - Whether the parent is the checkout page
 * @param {boolean} [props.isSubmitting=false] - Submission state of checkout form
 * @param {React.ReactNode} [props.customAction] - Custom button/action element to override the default
 * @param {React.ReactNode} [props.customFooter] - Custom footer links to override the default back/link
 */
export default function OrderSummary({
  showItems = false,
  showCoupon = true,
  isCheckout = false,
  isSubmitting = false,
  customAction = null,
  customFooter = null,
}) {
  const {
    items,
    couponCode,
    discountRate,
    applyCoupon,
    removeCoupon,
    getTotals,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponMessage, setCouponMessage] = useState(null);
  const [isItemsExpanded, setIsItemsExpanded] = useState(true);


  const totals = getTotals();
  const subtotalAfterDiscount = totals.subtotal - totals.discount;
  const freeShippingThreshold = 150;
  const isFreeShipping = subtotalAfterDiscount >= freeShippingThreshold;
  const percentToFreeShipping = Math.min(100, (subtotalAfterDiscount / freeShippingThreshold) * 100);
  const neededForFreeShipping = freeShippingThreshold - subtotalAfterDiscount;

  const handleApplyCoupon = () => {
    if (couponInput.trim()) {
      const result = applyCoupon(couponInput.trim());
      setCouponMessage({ success: result.success, text: result.message });
      if (result.success) {
        setCouponInput("");
      }
      setTimeout(() => setCouponMessage(null), 3000);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleApplyCoupon();
    }
  };

  const handleApplySuggestedCoupon = (code) => {
    const result = applyCoupon(code);
    setCouponMessage({ success: result.success, text: result.message });
    setTimeout(() => setCouponMessage(null), 3000);
  };

  return (
    <div className="border border-slate-100 dark:border-zinc-855 bg-white dark:bg-zinc-900 rounded-2xl p-6 space-y-6 lg:sticky lg:top-24 shadow-sm transition-all duration-300">
      <h3 className="font-bold text-slate-900 dark:text-zinc-50 text-lg flex items-center gap-2">
        Order Summary
      </h3>

      {/* Free Shipping Progress Bar */}
      {items.length > 0 && (
        <div className="space-y-2 bg-slate-50/50 dark:bg-zinc-850/20 border border-slate-100/50 dark:border-zinc-800/50 rounded-xl p-3.5 shadow-inner">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-600 dark:text-zinc-400">
              {isFreeShipping ? (
                <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-450 font-bold">
                  🎉 Free shipping unlocked!
                </span>
              ) : (
                <span>
                  Add <strong className="text-slate-800 dark:text-zinc-200">${neededForFreeShipping.toFixed(2)}</strong> more for free shipping
                </span>
              )}
            </span>
            <span className="text-[10px] font-bold text-slate-400 dark:text-zinc-500">
              {isFreeShipping ? "100%" : `${Math.round(percentToFreeShipping)}%`}
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                isFreeShipping ? "bg-emerald-500" : "bg-indigo-650"
              }`}
              style={{ width: `${percentToFreeShipping}%` }}
            />
          </div>
        </div>
      )}

      {/* Items Previews List (Collapsible) */}
      {showItems && items.length > 0 && (
        <div className="border-b border-slate-100 dark:border-zinc-850 pb-4">
          <button
            type="button"
            onClick={() => setIsItemsExpanded(!isItemsExpanded)}
            className="flex items-center justify-between w-full font-bold text-slate-800 dark:text-zinc-200 text-sm hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors focus:outline-none"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-slate-400" />
              Items in Order ({items.length})
            </span>
            {isItemsExpanded ? (
              <ChevronUp className="w-4 h-4 text-slate-450" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-455" />
            )}
          </button>

          {isItemsExpanded && (
            <div className="max-h-[220px] overflow-y-auto pr-1 mt-4 space-y-4 animate-in fade-in duration-300">
              {items.map((item, idx) => (
                <div key={idx} className="flex gap-3 items-center text-sm">
                  <div className="relative w-12 h-12 bg-slate-50 dark:bg-zinc-855 border border-slate-100 dark:border-zinc-800 rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-850 dark:text-zinc-200 truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-slate-450 dark:text-zinc-500 font-semibold flex flex-wrap gap-x-2 gap-y-0.5">
                      <span>Qty: {item.quantity}</span>
                      {item.selectedSize && <span>| Size: {item.selectedSize}</span>}
                      {item.selectedColor && <span>| Color: {item.selectedColor}</span>}
                    </p>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-zinc-50 shrink-0">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Calculations Breakdown */}
      <div className="space-y-3.5 text-sm font-semibold text-slate-650 dark:text-zinc-400 border-b border-slate-100 dark:border-zinc-850 pb-4">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="text-slate-900 dark:text-zinc-150">
            ${totals.subtotal.toFixed(2)}
          </span>
        </div>
        {totals.discount > 0 && (
          <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
            <span className="flex items-center gap-1">
              Discount {discountRate > 0 && `(${discountRate * 100}%)`}
            </span>
            <span>-${totals.discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="text-slate-900 dark:text-zinc-150">
            {totals.shipping === 0 ? (
              <span className="text-emerald-600 dark:text-emerald-450 font-bold">Free</span>
            ) : (
              `$${totals.shipping.toFixed(2)}`
            )}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Tax (8%)</span>
          <span className="text-slate-900 dark:text-zinc-150">
            ${totals.tax.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Final Total */}
      <div className="flex justify-between items-baseline font-bold text-slate-950 dark:text-white">
        <span className="text-base">Order Total</span>
        <span className="text-2xl font-extrabold text-indigo-650 dark:text-indigo-400">
          ${totals.total.toFixed(2)}
        </span>
      </div>

      {/* Coupon Field */}
      {showCoupon && (
        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-zinc-850">
          <label className="text-xs font-bold text-slate-700 dark:text-zinc-350 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5 text-slate-400" /> Promo Code
          </label>
          {couponCode ? (
            <div className="flex items-center justify-between bg-emerald-50/50 dark:bg-emerald-950/10 px-3.5 py-2.5 rounded-xl border border-emerald-100 dark:border-emerald-900/35 text-xs">
              <span className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400">
                <Percent className="w-3.5 h-3.5 animate-pulse" /> {couponCode} APPLIED
              </span>
              <button
                type="button"
                onClick={removeCoupon}
                className="p-0.5 text-slate-455 hover:text-rose-600 transition-colors"
                title="Remove coupon"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. SAVE10"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 px-3 py-2 text-sm bg-slate-50 dark:bg-zinc-855 border border-slate-150 dark:border-zinc-800 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-zinc-100 transition-all"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-950 transition-colors"
                >
                  Apply
                </button>
              </div>

              {/* Clickable suggested coupons */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] text-slate-450 dark:text-zinc-550 font-semibold uppercase tracking-wider">Try:</span>
                <button
                  type="button"
                  onClick={() => handleApplySuggestedCoupon("SAVE10")}
                  className="text-[11px] bg-slate-55 hover:bg-slate-100 dark:bg-zinc-850 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-300 font-bold px-2 py-0.5 rounded transition-all border border-slate-150 dark:border-zinc-800"
                >
                  SAVE10 (10% Off)
                </button>
                <button
                  type="button"
                  onClick={() => handleApplySuggestedCoupon("WELCOME20")}
                  className="text-[11px] bg-slate-55 hover:bg-slate-100 dark:bg-zinc-855 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-300 font-bold px-2 py-0.5 rounded transition-all border border-slate-150 dark:border-zinc-800"
                >
                  WELCOME20 (20% Off)
                </button>
              </div>
            </div>
          )}

          {couponMessage && (
            <p
              className={`text-xs font-semibold mt-1 animate-in slide-in-from-top-1 ${
                couponMessage.success ? "text-emerald-650" : "text-rose-500"
              }`}
            >
              {couponMessage.text}
            </p>
          )}
        </div>
      )}

      {/* Action Button Area */}
      <div className="space-y-3 pt-2">
        {customAction ? (
          customAction
        ) : isCheckout ? (
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-750 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 transform active:scale-98 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" /> Place Order
              </>
            )}
          </button>
        ) : (
          <Link
            href="/checkout"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-750 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 transform active:scale-98 transition-all"
          >
            Proceed to Checkout <ArrowRight className="w-4.5 h-4.5" />
          </Link>
        )}

        {/* Footer Area */}
        {customFooter ? (
          customFooter
        ) : isCheckout ? (
          <Link
            href="/cart"
            className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-650 text-center w-full transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Cart
          </Link>
        ) : (
          <p className="text-[11px] text-slate-450 dark:text-zinc-550 text-center leading-relaxed">
            Taxes and shipping fees calculated in real-time. Orders over $150
            qualify for free shipping.
          </p>
        )}
      </div>
    </div>
  );
}
