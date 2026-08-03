"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle,
  Copy,
  Check,
  Printer,
  Package,
  ShoppingBag,
  Truck,
  MapPin,
  CreditCard,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  Mail,
} from "lucide-react";

export default function OrderConfirmationDetails({ order }) {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const handleCopy = () => {
    if (order.id) {
      navigator.clipboard.writeText(order.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Calculate estimated delivery range (3-5 days from order date or today)
  const orderDateObj = order.date ? new Date(order.date) : new Date();
  const minDelivery = new Date(orderDateObj);
  minDelivery.setDate(minDelivery.getDate() + 3);
  const maxDelivery = new Date(orderDateObj);
  maxDelivery.setDate(maxDelivery.getDate() + 5);

  const formatDateString = (d) => {
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const trackingSteps = [
    { label: "Order Placed", date: formatDateString(orderDateObj), completed: true },
    { label: "Processing", date: "In Progress", current: true },
    { label: "Shipped", date: "Pending", completed: false },
    { label: "Delivered", date: `${formatDateString(minDelivery)} - ${formatDateString(maxDelivery)}`, completed: false },
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto print:max-w-none print:p-0">
      {/* Printable Header Notice (Visible only when printed) */}
      <div className="hidden print:block text-center border-b pb-4 mb-6">
        <h1 className="text-2xl font-bold">Official Purchase Receipt</h1>
        <p className="text-sm text-gray-500">Order Reference: {order.id}</p>
      </div>

      {/* Hero Success Card */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 sm:p-10 shadow-sm text-center space-y-6 relative overflow-hidden print:border-none print:shadow-none print:p-0">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle className="w-10 h-10 animate-bounce-short" />
        </div>

        <div className="space-y-2 max-w-xl mx-auto">
          <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200/50 dark:border-emerald-800/30">
            Payment Confirmed
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-zinc-50 tracking-tight pt-2">
            Thank you for your order!
          </h1>
          <p className="text-slate-500 dark:text-zinc-400 text-sm leading-relaxed">
            We've received your order and are currently preparing it for shipment.
            A confirmation receipt has been sent to your account email.
          </p>
        </div>

        {/* Order Reference Pill */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-slate-50 dark:bg-zinc-850/60 border border-slate-200/80 dark:border-zinc-800 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold">
          <span className="text-slate-400 dark:text-zinc-500">Order ID:</span>
          <span className="font-mono font-bold text-slate-900 dark:text-zinc-100">{order.id}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs px-2.5 py-1 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-700 dark:text-zinc-300 hover:text-indigo-600 transition-colors print:hidden"
            title="Copy Order ID"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" /> Copy
              </>
            )}
          </button>
        </div>

        {/* Estimated Delivery Banner */}
        <div className="bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                Estimated Delivery
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-zinc-100">
                {formatDateString(minDelivery)} – {formatDateString(maxDelivery)}
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-white dark:bg-zinc-800 px-3 py-1 rounded-xl border border-indigo-200/60 dark:border-indigo-800/40">
            Standard Delivery (3-5 Days)
          </span>
        </div>
      </div>

      {/* Order Progress Stepper (Hide in print) */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4 print:hidden">
        <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-base flex items-center gap-2">
          <Clock className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" /> Order Status & Progress
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative pt-2">
          {trackingSteps.map((step, idx) => (
            <div key={step.label} className="flex flex-col items-center text-center space-y-2 relative z-10">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step.completed
                    ? "bg-emerald-600 text-white"
                    : step.current
                    ? "bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-950"
                    : "bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-600"
                }`}
              >
                {step.completed ? <Check className="w-5 h-5" /> : idx + 1}
              </div>
              <div>
                <span
                  className={`text-xs font-bold block ${
                    step.completed || step.current
                      ? "text-slate-900 dark:text-zinc-100"
                      : "text-slate-400 dark:text-zinc-500"
                  }`}
                >
                  {step.label}
                </span>
                <span className="text-[11px] text-slate-400 dark:text-zinc-500 block">
                  {step.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Items Breakdown Table */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-lg flex items-center gap-2">
          <Package className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Items Summary ({order.items?.length || 0})
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-zinc-800">
          {order.items?.map((item) => (
            <div key={item.id || item.title} className="py-4 first:pt-0 last:pb-0 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-slate-100 dark:bg-zinc-800 overflow-hidden relative shrink-0 border border-slate-200/60 dark:border-zinc-800">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title || "Product"}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-bold">
                    Item
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <h4 className="font-bold text-slate-900 dark:text-zinc-100 text-sm truncate">
                  {item.title}
                </h4>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-zinc-400">
                  {item.selectedColor && (
                    <span>Color: <strong className="text-slate-700 dark:text-zinc-300">{item.selectedColor}</strong></span>
                  )}
                  {item.selectedSize && (
                    <span>Size: <strong className="text-slate-700 dark:text-zinc-300">{item.selectedSize}</strong></span>
                  )}
                  <span>Qty: <strong className="text-slate-700 dark:text-zinc-300">{item.quantity}</strong></span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="font-extrabold text-slate-900 dark:text-zinc-100 text-sm block">
                  ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                </span>
                {item.quantity > 1 && (
                  <span className="text-[11px] text-slate-400 dark:text-zinc-500">
                    ${(item.price || 0).toFixed(2)} each
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Address & Payment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shipping Information Card */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-3">
          <h4 className="font-bold text-slate-900 dark:text-zinc-100 text-sm flex items-center gap-2">
            <MapPin className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" /> Shipping Information
          </h4>
          <div className="text-xs text-slate-600 dark:text-zinc-300 space-y-1 leading-relaxed pt-1">
            <p className="font-bold text-slate-900 dark:text-zinc-100 text-sm">
              {order.shippingAddress?.fullName || "Valued Customer"}
            </p>
            <p>{order.shippingAddress?.street}</p>
            <p>
              {order.shippingAddress?.city}, {order.shippingAddress?.state}{" "}
              {order.shippingAddress?.zipCode}
            </p>
            <p>{order.shippingAddress?.country || "United States"}</p>
            {order.shippingAddress?.phone && (
              <p className="pt-1 text-slate-400 dark:text-zinc-500">
                Phone: {order.shippingAddress.phone}
              </p>
            )}
          </div>
        </div>

        {/* Payment & Billing Card */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-3">
          <h4 className="font-bold text-slate-900 dark:text-zinc-100 text-sm flex items-center gap-2">
            <CreditCard className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" /> Payment & Billing
          </h4>
          <div className="text-xs text-slate-600 dark:text-zinc-300 space-y-2 leading-relaxed pt-1">
            <div>
              <span className="text-slate-400 dark:text-zinc-500 block">Payment Method:</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400 text-sm">
                {order.paymentMethod || "Credit Card"}
              </span>
            </div>
            <div>
              <span className="text-slate-400 dark:text-zinc-500 block">Billing Recipient:</span>
              <p className="font-semibold text-slate-800 dark:text-zinc-200">
                {order.billingAddress?.fullName || order.shippingAddress?.fullName || "Same as shipping"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Breakdown Card */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <h4 className="font-bold text-slate-900 dark:text-zinc-100 text-base">
          Order Summary & Totals
        </h4>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-slate-600 dark:text-zinc-400">
            <span>Items Subtotal</span>
            <span className="font-semibold text-slate-900 dark:text-zinc-100">
              ${(order.subtotal || 0).toFixed(2)}
            </span>
          </div>

          {(order.discount || 0) > 0 && (
            <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
              <span>Discount Savings</span>
              <span className="font-semibold">-${(order.discount || 0).toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-slate-600 dark:text-zinc-400">
            <span>Shipping Charge</span>
            <span className="font-semibold text-slate-900 dark:text-zinc-100">
              {(order.shipping || 0) === 0 ? "FREE" : `$${order.shipping.toFixed(2)}`}
            </span>
          </div>

          <div className="flex justify-between text-slate-600 dark:text-zinc-400">
            <span>Estimated Tax</span>
            <span className="font-semibold text-slate-900 dark:text-zinc-100">
              ${(order.tax || 0).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between items-center border-t border-slate-100 dark:border-zinc-800 pt-3 mt-2">
            <span className="font-extrabold text-base text-slate-900 dark:text-zinc-50">
              Total Amount Paid
            </span>
            <span className="font-extrabold text-xl text-indigo-600 dark:text-indigo-400">
              ${(order.total || 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons (Hide in print view) */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 print:hidden">
        <button
          type="button"
          onClick={handlePrint}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 font-bold text-sm hover:bg-slate-50 dark:hover:bg-zinc-750 transition-colors shadow-sm"
        >
          <Printer className="w-4 h-4 text-slate-500" /> Print / Download Receipt
        </button>

        <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3">
          <Link
            href="/orders"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border border-indigo-200 dark:border-indigo-900/50 bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 font-bold text-sm hover:bg-indigo-100/60 dark:hover:bg-indigo-900/40 transition-colors"
          >
            <Package className="w-4 h-4" /> View All Orders
          </Link>
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-all shadow-md shadow-indigo-600/15"
          >
            <ShoppingBag className="w-4 h-4" /> Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
