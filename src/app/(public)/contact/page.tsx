"use client";
import { useState } from "react";
import { Phone, Mail, MessageCircle, HelpCircle, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const subjects = ["General Inquiry", "Profile Issue", "Technical Support", "Membership & Billing", "Safety Concern", "Partnership", "Other"];

const contactMethods = [
  { icon: Phone, title: "Call Us", info: "+91 98765 43210", sub: "Mon - Sat: 9:00 AM – 8:00 PM", color: "bg-green-50 text-green-600", action: "Call Now" },
  { icon: Mail, title: "Email Us", info: "support@scmatrimony.com", sub: "We reply within 24 hours", color: "bg-blue-50 text-blue-600", action: "Send Email" },
  { icon: MessageCircle, title: "Live Chat", info: "Chat with our support team", sub: "Available on website", color: "bg-purple-50 text-purple-600", action: "Start Chat" },
  { icon: HelpCircle, title: "Help Center", info: "Find answers to common questions", sub: "", color: "bg-amber-50 text-amber-600", action: "Visit Help Center" },
];

const supportFeatures = [
  { icon: "⚡", title: "Quick Response", desc: "We respond quickly to all inquiries" },
  { icon: "🎓", title: "Expert Support", desc: "Trained support team at your service" },
  { icon: "🔒", title: "Safe & Secure", desc: "Your privacy and safety are our priority" },
  { icon: "🤐", title: "Confidential", desc: "All conversations are 100% confidential" },
  { icon: "🕐", title: "24/7 Support", desc: "We're here to help you anytime" },
  { icon: "❤️", title: "Happy to Help", desc: "Your happiness is our mission" },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-pale via-white to-rose-pale py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="font-display font-bold text-4xl lg:text-5xl text-gray-900 leading-tight mb-2">
                We're Here to Help You
              </h1>
              <p className="text-xl text-primary-DEFAULT font-semibold mb-3">Have questions or need assistance?</p>
              <p className="text-gray-600 mb-5">
                Our support team is always ready to help you on your journey to find your perfect match.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                <div className="w-5 h-5 rounded-full bg-primary-DEFAULT/10 flex items-center justify-center">
                  <CheckCircle className="w-3.5 h-3.5 text-primary-DEFAULT" />
                </div>
                100% Confidential & Secure Support
              </div>
            </div>
            <img src="https://images.unsplash.com/photo-1553775282-20af80779df7?w=500&h=280&fit=crop" alt="Support" className="w-full h-56 object-cover rounded-3xl shadow-soft" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8">
          <span className="hover:text-primary-DEFAULT cursor-pointer">Home</span>
          <span className="mx-2">›</span>
          <span className="text-gray-900">Contact Us</span>
        </nav>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="card p-6 lg:p-8">
              <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">Send Us a Message</h2>

              {sent ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm mb-5">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button onClick={() => setSent(false)} className="px-6 py-2.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90">Send Another Message</button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Full Name *</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">👤</span>
                        <input type="text" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Enter your full name" className="input-field pl-10" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="Enter your email" className="input-field pl-10" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="Enter your phone number" className="input-field pl-10" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Subject *</label>
                      <select value={form.subject} onChange={(e) => set("subject", e.target.value)} className="input-field">
                        <option value="">Select subject</option>
                        {subjects.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Your Message *</label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                      placeholder="Type your message here..."
                      className="input-field resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    Your information is safe with us. We respect your privacy.
                  </div>

                  <button
                    onClick={() => setSent(true)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90"
                  >
                    <Send className="w-5 h-5" /> Send Message
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-2 space-y-5">
            <div className="card p-6">
              <h3 className="font-display font-bold text-xl text-gray-900 mb-5">Get in Touch</h3>
              <div className="space-y-4">
                {contactMethods.map(({ icon: Icon, title, info, sub, color, action }) => (
                  <div key={title} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-rose-pale transition-colors cursor-pointer">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{title}</p>
                      <p className="text-sm text-gray-600">{info}</p>
                      {sub && <p className="text-xs text-gray-400">{sub}</p>}
                      <button className="text-xs text-primary-DEFAULT font-semibold hover:underline mt-1">{action} →</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Office Address */}
            <div className="card p-6">
              <h3 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary-DEFAULT" /> Our Office
              </h3>
              <p className="font-semibold text-gray-900 text-sm">Second Chance Matrimony</p>
              <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                123, Harmony Towers, 5th Floor,<br />
                MG Road, Bengaluru,<br />
                Karnataka – 560001, India
              </p>
              <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                <Clock className="w-4 h-4 text-primary-DEFAULT" />
                Mon – Sat: 9:00 AM – 8:00 PM
              </div>
              {/* Map placeholder */}
              <div className="mt-4 h-36 bg-gray-100 rounded-xl overflow-hidden relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.985!2d77.5945!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                  className="w-full h-full border-0"
                  loading="lazy"
                  title="Office Location"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Support Features */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-10">
          {supportFeatures.map(({ icon, title, desc }) => (
            <div key={title} className="card p-4 text-center hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
              <div className="text-3xl mb-2">{icon}</div>
              <p className="font-semibold text-xs text-gray-900 mb-1">{title}</p>
              <p className="text-[11px] text-gray-500">{desc}</p>
            </div>
          ))}
        </div>

        {/* Still Have Questions Banner */}
        <div className="mt-8 bg-rose-pale rounded-3xl p-8 flex flex-col lg:flex-row items-center gap-8">
          <div className="text-5xl">📧</div>
          <div className="flex-1 text-center lg:text-left">
            <h3 className="font-display font-bold text-xl text-gray-900 mb-1">Still Have Questions?</h3>
            <p className="text-gray-600 text-sm">
              Visit our <span className="text-primary-DEFAULT font-semibold">Help Center</span> for answers to frequently asked questions, guides, and tips to make your journey smoother.
            </p>
          </div>
          <button className="flex items-center gap-2 px-7 py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 flex-shrink-0">
            Visit Help Center →
          </button>
          <div className="hidden lg:block">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&h=120&fit=crop" alt="" className="w-24 h-24 rounded-full object-cover border-4 border-white shadow" />
          </div>
        </div>
      </div>
    </div>
  );
}
