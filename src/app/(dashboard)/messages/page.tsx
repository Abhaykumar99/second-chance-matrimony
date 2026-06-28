"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Phone, Video, MoreHorizontal, Paperclip, Image, Smile, Send, Crown, Shield, ChevronLeft, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

const conversations = [
  { id: "c1", name: "Ananya Joshi", age: 29, city: "Bangalore, Karnataka", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop", lastMsg: "Thank you! I would love to know more about your family.", time: "10:30 AM", unread: 2, isOnline: true, isVerified: true },
  { id: "c2", name: "Arjun Nair", age: 31, city: "Mumbai", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=60&h=60&fit=crop", lastMsg: "That sounds great. I enjoy traveling too.", time: "Yesterday", unread: 1, isOnline: false, isVerified: true },
  { id: "c3", name: "Priya Mehta", age: 28, city: "Bangalore", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=60&h=60&fit=crop", lastMsg: "Hi Rahul, Thanks for showing interest.", time: "2 days ago", unread: 0, isOnline: false, isVerified: true },
  { id: "c4", name: "Rohit Verma", age: 30, city: "Delhi", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop", lastMsg: "Nice to connect with you.", time: "3 days ago", unread: 0, isOnline: false, isVerified: false },
  { id: "c5", name: "Neha Singh", age: 27, city: "Jaipur", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop", lastMsg: "Looking forward to our conversation.", time: "3 days ago", unread: 0, isOnline: false, isVerified: true },
  { id: "c6", name: "Karan Malhotra", age: 32, city: "Chandigarh", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop", lastMsg: "Shared his contact number", time: "5 days ago", unread: 0, isOnline: true, isVerified: false },
  { id: "c7", name: "Meera Iyer", age: 29, city: "Bangalore", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=60&h=60&fit=crop", lastMsg: "📷 Photo", time: "1 week ago", unread: 0, isOnline: false, isVerified: true },
];

const chatMessages = [
  { id: "m1", from: "me", text: "Hi Ananya, Thank you for accepting my interest. How are you?", time: "10:15 AM", read: true },
  { id: "m2", from: "other", text: "Hi Rahul! I'm good, thank you 😊 How about you?", time: "10:17 AM", read: true },
  { id: "m3", from: "other", text: "I'm doing great. I liked your profile and would love to know more about yourself.", time: "10:18 AM", read: true },
  { id: "m4", from: "me", text: "Thank you! I would love to know more about your family.", time: "10:30 AM", read: false },
  { id: "typing", from: "other", text: "", time: "", read: false },
];

const tabs = [{ id: "all", label: "All Messages", count: 4 }, { id: "unread", label: "Unread", count: 4 }, { id: "favorites", label: "Favorites", count: 0 }, { id: "archived", label: "Archived", count: 0 }];

export default function MessagesPage() {
  const [activeConv, setActiveConv] = useState("c1");
  const [activeTab, setActiveTab] = useState("all");
  const [message, setMessage] = useState("");
  // Below `md`, only one of List/Chat is visible at a time — WhatsApp-style.
  // At `md` and above both render side by side regardless of this value.
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");
  const [profileOpen, setProfileOpen] = useState(false);
  const selectedConv = conversations.find((c) => c.id === activeConv) || conversations[0];

  const openConversation = (id: string) => {
    setActiveConv(id);
    setMobileView("chat");
  };

  return (
    <div className="flex h-full overflow-hidden relative">
      {/* Conversation List */}
      <div
        className={cn(
          "w-full md:w-72 lg:w-80 flex-shrink-0 border-r border-gray-100 flex-col bg-white",
          mobileView === "chat" ? "hidden md:flex" : "flex"
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-display font-bold text-lg text-gray-900 flex items-center gap-2 mb-3">
            💬 Messages
          </h2>
          {/* Tabs */}
          <div className="flex gap-1 overflow-x-auto scrollbar-hide -mx-1 px-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex-shrink-0", activeTab === tab.id ? "bg-primary-DEFAULT text-white" : "text-gray-600 hover:bg-gray-100")}
              >
                {tab.label}
                {tab.count > 0 && <span className={cn("px-1.5 py-0.5 rounded-full text-[10px] font-bold", activeTab === tab.id ? "bg-white/20" : "bg-primary-DEFAULT text-white")}>{tab.count}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="px-4 py-3 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
            <label htmlFor="msg-search" className="sr-only">Search in messages</label>
            <input id="msg-search" type="text" placeholder="Search in messages..." className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20" />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => openConversation(conv.id)}
              className={cn("w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left", activeConv === conv.id && mobileView === "chat" && "md:bg-rose-pale", activeConv === conv.id && "bg-rose-pale md:bg-rose-pale")}
            >
              <div className="relative flex-shrink-0">
                <img src={conv.img} alt="" className="w-11 h-11 rounded-xl object-cover" />
                {conv.isOnline && <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("font-semibold text-sm truncate", activeConv === conv.id ? "text-primary-DEFAULT" : "text-gray-900")}>
                    {conv.name} {conv.isVerified && <span className="text-green-500 text-xs">✓</span>}
                  </span>
                  <span className="text-xs text-gray-400 flex-shrink-0">{conv.time}</span>
                </div>
                <p className="text-xs text-gray-500 truncate">{conv.lastMsg}</p>
              </div>
              {conv.unread > 0 && (
                <div className="w-5 h-5 bg-primary-DEFAULT text-white text-[10px] font-bold rounded-full flex items-center justify-center flex-shrink-0 mt-1">{conv.unread}</div>
              )}
            </button>
          ))}
          <button className="w-full flex items-center justify-center gap-2 py-3 text-sm text-primary-DEFAULT font-semibold hover:bg-gray-50">
            Load More Conversations ↓
          </button>
        </div>
      </div>

      {/* Chat Window */}
      <div
        className={cn(
          "flex-1 min-w-0 flex-col bg-gray-50",
          mobileView === "list" ? "hidden md:flex" : "flex"
        )}
      >
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-100 px-3 sm:px-5 py-3 flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <button
            onClick={() => setMobileView("list")}
            aria-label="Back to conversations"
            className="md:hidden p-1.5 -ml-1 text-gray-500 hover:text-primary-DEFAULT flex-shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <img src={selectedConv.img} alt="" className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-gray-900 text-sm sm:text-base truncate">{selectedConv.name}</span>
              {selectedConv.isVerified && <span className="text-green-500 text-sm flex-shrink-0">✓</span>}
            </div>
            <p className="text-xs text-gray-500 truncate">{selectedConv.age} • {selectedConv.city}</p>
          </div>
          <div className="flex items-center gap-0.5 sm:gap-2 flex-shrink-0">
            <button className="hidden sm:inline-flex p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"><Video className="w-5 h-5" /></button>
            <button className="hidden sm:inline-flex p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"><Phone className="w-5 h-5" /></button>
            {/* Info button replaces the persistent right panel below xl */}
            <button onClick={() => setProfileOpen(true)} aria-label="View profile details" className="xl:hidden p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Info className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-3">
          <div className="flex justify-center">
            <span className="text-xs bg-white border border-gray-200 text-gray-500 px-3 py-1 rounded-full">Today</span>
          </div>

          {chatMessages.map((msg) => {
            if (msg.id === "typing") {
              return (
                <div key="typing" className="flex items-end gap-2">
                  <img src={selectedConv.img} alt="" className="w-7 h-7 rounded-lg object-cover flex-shrink-0" />
                  <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                    <span className="text-sm text-gray-500 italic">{selectedConv.name} is typing...</span>
                  </div>
                </div>
              );
            }
            return (
              <div key={msg.id} className={cn("flex items-end gap-2", msg.from === "me" && "flex-row-reverse")}>
                {msg.from === "other" && <img src={selectedConv.img} alt="" className="w-7 h-7 rounded-lg object-cover flex-shrink-0" />}
                <div className={cn("max-w-[80%] sm:max-w-sm md:max-w-md px-4 py-2.5 rounded-2xl shadow-sm", msg.from === "me" ? "bg-gradient-primary text-white rounded-br-md" : "bg-white border border-gray-200 text-gray-800 rounded-bl-md")}>
                  <p className="text-sm leading-relaxed break-words">{msg.text}</p>
                  <div className={cn("flex items-center gap-1 mt-1", msg.from === "me" ? "justify-end" : "justify-start")}>
                    <span className={cn("text-xs", msg.from === "me" ? "text-white/70" : "text-gray-400")}>{msg.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Safety Tip */}
        <div className="px-3 sm:px-5 py-2 bg-green-50 border-t border-green-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 flex-shrink-0">
          <div className="flex items-start sm:items-center gap-2 text-xs text-gray-600">
            <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600 flex-shrink-0 mt-0.5 sm:mt-0" />
            <span>Keep conversations respectful and report inappropriate behavior.</span>
          </div>
          <button className="text-xs text-red-500 font-semibold hover:underline self-end sm:self-auto flex-shrink-0">Report</button>
        </div>

        {/* Input */}
        <div className="bg-white border-t border-gray-100 px-2.5 sm:px-4 py-2.5 sm:py-3 flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
          <button className="hidden sm:inline-flex p-2 text-gray-400 hover:text-primary-DEFAULT transition-colors flex-shrink-0"><Paperclip className="w-5 h-5" /></button>
          <button className="p-2 text-gray-400 hover:text-primary-DEFAULT transition-colors flex-shrink-0"><Image className="w-5 h-5" /></button>
          <button className="hidden sm:inline-flex p-2 text-gray-400 hover:text-primary-DEFAULT transition-colors flex-shrink-0"><Smile className="w-5 h-5" /></button>
          <label htmlFor="msg-input" className="sr-only">Type a message</label>
          <input
            id="msg-input"
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 min-w-0 px-3 sm:px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT"
            onKeyDown={(e) => e.key === "Enter" && setMessage("")}
          />
          <button
            onClick={() => setMessage("")}
            aria-label="Send message"
            className="w-10 h-10 bg-gradient-primary text-white rounded-xl flex items-center justify-center shadow-pink hover:opacity-90 transition-opacity flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right Profile Panel — persistent column at xl+ only */}
      <div className="hidden xl:flex w-60 flex-shrink-0 border-l border-gray-100 flex-col bg-white p-4 space-y-4 overflow-y-auto">
        <ProfilePanelContent selectedConv={selectedConv} />
      </div>

      {/* Profile Drawer — slide-over for everything below xl (tablet + mobile),
          opened via the Info button in the chat header */}
      {profileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={() => setProfileOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-xs sm:max-w-sm bg-white shadow-2xl flex flex-col animate-slide-up" style={{ animationDuration: "0.25s" }}>
            <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 flex-shrink-0">
              <h3 className="font-display font-bold text-gray-900">Profile Details</h3>
              <button onClick={() => setProfileOpen(false)} aria-label="Close" className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <ProfilePanelContent selectedConv={selectedConv} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProfilePanelContent({ selectedConv }: { selectedConv: typeof conversations[number] }) {
  return (
    <>
      <div className="relative">
        <img src={selectedConv.img} alt="" className="w-full h-44 object-cover rounded-2xl" />
        {selectedConv.isOnline && <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">Online</div>}
      </div>
      <div>
        <div className="flex items-center gap-1">
          <h3 className="font-display font-bold text-gray-900">{selectedConv.name}</h3>
          {selectedConv.isVerified && <span className="text-green-500 text-sm">✓</span>}
        </div>
        <p className="text-xs text-gray-500">{selectedConv.age} • {selectedConv.city}</p>
        <div className="text-xs text-gray-400 mt-0.5">5'4" • Hindu • Brahmin • Divorced • No Children</div>
      </div>
      <div className="flex gap-2">
        <Link href="/profile/p3" className="flex-1 text-center py-2 bg-gradient-primary text-white text-xs font-bold rounded-xl shadow-pink hover:opacity-90">View Profile</Link>
        <button className="px-3 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-xl hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors">Unmatch</button>
      </div>

      <div className="card p-3">
        <h4 className="text-xs font-bold text-gray-900 mb-2">Conversation Info</h4>
        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between"><span className="text-gray-500">Interest Accepted On</span><span className="text-gray-900">May 12, 2024</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Matched On</span><span className="text-gray-900">May 12, 2024</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Last Active</span><span className="text-green-600 font-medium">● Online</span></div>
        </div>
      </div>

      <div className="card p-3">
        <h4 className="text-xs font-bold text-gray-900 mb-2">Quick Actions</h4>
        <div className="space-y-1.5">
          {[{ icon: "📞", label: "Share Contact (Upgrade)" }, { icon: "📷", label: "Send Photo" }, { icon: "⭐", label: "Add to Favorites" }, { icon: "🚩", label: "Report / Block" }].map((a) => (
            <button key={a.label} className="w-full flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg text-xs text-gray-700 hover:bg-gray-100 transition-colors">
              <span>{a.icon}</span>{a.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-3 text-center">
        <Crown className="w-5 h-5 text-amber-500 mx-auto mb-1" />
        <p className="text-xs font-bold text-gray-900 mb-1">Go Premium & Unlock More Features</p>
        <ul className="text-[11px] text-gray-600 space-y-0.5 text-left mb-2">
          {["See who viewed your profile", "Read messages", "Priority customer support", "Advanced search filters"].map((f) => <li key={f} className="flex items-center gap-1"><span className="text-amber-500">✓</span>{f}</li>)}
        </ul>
        <Link href="/membership" className="w-full flex items-center justify-center py-1.5 bg-gradient-primary text-white text-xs font-bold rounded-lg shadow-pink hover:opacity-90">Upgrade Now →</Link>
      </div>
    </>
  );
}
