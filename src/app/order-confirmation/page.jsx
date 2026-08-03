"use client";

import React from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import ProtectedRoute from "@/components/ProtectedRoute";
import Breadcrumb from "@/components/Breadcrumb";
import OrderConfirmationDetails from "@/components/OrderConfirmationDetails";
import { Package, ShoppingBag, PackageX } from "lucide-react";

export default function OrderConfirmationIndexPage() {
  const { orders } = useAuthStore();
  const latestOrder = orders.length > 0 ? orders[0] : null;

  if (!latestOrder) {
    return (
      <ProtectedRoute>
        <div className="pb-20 max-w-md mx-auto text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4 border border-indigo-100 dark:border-indigo-900/30">
            <PackageX className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-zinc-200 flex items-center justify-center gap-2">
            <PackageX className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
            No Recent Orders
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            You don't have any recent order confirmations to view.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-sm"
          >
            Start Shopping
          </Link>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="pb-20">
        <Breadcrumb
          items={[
            { label: "Orders", href: "/orders" },
            { label: `Order Confirmed (${latestOrder.id})` },
          ]}
        />
        <OrderConfirmationDetails order={latestOrder} />
      </div>
    </ProtectedRoute>
  );
}
