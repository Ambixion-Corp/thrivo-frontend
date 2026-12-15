"use client";

import { useChatStore } from "@/store/chatStore";
import { useAuthStore } from "@/store/authStore";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Send, MoreVertical, Phone, Video, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface InboxProps {
  initialConversationId?: string;
}

export function Inbox({ initialConversationId }: InboxProps = {}) {
  const { user } = useAuthStore();
  const {
    conversations,
    activeConversationId,
    setActiveConversation,
    getOrCreateConversation,
    sendMessage,
  } = useChatStore();
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialConversationId) {
      getOrCreateConversation(initialConversationId);
    }
  }, [initialConversationId, getOrCreateConversation]);

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId,
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConversationId || !user) return;

    sendMessage(activeConversationId, inputText, user.id);
    setInputText("");
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages]);

  return (
    <div className="flex flex-1 min-h-0 w-full max-w-5xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-800 bg-black shadow-2xl">
      {/* Sidebar - Conversation List */}
      <div
        className={`w-full lg:w-80 border-r border-zinc-800 flex flex-col min-h-0 ${
          activeConversationId ? "hidden lg:flex" : "flex"
        }`}
      >
        <div className="p-4 border-b border-zinc-800 font-bold text-lg sm:text-xl text-white shrink-0">
          Messages
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveConversation(conv.id)}
              className={`w-full flex items-center gap-3.5 p-3.5 sm:p-4 hover:bg-zinc-900 transition-colors text-left border-b border-zinc-800/50 ${
                activeConversationId === conv.id ? "bg-zinc-900" : ""
              }`}
            >
              <div className="relative shrink-0">
                <div className="w-11 h-11 rounded-full overflow-hidden bg-zinc-800">
                  <Image
                    src={conv.participantAvatar}
                    alt={conv.participantName}
                    width={44}
                    height={44}
                    unoptimized
                    className="object-cover"
                  />
                </div>
                {conv.unreadCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#38BDF8] text-black text-[10px] font-bold flex items-center justify-center rounded-full">
                    {conv.unreadCount}
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm sm:text-base text-white truncate">
                  {conv.participantName}
                </div>
                <div className="text-xs sm:text-sm text-zinc-500 truncate">
                  {conv.messages[conv.messages.length - 1]?.text ||
                    "No messages"}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div
        className={`flex-1 flex flex-col min-h-0 bg-zinc-950 ${
          !activeConversationId ? "hidden lg:flex" : "flex"
        }`}
      >
        {activeConversation ? (
          <>
            {/* Chat Header */}
            <div className="h-14 sm:h-16 shrink-0 border-b border-zinc-800 flex items-center justify-between px-4 sm:px-6 bg-black">
              <div className="flex items-center gap-3 min-w-0">
                {/* Mobile back button */}
                <button
                  type="button"
                  className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900"
                  onClick={() => setActiveConversation(null)}
                  aria-label="Back to conversations"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-zinc-800 shrink-0">
                  <Image
                    src={activeConversation.participantAvatar}
                    alt={activeConversation.participantName}
                    width={40}
                    height={40}
                    unoptimized
                  />
                </div>
                <div className="font-bold text-sm sm:text-base text-white truncate">
                  {activeConversation.participantName}
                </div>
              </div>
              <div className="flex items-center gap-3 sm:gap-4 text-zinc-400 shrink-0">
                <button className="hover:text-white transition-colors p-1">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button className="hover:text-white transition-colors p-1">
                  <Video className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button className="hover:text-white transition-colors p-1">
                  <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4 min-h-0">
              <AnimatePresence initial={false}>
                {activeConversation.messages.map((msg) => {
                  const isMe = msg.senderId === user?.id;
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[82%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 ${
                          isMe
                            ? "bg-[#38BDF8] text-black rounded-br-sm"
                            : "bg-zinc-800 text-white rounded-bl-sm"
                        }`}
                      >
                        <div className="text-xs sm:text-sm font-medium break-words">
                          {msg.text}
                        </div>
                        <div
                          className={`text-[10px] mt-1 text-right ${
                            isMe ? "text-black/60" : "text-zinc-400"
                          }`}
                        >
                          {msg.timestamp}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 sm:p-4 bg-black border-t border-zinc-800 shrink-0">
              <form
                onSubmit={handleSend}
                className="relative flex items-center"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Message..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-full pl-4 pr-12 py-2.5 sm:py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#38BDF8]/50 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="absolute right-1.5 sm:right-2 w-8 h-8 flex items-center justify-center rounded-full bg-[#38BDF8] text-black disabled:opacity-50 disabled:bg-zinc-700"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-zinc-500 flex-col gap-4 p-6 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <Send className="w-7 h-7 sm:w-8 sm:h-8 text-[#38BDF8]" />
            </div>
            <p className="font-medium text-sm sm:text-base">
              Select a conversation to start messaging
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
