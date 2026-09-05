"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Home,
  Briefcase,
  CircleDollarSign,
  Sparkles,
  MessageSquare,
  Bell,
  Settings,
  X,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface CommandDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle?: () => void;
}

const navCommands = [
  { name: "Home Feed", href: "/", icon: Home, category: "Navigation" },
  {
    name: "Startups Directory",
    href: "/startups",
    icon: Briefcase,
    category: "Navigation",
  },
  {
    name: "Investor Network",
    href: "/investors",
    icon: CircleDollarSign,
    category: "Navigation",
  },
  {
    name: "Creator Marketplace",
    href: "/creators",
    icon: Sparkles,
    category: "Navigation",
  },
  {
    name: "Messages",
    href: "/messages",
    icon: MessageSquare,
    category: "Navigation",
  },
  {
    name: "Notifications",
    href: "/notifications",
    icon: Bell,
    category: "Navigation",
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: TrendingUp,
    category: "Navigation",
  },
  {
    name: "Account Settings",
    href: "/settings",
    icon: Settings,
    category: "Navigation",
  },
];

export function CommandDialog({
  isOpen,
  onClose,
  onToggle,
}: CommandDialogProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (onToggle) {
          onToggle();
        } else if (isOpen) {
          onClose();
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onToggle]);

  const filteredCommands = navCommands.filter(
    (cmd) =>
      cmd.name.toLowerCase().includes(query.toLowerCase()) ||
      cmd.category.toLowerCase().includes(query.toLowerCase()),
  );

  const handleSelect = (href: string) => {
    router.push(href);
    onClose();
    setQuery("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: "spring", duration: 0.25 }}
            className="relative w-full max-w-xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-10"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 border-b border-border min-h-[56px]">
              <Search className="w-5 h-5 text-muted-foreground shrink-0 mr-3" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-foreground placeholder:text-muted-foreground text-base focus:outline-none py-3"
              />
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted min-w-[48px] min-h-[48px] flex items-center justify-center transition-opacity"
                aria-label="Close command palette"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Command List */}
            <div className="max-h-[320px] overflow-y-auto p-2 space-y-1 no-scrollbar">
              {filteredCommands.length === 0 ? (
                <div className="py-8 text-center text-sm text-muted-foreground">
                  No results found for &quot;{query}&quot;
                </div>
              ) : (
                filteredCommands.map((cmd) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.href}
                      onClick={() => handleSelect(cmd.href)}
                      className="w-full flex items-center justify-between px-4 py-3 min-h-[48px] rounded-xl hover:bg-secondary text-left transition-opacity group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground group-hover:text-primary transition-opacity">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-semibold text-foreground">
                          {cmd.name}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider px-2 py-0.5 rounded bg-muted/50">
                        {cmd.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-border bg-muted/30 flex items-center justify-between text-xs text-muted-foreground font-medium">
              <div className="flex items-center gap-2">
                <kbd className="px-1.5 py-0.5 bg-secondary border border-border rounded text-[10px]">
                  ↑↓
                </kbd>
                <span>Navigate</span>
                <kbd className="px-1.5 py-0.5 bg-secondary border border-border rounded text-[10px] ml-2">
                  ↵
                </kbd>
                <span>Select</span>
              </div>
              <div className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-secondary border border-border rounded text-[10px]">
                  ESC
                </kbd>
                <span>Close</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
