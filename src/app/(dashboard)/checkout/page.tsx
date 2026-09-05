"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/store/authStore";
import { fetchApi } from "@/lib/apiClient";
import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(false);

  const { data: status } = useQuery({
    queryKey: ["monetization", user?.id],
    queryFn: () => fetchApi(`/monetization/status/${user?.id}`),
    enabled: !!user?.id,
  });

  const upgradeMutation = useMutation({
    mutationFn: () =>
      fetchApi(`/monetization/upgrade/${user?.id}`, { method: "POST" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["monetization", user?.id] });
      router.push("/analytics");
    },
  });

  if (status?.isPro) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="h-24 w-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="h-12 w-12 text-primary" />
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
          className="mt-8 bg-foreground text-background px-8 py-3 rounded-full font-bold hover:bg-muted-foreground transition-opacity"
        >
          Go to Analytics
        </button>
      </div>
    );
  }

  const handleCheckout = async () => {
    setIsProcessing(true);
    // Simulate Stripe checkout delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    upgradeMutation.mutate();
  };

  return (
    <div className="py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
          Upgrade to{" "}
          <span className="bg-gradient-to-r from-[#FF007F] to-primary bg-clip-text text-transparent">
            Unify Pro
          </span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Get the strategic advantage you need to scale your network and close
          deals faster.
        </p>
      </div>

      <div className="bg-card border border-primary/50 rounded-3xl p-8 relative overflow-hidden shadow-2xl shadow-primary/5">
        <div className="absolute top-0 right-0 bg-primary text-black text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
          Most Popular
        </div>

        <div className="flex items-baseline gap-2 mb-8">
          <span className="text-5xl font-black text-foreground">$49</span>
          <span className="text-lg text-muted-foreground font-medium">
            /month
          </span>
        </div>

        <ul className="space-y-4 mb-10">
          <li className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <span className="text-foreground font-medium">
              See exactly who viewed your profile
            </span>
          </li>
          <li className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <span className="text-foreground font-medium">
              Prioritized Inbox Routing
            </span>
          </li>
          <li className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <span className="text-foreground font-medium">
              Advanced Discovery Filters
            </span>
          </li>
          <li className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <span className="text-foreground font-medium">
              Exclusive Pro Badge
            </span>
          </li>
        </ul>

        <button
          onClick={handleCheckout}
          disabled={isProcessing}
          className="w-full bg-gradient-to-r from-[#FF007F] to-primary text-white py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-opacity flex justify-center items-center gap-2 disabled:opacity-50"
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
  );
}
