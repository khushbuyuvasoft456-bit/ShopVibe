"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User,
  ShoppingBag,
  Heart,
  Package,
  MapPin,
  Receipt,
  Phone,
  CheckCircle,
  Copy,
  ArrowRight,
  LogOut,
  Clock,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  Edit3,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuthStore } from "@/store/useAuthStore";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import ProtectedRoute from "@/components/ProtectedRoute";
import Breadcrumb from "@/components/Breadcrumb";
import Input from "@/components/Input";
import Button from "@/components/Button";

const profileSchema = z.object({
  name: z.string().min(1, { message: "Full Name is required." }),
  phone: z.string().optional(),
});

const addressSchema = z.object({
  fullName: z.string().min(1, { message: "Contact Name is required." }),
  phone: z.string().min(1, { message: "Contact Phone is required." }),
  street: z.string().min(1, { message: "Street Address is required." }),
  city: z.string().min(1, { message: "City is required." }),
  state: z.string().min(1, { message: "State is required." }),
  zipCode: z.string().min(1, { message: "ZIP Code is required." }),
  country: z.string().default("United States"),
});

export default function DashboardPage() {
  const router = useRouter();
  const { user, orders, updateProfile, updateAddress, logout } = useAuthStore();
  const { items: cartItems, getTotals, addToCart } = useCartStore();
  const { items: wishlistItems, toggleWishlist } = useWishlistStore();

  const [activeTab, setActiveTab] = useState("overview");

  // Form states & feedback notifications
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);

  const [isUpdatingShipping, setIsUpdatingShipping] = useState(false);
  const [shippingSuccess, setShippingSuccess] = useState(false);

  const [isUpdatingBilling, setIsUpdatingBilling] = useState(false);
  const [billingSuccess, setBillingSuccess] = useState(false);

  const cartTotals = getTotals();

  // Calculate Lifetime Spend
  const lifetimeSpend = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  // Forms setup
  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfile,
    formState: { errors: profileErrors, touchedFields: profileTouched },
  } = useForm({
    resolver: zodResolver(profileSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "" },
  });

  const {
    register: registerShipping,
    handleSubmit: handleShippingSubmit,
    reset: resetShipping,
    getValues: getShippingValues,
    formState: { errors: shippingErrors, touchedFields: shippingTouched },
  } = useForm({
    resolver: zodResolver(addressSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "United States",
    },
  });

  const {
    register: registerBilling,
    handleSubmit: handleBillingSubmit,
    reset: resetBilling,
    formState: { errors: billingErrors, touchedFields: billingTouched },
  } = useForm({
    resolver: zodResolver(addressSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "United States",
    },
  });

  // Sync profile data on user change
  useEffect(() => {
    if (user) {
      resetProfile({
        name: user.name || "",
        phone: user.phone || "",
      });
      if (user.shippingAddress) {
        resetShipping({
          fullName: user.shippingAddress.fullName || "",
          phone: user.shippingAddress.phone || "",
          street: user.shippingAddress.street || "",
          city: user.shippingAddress.city || "",
          state: user.shippingAddress.state || "",
          zipCode: user.shippingAddress.zipCode || "",
          country: user.shippingAddress.country || "United States",
        });
      }
      if (user.billingAddress) {
        resetBilling({
          fullName: user.billingAddress.fullName || "",
          phone: user.billingAddress.phone || "",
          street: user.billingAddress.street || "",
          city: user.billingAddress.city || "",
          state: user.billingAddress.state || "",
          zipCode: user.billingAddress.zipCode || "",
          country: user.billingAddress.country || "United States",
        });
      }
    }
  }, [user, resetProfile, resetShipping, resetBilling]);

  const onProfileUpdate = async (data) => {
    setIsUpdatingProfile(true);
    setProfileSuccess(false);
    await new Promise((resolve) => setTimeout(resolve, 600));
    updateProfile({ name: data.name, phone: data.phone });
    setIsUpdatingProfile(false);
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const onShippingUpdate = async (data) => {
    setIsUpdatingShipping(true);
    setShippingSuccess(false);
    await new Promise((resolve) => setTimeout(resolve, 600));
    updateAddress("shipping", data);
    setIsUpdatingShipping(false);
    setShippingSuccess(true);
    setTimeout(() => setShippingSuccess(false), 3000);
  };

  const onBillingUpdate = async (data) => {
    setIsUpdatingBilling(true);
    setBillingSuccess(false);
    await new Promise((resolve) => setTimeout(resolve, 600));
    updateAddress("billing", data);
    setIsUpdatingBilling(false);
    setBillingSuccess(true);
    setTimeout(() => setBillingSuccess(false), 3000);
  };

  const handleCopyShippingToBilling = () => {
    const vals = getShippingValues();
    resetBilling(vals);
  };

  const dashboardTabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "orders", label: `Orders (${orders.length})`, icon: Package },
    { id: "profile", label: "Account Profile", icon: User },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "wishlist", label: `Wishlist (${wishlistItems.length})`, icon: Heart },
  ];

  return (
    <ProtectedRoute>
      <div className="pb-20">
        <Breadcrumb items={[{ label: "User Dashboard" }]} />

        {/* Hero Welcome Header Banner */}
        <div className="mt-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-zinc-900 dark:via-indigo-950/60 dark:to-zinc-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-indigo-600/30 border-2 border-indigo-400/30 flex items-center justify-center font-extrabold text-2xl sm:text-3xl text-indigo-200 shadow-inner shrink-0">
                {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    Welcome back, {user?.name || "Customer"}!
                  </h1>
                  <Sparkles className="w-5 h-5 text-amber-400 animate-pulse shrink-0" />
                </div>
                <p className="text-xs sm:text-sm text-indigo-200/80 flex items-center gap-2">
                  <span>{user?.email}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Member
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-md border border-white/10 transition-colors flex items-center gap-1.5"
              >
                <Edit3 className="w-4 h-4" /> Edit Profile
              </button>
              <button
                type="button"
                onClick={logout}
                className="px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 font-semibold text-xs sm:text-sm border border-rose-500/20 transition-colors flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>
        </div>

        {/* 4 Metric Summary Widgets */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-400 dark:text-zinc-500">
              <span className="text-xs font-semibold uppercase tracking-wider">Total Orders</span>
              <Package className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-zinc-50">
                {orders.length}
              </span>
              <button
                onClick={() => setActiveTab("orders")}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                View all &rarr;
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-400 dark:text-zinc-500">
              <span className="text-xs font-semibold uppercase tracking-wider">Cart Items</span>
              <ShoppingBag className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-zinc-50">
                {cartItems.length}
              </span>
              <Link href="/cart" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                Checkout &rarr;
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-400 dark:text-zinc-500">
              <span className="text-xs font-semibold uppercase tracking-wider">Wishlist</span>
              <Heart className="w-4.5 h-4.5 text-rose-500" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-zinc-50">
                {wishlistItems.length}
              </span>
              <button
                onClick={() => setActiveTab("wishlist")}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Saved items &rarr;
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-slate-400 dark:text-zinc-500">
              <span className="text-xs font-semibold uppercase tracking-wider">Lifetime Spend</span>
              <DollarSign className="w-4.5 h-4.5 text-emerald-500" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-zinc-50">
                ${lifetimeSpend.toFixed(2)}
              </span>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                Verified
              </span>
            </div>
          </div>
        </div>

        {/* Main Dashboard Navigation Tabs */}
        <div className="mt-8 border-b border-slate-200 dark:border-zinc-800 flex items-center gap-2 overflow-x-auto no-scrollbar pb-px">
          {dashboardTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 text-sm font-bold whitespace-nowrap transition-colors ${
                  isActive
                    ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                    : "border-transparent text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Contents */}
        <div className="mt-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-in fade-in duration-200">
              {/* Recent Orders Overview */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-lg flex items-center gap-2">
                    <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Recent Orders
                  </h3>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                  >
                    View All Orders <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-8 bg-slate-50 dark:bg-zinc-850/40 rounded-2xl border border-dashed border-slate-200 dark:border-zinc-800">
                    <Package className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-slate-600 dark:text-zinc-400">
                      No orders placed yet.
                    </p>
                    <Link
                      href="/products"
                      className="mt-3 inline-block px-4 py-2 bg-indigo-600 text-white font-bold rounded-xl text-xs"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-zinc-800">
                    {orders.slice(0, 3).map((ord) => (
                      <div key={ord.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 dark:text-zinc-100 text-sm">
                              {ord.id}
                            </span>
                            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                              {ord.status || "Processing"}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-zinc-400">
                            Placed on {ord.date} • {ord.items?.length || 0} Items • Paid via {ord.paymentMethod || "Card"}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 justify-between sm:justify-end">
                          <span className="font-extrabold text-slate-900 dark:text-zinc-100 text-sm">
                            ${(ord.total || 0).toFixed(2)}
                          </span>
                          <Link
                            href={`/order-confirmation/${ord.id}`}
                            className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 font-bold hover:bg-slate-50 dark:hover:bg-zinc-700 transition-colors"
                          >
                            View Receipt
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Shipping Address Snapshot */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-sm flex items-center gap-2">
                      <MapPin className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" /> Default Shipping Address
                    </h3>
                    <button
                      onClick={() => setActiveTab("addresses")}
                      className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  {user?.shippingAddress?.street ? (
                    <div className="text-xs text-slate-600 dark:text-zinc-300 space-y-1">
                      <p className="font-bold text-slate-900 dark:text-zinc-100">
                        {user.shippingAddress.fullName}
                      </p>
                      <p>{user.shippingAddress.street}</p>
                      <p>{user.shippingAddress.city}, {user.shippingAddress.state} {user.shippingAddress.zipCode}</p>
                      <p>{user.shippingAddress.phone}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 dark:text-zinc-500 italic">
                      No shipping address configured. Click Edit to add one.
                    </p>
                  )}
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-sm flex items-center gap-2">
                      <Receipt className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" /> Default Billing Address
                    </h3>
                    <button
                      onClick={() => setActiveTab("addresses")}
                      className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  {user?.billingAddress?.street ? (
                    <div className="text-xs text-slate-600 dark:text-zinc-300 space-y-1">
                      <p className="font-bold text-slate-900 dark:text-zinc-100">
                        {user.billingAddress.fullName}
                      </p>
                      <p>{user.billingAddress.street}</p>
                      <p>{user.billingAddress.city}, {user.billingAddress.state} {user.billingAddress.zipCode}</p>
                      <p>{user.billingAddress.phone}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 dark:text-zinc-500 italic">
                      Same as shipping address or unconfigured.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ORDERS */}
          {activeTab === "orders" && (
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-lg flex items-center gap-2">
                  <Package className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> All Placed Orders ({orders.length})
                </h3>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h4 className="font-bold text-slate-800 dark:text-zinc-200">No Orders Placed Yet</h4>
                  <p className="text-xs text-slate-500 mt-1">Explore our product catalog to make your first purchase.</p>
                  <Link
                    href="/products"
                    className="mt-4 inline-block px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-xs"
                  >
                    View Products
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="border border-slate-100 dark:border-zinc-800 rounded-2xl p-5 hover:border-indigo-200 dark:hover:border-indigo-900 transition-colors space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-zinc-800 pb-3">
                        <div>
                          <span className="text-xs text-slate-400 block">Order Reference</span>
                          <span className="font-extrabold text-slate-900 dark:text-zinc-100 text-sm">{ord.id}</span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-400 block">Order Date</span>
                          <span className="font-semibold text-slate-700 dark:text-zinc-300 text-xs">{ord.date}</span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-400 block">Payment Method</span>
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400 text-xs">{ord.paymentMethod || "Card"}</span>
                        </div>
                        <div>
                          <span className="text-xs text-slate-400 block">Status</span>
                          <span className="inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                            {ord.status || "Processing"}
                          </span>
                        </div>
                      </div>

                      {/* Items Thumbnails */}
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-3 overflow-x-auto py-1">
                          {ord.items?.map((it, idx) => (
                            <div key={idx} className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-zinc-800 overflow-hidden relative shrink-0 border border-slate-200/60 dark:border-zinc-800">
                              {it.image && (
                                <Image src={it.image} alt={it.title || "Product"} fill className="object-cover" />
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-extrabold text-base text-slate-900 dark:text-zinc-100">
                            Total: ${(ord.total || 0).toFixed(2)}
                          </span>
                          <Link
                            href={`/order-confirmation/${ord.id}`}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all"
                          >
                            View Receipt
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ACCOUNT PROFILE */}
          {activeTab === "profile" && (
            <div className="max-w-2xl bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4 animate-in fade-in duration-200">
              <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-lg flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Account Settings
              </h3>

              {profileSuccess && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 text-xs font-bold rounded-xl flex items-center gap-1.5 animate-scale-in">
                  <CheckCircle className="w-4 h-4" /> Personal info updated successfully!
                </div>
              )}

              <form onSubmit={handleProfileSubmit(onProfileUpdate)} className="space-y-4 pt-2">
                <Input
                  label="Full Name"
                  placeholder="Your Full Name"
                  error={profileErrors.name?.message}
                  success={profileTouched.name && !profileErrors.name}
                  required
                  {...registerProfile("name")}
                />

                <Input
                  label="Email Address"
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="bg-slate-50 dark:bg-zinc-850 text-slate-400 cursor-not-allowed border-dashed"
                />

                <Input
                  label="Phone Number"
                  placeholder="e.g. +1 (555) 019-2834"
                  error={profileErrors.phone?.message}
                  success={profileTouched.phone && !profileErrors.phone}
                  leftIcon={<Phone className="w-4 h-4 text-slate-400" />}
                  {...registerProfile("phone")}
                />

                <Button type="submit" isLoading={isUpdatingProfile} className="w-full py-2.5 text-sm">
                  Save Account Changes
                </Button>
              </form>
            </div>
          )}

          {/* TAB 4: ADDRESSES */}
          {activeTab === "addresses" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in duration-200">
              {/* Shipping Address Container */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-base flex items-center gap-2">
                  <MapPin className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" /> Default Shipping Address
                </h3>

                {shippingSuccess && (
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-xl flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4" /> Shipping address saved!
                  </div>
                )}

                <form onSubmit={handleShippingSubmit(onShippingUpdate)} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input
                      label="Contact Name"
                      placeholder="Jane Doe"
                      error={shippingErrors.fullName?.message}
                      success={shippingTouched.fullName && !shippingErrors.fullName}
                      required
                      {...registerShipping("fullName")}
                    />
                    <Input
                      label="Contact Phone"
                      placeholder="+1 (555) 019-2834"
                      error={shippingErrors.phone?.message}
                      success={shippingTouched.phone && !shippingErrors.phone}
                      required
                      {...registerShipping("phone")}
                    />
                  </div>

                  <Input
                    label="Street Address"
                    placeholder="123 Market Street, Apt 4B"
                    error={shippingErrors.street?.message}
                    success={shippingTouched.street && !shippingErrors.street}
                    required
                    {...registerShipping("street")}
                  />

                  <div className="grid grid-cols-3 gap-3">
                    <Input
                      label="City"
                      placeholder="San Francisco"
                      error={shippingErrors.city?.message}
                      success={shippingTouched.city && !shippingErrors.city}
                      required
                      {...registerShipping("city")}
                    />
                    <Input
                      label="State"
                      placeholder="CA"
                      error={shippingErrors.state?.message}
                      success={shippingTouched.state && !shippingErrors.state}
                      required
                      {...registerShipping("state")}
                    />
                    <Input
                      label="ZIP Code"
                      placeholder="94103"
                      error={shippingErrors.zipCode?.message}
                      success={shippingTouched.zipCode && !shippingErrors.zipCode}
                      required
                      {...registerShipping("zipCode")}
                    />
                  </div>

                  <Button type="submit" isLoading={isUpdatingShipping} className="w-full py-2.5 text-sm">
                    Save Shipping Address
                  </Button>
                </form>
              </div>

              {/* Billing Address Container */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-base flex items-center gap-2">
                    <Receipt className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" /> Default Billing Address
                  </h3>
                  <button
                    type="button"
                    onClick={handleCopyShippingToBilling}
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copy shipping
                  </button>
                </div>

                {billingSuccess && (
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-xl flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4" /> Billing address saved!
                  </div>
                )}

                <form onSubmit={handleBillingSubmit(onBillingUpdate)} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input
                      label="Full Name"
                      placeholder="Jane Doe"
                      error={billingErrors.fullName?.message}
                      success={billingTouched.fullName && !billingErrors.fullName}
                      required
                      {...registerBilling("fullName")}
                    />
                    <Input
                      label="Phone Number"
                      placeholder="+1 (555) 019-2834"
                      error={billingErrors.phone?.message}
                      success={billingTouched.phone && !billingErrors.phone}
                      required
                      {...registerBilling("phone")}
                    />
                  </div>

                  <Input
                    label="Street Address"
                    placeholder="123 Market Street, Apt 4B"
                    error={billingErrors.street?.message}
                    success={billingTouched.street && !billingErrors.street}
                    required
                    {...registerBilling("street")}
                  />

                  <div className="grid grid-cols-3 gap-3">
                    <Input
                      label="City"
                      placeholder="San Francisco"
                      error={billingErrors.city?.message}
                      success={billingTouched.city && !billingErrors.city}
                      required
                      {...registerBilling("city")}
                    />
                    <Input
                      label="State"
                      placeholder="CA"
                      error={billingErrors.state?.message}
                      success={billingTouched.state && !billingErrors.state}
                      required
                      {...registerBilling("state")}
                    />
                    <Input
                      label="ZIP Code"
                      placeholder="94103"
                      error={billingErrors.zipCode?.message}
                      success={billingTouched.zipCode && !billingErrors.zipCode}
                      required
                      {...registerBilling("zipCode")}
                    />
                  </div>

                  <Button type="submit" isLoading={isUpdatingBilling} className="w-full py-2.5 text-sm">
                    Save Billing Address
                  </Button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 5: WISHLIST */}
          {activeTab === "wishlist" && (
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-6 animate-in fade-in duration-200">
              <h3 className="font-bold text-slate-900 dark:text-zinc-100 text-lg flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" /> Saved Wishlist Items ({wishlistItems.length})
              </h3>

              {wishlistItems.length === 0 ? (
                <div className="text-center py-12">
                  <Heart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h4 className="font-bold text-slate-800 dark:text-zinc-200">Your Wishlist is Empty</h4>
                  <p className="text-xs text-slate-500 mt-1">Explore our collection and click the heart icon to save products.</p>
                  <Link
                    href="/products"
                    className="mt-4 inline-block px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-xs"
                  >
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {wishlistItems.map((prod) => (
                    <div
                      key={prod.id}
                      className="border border-slate-200/80 dark:border-zinc-800 rounded-2xl p-4 flex gap-4 items-center"
                    >
                      <div className="w-16 h-16 rounded-xl bg-slate-100 dark:bg-zinc-800 overflow-hidden relative shrink-0">
                        {prod.image && (
                          <Image src={prod.image} alt={prod.name || prod.title || "Product"} fill className="object-cover" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 dark:text-zinc-100 text-sm truncate">
                          {prod.name || prod.title}
                        </h4>
                        <span className="font-extrabold text-indigo-600 dark:text-indigo-400 text-sm">
                          ${(prod.price || 0).toFixed(2)}
                        </span>

                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => addToCart(prod, 1)}
                            className="text-[11px] font-bold px-2.5 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                          >
                            Add to Cart
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(prod)}
                            className="text-[11px] font-semibold text-rose-500 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
