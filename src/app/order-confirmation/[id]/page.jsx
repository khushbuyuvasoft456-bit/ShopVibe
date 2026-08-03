"use client";

import React, { use } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import ProtectedRoute from "@/components/ProtectedRoute";
import Breadcrumb from "@/components/Breadcrumb";
import OrderConfirmationDetails from "@/components/OrderConfirmationDetails";
import { PackageX, ShoppingBag } from "lucide-react";

export default function OrderConfirmationPage({ params }) {
  // Unwrap params using React.use() as per Next.js 15+ / 16 standard
  const resolvedParams = use(params);
  const orderId = resolvedParams?.id;

  const { orders, getOrderById } = useAuthStore();

  const order = getOrderById(orderId) || (orders.length > 0 ? orders[0] : null);

  if (!order) {
    return (
      <ProtectedRoute>
        <div className="pb-20 max-w-md mx-auto text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto mb-4 border border-rose-100 dark:border-rose-900/30">
            <PackageX className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-zinc-200 flex items-center justify-center gap-2">
            <PackageX className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0" />
            Order Not Found
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            We couldn't find an order matching reference #{orderId || "unknown"}.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Link
              href="/orders"
              className="px-5 py-2.5 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-bold rounded-xl text-sm"
            >
              Order History
            </Link>
            <Link
              href="/products"
              className="px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-sm"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="pb-20">
        <Breadcrumb
          items={[
            { label: "Checkout", href: "/checkout" },
            { label: `Order Confirmed (${order.id})` },
          ]}
        />
        <OrderConfirmationDetails order={order} />
      </div>
    </ProtectedRoute>
  );
}
