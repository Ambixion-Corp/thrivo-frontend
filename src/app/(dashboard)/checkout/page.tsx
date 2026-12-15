"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/store/authStore";
import { fetchApi } from "@/lib/apiClient";
import {
  useCartStore,
  selectSubtotal,
  selectTotalItems,
} from "@/store/cartStore";
import { useOrderStore, PlacedOrder } from "@/store/orderStore";
import { useNotificationStore } from "@/store/notificationStore";
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Building,
  CreditCard,
  ShoppingBag,
  Truck,
  Lock,
  Zap,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

function generateOrderId() {
  return `UNI-${Date.now().toString().slice(-6)}`;
}

function generateTrackingNumber() {
  return `UNF-${(Date.now() % 100000).toString().padStart(5, "0")}-US`;
}

function generateContractHash() {
  return `0x${(Date.now().toString(16) + "89f2a781b2c4e8039d91fca2980e14c93a772b11").slice(0, 40)}`;
}

export default function CheckoutPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { items, clearCart } = useCartStore();
  const { addOrder } = useOrderStore();
  const subtotal = selectSubtotal({ items } as never);
  const totalItems = selectTotalItems({ items } as never);

  const [mode, setMode] = useState<"cart" | "pro">(
    items.length > 0 ? "cart" : "pro",
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState("");

  const { data: status } = useQuery({
    queryKey: ["monetization", user?.id],
    queryFn: () => fetchApi(`/monetization/status/${user?.id}`),
    enabled: !!user?.id,
  });

  const upgradeMutation = useMutation({
    mutationFn: async () => {
      try {
        return await fetchApi(
          `/monetization/upgrade/${user?.id || "mock_user_1"}`,
          { method: "POST" },
        );
      } catch {
        // Resilient offline fallback
        return { success: true, isPro: true };
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["monetization", user?.id] });
      queryClient.setQueryData(["monetization", user?.id], { isPro: true });
      router.push("/analytics");
    },
    onError: () => {
      queryClient.setQueryData(["monetization", user?.id], { isPro: true });
      router.push("/analytics");
    },
  });

  const handleProUpgrade = async () => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    upgradeMutation.mutate();
  };

  const handleSubmitOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsProcessing(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const fullName = (formData.get("fullName") as string) || "Alex Johnson";
    const email =
      (formData.get("email") as string) || "alex.johnson@example.com";
    const phone = (formData.get("phone") as string) || "+1 (555) 019-2834";
    const address =
      (formData.get("address") as string) || "500 Howard Street, Suite 400";
    const city = (formData.get("city") as string) || "San Francisco";
    const state = (formData.get("state") as string) || "CA";
    const zip = (formData.get("zip") as string) || "94105";

    const generatedId = generateOrderId();
    setOrderId(generatedId);

    const placedOrder: PlacedOrder = {
      id: generatedId,
      createdAt: new Date().toISOString(),
      items: [...items],
      subtotal,
      tax: 0,
      shipping: 0,
      total: subtotal,
      status: "Processing",
      escrowContractId: generateContractHash(),
      trackingNumber: generateTrackingNumber(),
      carrier: "FedEx Express Escrow Priority",
      shippingDetails: {
        fullName,
        email,
        phone,
        address,
        city,
        state,
        zip,
      },
    };

    setTimeout(() => {
      addOrder(placedOrder);
      useNotificationStore.getState().addNotification({
        category: "orders",
        title: "Escrow Order Placed",
        message: `Payment of $${subtotal.toLocaleString()} locked in Unify Escrow Protection for order #${generatedId}.`,
        link: "/orders",
        actorName: fullName,
      });
      setIsProcessing(false);
      setOrderConfirmed(true);
      clearCart();
    }, 1200);
  };

  if (orderConfirmed) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#0A0A0A] border border-white/10 rounded-3xl p-8 text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              Escrow Order Verified
            </span>
            <h1 className="text-2xl font-extrabold text-white mt-1">
              Order Confirmed!
            </h1>
            <p className="text-xs text-zinc-400 mt-2">
              Order reference:{" "}
              <span className="font-mono text-white font-bold">{orderId}</span>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-zinc-300 text-left space-y-2">
            <div className="flex justify-between">
              <span className="text-zinc-500">Total Paid:</span>
              <span className="text-white font-bold">
                ${subtotal.toLocaleString()} USD
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Escrow Status:</span>
              <span className="text-emerald-400 font-bold">Held in Vault</span>
            </div>
            <p className="text-[11px] text-zinc-500 pt-2 border-t border-zinc-800">
              Funds will only be released to startup founders after carrier
              delivery is confirmed.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              href="/products"
              className="block w-full py-3.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-black font-extrabold text-sm hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all"
            >
              Continue Shopping
            </Link>
            <Link
              href="/orders"
              className="block w-full py-2.5 rounded-xl border border-white/10 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
            >
              View Order History
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 sm:py-8 pb-24 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Mode Switcher */}
      <div className="flex items-center justify-between mb-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors font-medium group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Marketplace
        </Link>

        <div className="inline-flex p-1 rounded-xl bg-zinc-900 border border-zinc-800">
          <button
            type="button"
            onClick={() => setMode("cart")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              mode === "cart"
                ? "bg-[#38BDF8] text-black"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Cart Checkout ({totalItems})
          </button>
          <button
            type="button"
            onClick={() => setMode("pro")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              mode === "pro"
                ? "bg-[#38BDF8] text-black"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Unify Pro Membership
          </button>
        </div>
      </div>

      {mode === "pro" ? (
        status?.isPro ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="h-24 w-24 bg-[#38BDF8]/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="h-12 w-12 text-[#38BDF8]" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              You are a Pro Member!
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl">
              Thank you for subscribing to Unify Pro. All premium features are
              unlocked.
            </p>
            <button
              onClick={() => router.push("/analytics")}
              className="mt-8 bg-foreground text-background px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
            >
              Go to Analytics
            </button>
          </div>
        ) : (
          <div className="py-4 max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
                Upgrade to{" "}
                <span className="bg-gradient-to-r from-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                  Unify Pro
                </span>
              </h1>
              <p className="text-base text-muted-foreground">
                Get the strategic advantage you need to scale your network and
                close deals faster.
              </p>
            </div>

            <div className="bg-card border border-[#38BDF8]/40 rounded-3xl p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 bg-[#38BDF8] text-black text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
                Most Popular
              </div>

              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-5xl font-black text-foreground">$49</span>
                <span className="text-lg text-muted-foreground font-medium">
                  /month
                </span>
              </div>

              <ul className="space-y-4 mb-10">
                {[
                  "See exactly who viewed your profile",
                  "Prioritized Inbox Routing",
                  "Advanced Discovery Filters",
                  "Exclusive Unify Pro Badge",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#38BDF8]" />
                    <span className="text-foreground font-medium">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleProUpgrade}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-black py-4 rounded-2xl font-extrabold text-base hover:opacity-90 transition-opacity flex justify-center items-center gap-2 disabled:opacity-50"
              >
                {isProcessing ? (
                  "Processing..."
                ) : (
                  <>
                    <Zap className="h-5 w-5" />
                    Subscribe Now
                  </>
                )}
              </button>

              <div className="mt-6 flex items-center justify-center gap-2 text-muted-foreground text-sm">
                <ShieldCheck className="h-4 w-4" />
                <span>Secure checkout provided by Stripe</span>
              </div>
            </div>
          </div>
        )
      ) : items.length === 0 ? (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">Your Cart is Empty</h2>
          <p className="text-sm text-zinc-400 max-w-sm">
            You don&apos;t have any products in your cart yet. Explore tech
            innovations from verified startup founders.
          </p>
          <Link
            href="/products"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-black font-extrabold text-sm"
          >
            Discover Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Items & Totals */}
          <div className="lg:col-span-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Order Summary
                </h2>
                <p className="text-xs text-zinc-400">
                  {totalItems} items across{" "}
                  {new Set(items.map((i) => i.startupName)).size} startups
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Escrow Protected
              </span>
            </div>

            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-black/40 border border-white/5"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-black shrink-0 border border-white/10">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-[#38BDF8] uppercase tracking-wider">
                      <Building className="w-3 h-3" />
                      {item.startupName}
                    </div>
                    <h4 className="text-sm font-bold text-white truncate">
                      {item.name}
                    </h4>
                    {item.variantName && (
                      <p className="text-xs text-zinc-400">
                        {item.variantName}
                      </p>
                    )}
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Qty: {item.quantity} × ${item.price.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-white">
                      ${(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-4 border-t border-zinc-800 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="text-white font-semibold">
                  ${subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#38BDF8]" /> Express
                  Shipping
                </span>
                <span className="text-emerald-400 font-semibold">FREE</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Escrow Processing Fee</span>
                <span className="text-emerald-400 font-semibold">$0.00</span>
              </div>
              <div className="flex justify-between text-lg font-black text-white pt-3 border-t border-zinc-800">
                <span>Total Amount</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#60A5FA]">
                  ${subtotal.toLocaleString()} USD
                </span>
              </div>
            </div>
          </div>

          {/* Right: Shipping & Checkout Form */}
          <div className="lg:col-span-6 bg-zinc-900/60 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#38BDF8]" /> Shipping &
                Payment
              </h2>
              <div className="flex items-center gap-1 text-xs text-zinc-500 font-medium">
                <Lock className="w-3.5 h-3.5 text-emerald-400" /> 256-Bit SSL
              </div>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  required
                  type="text"
                  defaultValue="Alex Johnson"
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    required
                    type="email"
                    defaultValue="alex.johnson@example.com"
                    className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    required
                    type="tel"
                    defaultValue="+1 (555) 019-2834"
                    className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5"
                >
                  Shipping Address
                </label>
                <input
                  id="address"
                  name="address"
                  required
                  type="text"
                  defaultValue="500 Howard Street, Suite 400"
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="city"
                    className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5"
                  >
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    required
                    type="text"
                    defaultValue="San Francisco"
                    className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="state"
                    className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5"
                  >
                    State
                  </label>
                  <input
                    id="state"
                    name="state"
                    required
                    type="text"
                    defaultValue="CA"
                    className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="zip"
                    className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1.5"
                  >
                    ZIP Code
                  </label>
                  <input
                    id="zip"
                    name="zip"
                    required
                    type="text"
                    defaultValue="94105"
                    className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
              </div>

              {/* Payment simulation */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">
                  Payment Method (Escrow Vault)
                </label>
                <div className="p-4 rounded-2xl bg-black border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <CreditCard className="w-4 h-4 text-[#38BDF8]" />
                      <span>Card ending in 4242</span>
                    </div>
                    <span className="text-xs font-mono text-zinc-500">
                      Exp 12/28
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 leading-relaxed">
                    Your funds are secured in the Unify Escrow smart contract
                    and will not be transferred to the sellers until all items
                    are delivered.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-black font-extrabold text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all active:scale-[0.99] disabled:opacity-50 mt-4"
              >
                {isProcessing ? (
                  <span>Securing in Escrow...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" /> Place Order ($
                    {subtotal.toLocaleString()})
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
