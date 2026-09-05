import { ReactNode } from "react";
import Navbar from "./Navbar";

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-foreground flex flex-col relative overflow-hidden">
      <Navbar />
      <main className="flex-grow pt-20">{children}</main>
    </div>
  );
}
