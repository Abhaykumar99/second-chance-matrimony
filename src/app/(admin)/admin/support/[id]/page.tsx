"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Send, Paperclip, CheckCircle2, Clock, User, Tag } from "lucide-react";
import { StatusBadge, Badge } from "@/components/admin/ui";
import { supportTickets, ticketMessages } from "@/data/admin";
import { cn } from "@/lib/utils";

export default function TicketDetailPage({ params }: { params: { id: string } }) {
  const ticket = supportTickets.find((t) => t.id === params.id) ?? supportTickets[0];
  const [reply, setReply] = useState("");
  const [status, setStatus] = useState(ticket.status);

  return (
    <div>
      <Link href="/admin/support" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-DEFAULT mb-4 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Tickets
      </Link>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Chat thread */}
        <div className="lg:col-span-2 card flex flex-col" style={{ height: "calc(100vh - 180px)" }}>
          <div className="p-5 border-b border-gray-100 flex items-start justify-between flex-shrink-0">
            <div>
              <p className="text-xs text-gray-400 font-mono mb-1">{ticket.ticketNumber}</p>
              <h1 className="font-display font-bold text-lg text-gray-900">{ticket.subject}</h1>
            </div>
            <StatusBadge status={status} />
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {ticketMessages.map((m) => (
              <div key={m.id} className={cn("flex gap-3", m.sender === "agent" && "flex-row-reverse")}>
                <img src={m.senderAvatar} alt="" className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                <div className={cn("max-w-md", m.sender === "agent" && "text-right")}>
                  <div className={cn("inline-block px-4 py-2.5 rounded-2xl text-sm", m.sender === "agent" ? "bg-gradient-primary text-white rounded-tr-sm" : "bg-gray-100 text-gray-700 rounded-tl-sm")}>
                    {m.message}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{m.senderName} • {m.timestamp}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-100 flex-shrink-0">
            <div className="flex items-end gap-2">
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                rows={2}
                placeholder="Type your reply..."
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT resize-none"
              />
              <button className="p-2.5 text-gray-400 hover:text-primary-DEFAULT rounded-xl hover:bg-gray-100 transition-colors"><Paperclip className="w-5 h-5" /></button>
              <button className="p-2.5 bg-gradient-primary text-white rounded-xl shadow-pink hover:opacity-90 transition-opacity"><Send className="w-5 h-5" /></button>
            </div>
          </div>
        </div>

        {/* Side panel */}
        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-4">Customer</h3>
            <div className="flex items-center gap-3 mb-4">
              <img src={ticket.user.avatar} alt="" className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <p className="font-semibold text-gray-900">{ticket.user.name}</p>
                <p className="text-xs text-gray-500">{ticket.user.email}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Plan</span><span className="font-medium text-gray-900">{ticket.user.plan}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Category</span><span className="font-medium text-gray-900 capitalize">{ticket.category}</span></div>
            </div>
            <Link href={`/admin/users/${ticket.user.id}`} className="mt-4 w-full flex items-center justify-center gap-2 py-2 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors">
              <User className="w-4 h-4" /> View Full Profile
            </Link>
          </div>

          <div className="card p-5">
            <h3 className="font-display font-bold text-gray-900 mb-4">Ticket Properties</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20">
                  {["open", "in_progress", "waiting_on_user", "resolved", "closed"].map((s) => <option key={s} value={s}>{s.replace(/_/g, " ")}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Priority</label>
                <StatusBadge status={ticket.priority} />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Assigned To</label>
                {ticket.assignedTo ? (
                  <div className="flex items-center gap-2"><img src={ticket.assignedTo.avatar} alt="" className="w-6 h-6 rounded-full object-cover" /><span className="text-sm">{ticket.assignedTo.name}</span></div>
                ) : (
                  <button className="text-sm text-primary-DEFAULT font-semibold hover:underline">Assign to me</button>
                )}
              </div>
              <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-50">
                <span className="text-gray-500 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />Created</span>
                <span className="text-gray-700">{ticket.createdOn}</span>
              </div>
            </div>
          </div>

          <button className="w-full flex items-center justify-center gap-2 py-3 bg-green-50 border border-green-200 text-green-700 font-semibold rounded-xl hover:bg-green-100 transition-colors">
            <CheckCircle2 className="w-4 h-4" /> Mark as Resolved
          </button>
        </div>
      </div>
    </div>
  );
}
