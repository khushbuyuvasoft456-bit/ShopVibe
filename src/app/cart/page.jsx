"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, ShoppingBag, Heart } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import Breadcrumb from "@/components/Breadcrumb";
import OrderSummary from "@/components/OrderSummary";

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
  } = useCartStore();

  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const handleQtyChange = (productId, qty, color, size) => {
    updateQuantity(productId, qty, color, size);
  };

  if (items.length === 0) {
    return (
      <div className="pb-20">
        <Breadcrumb items={[{ label: "Shopping Cart" }]} />
        <div className="text-center py-20 bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-3xl p-8 max-w-lg mx-auto mt-6 shadow-sm">
          <ShoppingBag className="w-16 h-16 text-slate-350 mx-auto mb-4 animate-bounce" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight">
            Your cart is empty
          </h2>
          <p className="text-sm text-slate-500 dark:text-zinc-450 mt-2">
            Looks like you haven't added anything to your cart yet. Explore our
            latest arrivals to find something special!
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex items-center justify-center px-6 py-3 bg-indigo-650 hover:bg-indigo-750 text-white font-bold rounded-xl shadow-md transition-all transform active:scale-95"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <Breadcrumb items={[{ label: "Shopping Cart" }]} />

      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-zinc-50 tracking-tight mt-2">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        {/* Left Side: Items list (8 columns) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="border border-slate-100 dark:border-zinc-850 bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden p-4 sm:p-6 space-y-6">
            {items.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${idx}`}
                className="flex gap-4 sm:gap-6 py-6 first:pt-0 last:pb-0 border-b last:border-none border-slate-100 dark:border-zinc-850 items-center"
              >
                {/* Thumbnail */}
                <Link
                  href={`/products/${item.product.id}`}
                  className="relative w-20 sm:w-24 aspect-square bg-slate-50 dark:bg-zinc-850 rounded-xl overflow-hidden border border-slate-100 dark:border-zinc-800 shrink-0"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="96px"
                    className="object-cover object-center"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.product.id}`}
                    className="block font-bold text-slate-800 dark:text-zinc-100 text-sm sm:text-base hover:text-indigo-600 dark:hover:text-indigo-400 truncate"
                  >
                    {item.product.name}
                  </Link>

                  {/* Selected Variants */}
                  <div className="flex flex-wrap gap-2.5 mt-1.5 text-xs font-semibold text-slate-450 dark:text-zinc-500">
                    {item.selectedColor && (
                      <span className="bg-slate-50 dark:bg-zinc-850 px-2 py-0.5 rounded-md">
                        Color: {item.selectedColor}
                      </span>
                    )}
                    {item.selectedSize && (
                      <span className="bg-slate-50 dark:bg-zinc-850 px-2 py-0.5 rounded-md">
                        Size: {item.selectedSize}
                      </span>
                    )}
                  </div>

                  {/* Quantity & Delete wrapper */}
                  <div className="flex items-center gap-4 mt-4">
                    {/* Quantity selectors */}
                    <div className="flex items-center justify-between border border-slate-200 dark:border-zinc-800 rounded-lg px-3 py-1 bg-white dark:bg-zinc-900 w-24 text-xs font-bold">
                      <button
                        onClick={() =>
                          handleQtyChange(
                            item.product.id,
                            item.quantity - 1,
                            item.selectedColor,
                            item.selectedSize,
                          )
                        }
                        className="text-slate-500 hover:text-slate-850"
                      >
                        -
                      </button>
                      <span className="text-slate-850 dark:text-zinc-100">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleQtyChange(
                            item.product.id,
                            item.quantity + 1,
                            item.selectedColor,
                            item.selectedSize,
                          )
                        }
                        className="text-slate-500 hover:text-slate-850"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() =>
                        removeItem(
                          item.product.id,
                          item.selectedColor,
                          item.selectedSize,
                        )
                      }
                      className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        if (!isInWishlist(item.product.id)) {
                          toggleWishlist(item.product);
                        }
                        removeItem(
                          item.product.id,
                          item.selectedColor,
                          item.selectedSize,
                        );
                      }}
                      className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                      title="Move to Wishlist"
                      aria-label="Move to wishlist"
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Price tag */}
                <div className="text-right shrink-0">
                  <span className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-zinc-50 block">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                  <span className="text-[11px] text-slate-400 font-semibold block mt-0.5">
                    ${item.product.price.toFixed(2)} each
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Sticky Checkout Summary (4 columns) */}
        <div className="lg:col-span-4">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
