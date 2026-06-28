import Link from "next/link";
import { Shield, CheckCircle, MessageCircle, Phone, Mail, Lightbulb } from "lucide-react";

const safetyFeatures = [
  { icon: "✅", title: "Profile Verification", desc: "Every profile is manually verified for authenticity before going live." },
  { icon: "🪪", title: "ID & Document Verification", desc: "Government ID verification ensures real and genuine members." },
  { icon: "🔒", title: "Privacy Protection", desc: "Your personal information is safe with us and never shared with anyone." },
  { icon: "🙈", title: "Hide & Restrict", desc: "You can hide your profile and photos from unwanted members." },
  { icon: "🚩", title: "Report & Block", desc: "Report suspicious profiles or messages. We take strict action." },
  { icon: "🎧", title: "24/7 Support", desc: "Our support team is always here to help you anytime." },
];

const commitments = [
  "We follow strict verification and screening process.",
  "We respect your privacy and never share your data.",
  "We have zero tolerance towards fake, fraud or inappropriate behavior.",
  "We continuously monitor the platform to keep it safe and trustworthy.",
  "We are dedicated to helping you find a meaningful and respectful relationship.",
];

const contacts = [
  { icon: MessageCircle, title: "Live Chat", desc: "Chat with our support", action: "Start Chat", color: "text-blue-600 bg-blue-50" },
  { icon: Phone, title: "Call Us", desc: "+91 98765 43210", action: "Call Now", color: "text-green-600 bg-green-50" },
  { icon: Mail, title: "Email Us", desc: "support@scmatrimony.com", action: "Send Email", color: "text-purple-600 bg-purple-50" },
  { icon: Lightbulb, title: "Safety Tips", desc: "Learn how to stay safe", action: "View Tips", color: "text-amber-600 bg-amber-50" },
];

export default function SafetyPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-pale via-white to-rose-pale py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="font-display font-bold text-4xl lg:text-5xl text-gray-900 leading-tight mb-2">
                Your Safety is<br />
                <span className="text-gradient">Our Priority</span>
              </h1>
              <p className="text-gray-600 mt-4 mb-6 max-w-lg">
                We are committed to providing a safe, secure and respectful environment for everyone.
              </p>
              <div className="flex flex-wrap gap-4">
                {["100% Verified Profiles", "Privacy Protection", "24/7 Support"].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                    <div className="w-5 h-5 rounded-full bg-primary-DEFAULT/10 flex items-center justify-center">
                      <CheckCircle className="w-3.5 h-3.5 text-primary-DEFAULT" />
                    </div>
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500&h=300&fit=crop"
              alt="Safety"
              className="w-full h-64 object-cover rounded-3xl shadow-soft"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Safety Features */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="section-title">Our Safety Features</h2>
            <div className="w-12 h-1 bg-gradient-primary rounded-full mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {safetyFeatures.map((f) => (
              <div key={f.title} className="card p-6 hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-display font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment */}
        <div className="bg-gray-50 rounded-3xl p-8 lg:p-12 mb-16">
          <div className="grid lg:grid-cols-3 gap-10 items-center">
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1609220136736-443140cfeaa8?w=280&h=280&fit=crop"
                alt="Safety"
                className="w-48 h-48 rounded-full object-cover mx-auto shadow-soft"
              />
            </div>
            <div className="lg:col-span-1">
              <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">Our Commitment to You</h2>
              <ul className="space-y-3">
                {commitments.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary-DEFAULT/10 flex items-center justify-center mt-0.5 flex-shrink-0">
                      <CheckCircle className="w-3.5 h-3.5 text-primary-DEFAULT" />
                    </div>
                    <span className="text-sm text-gray-700">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-card">
              <div className="w-16 h-16 bg-rose-pale rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-DEFAULT" />
              </div>
              <h3 className="font-display font-bold text-primary-DEFAULT text-lg mb-2">Safe. Secure. Trusted.</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Thousands of members have found love and happiness in a safe environment.
              </p>
            </div>
          </div>
        </div>

        {/* Safety Tips */}
        <div className="mb-16">
          <h2 className="section-title text-center mb-8">Safety Tips for Online Matrimony</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { icon: "🔏", tip: "Keep your personal information private", desc: "Don't share phone number, address or financial details too soon." },
              { icon: "🚨", tip: "Report suspicious activity", desc: "Report fake profiles or inappropriate behavior immediately." },
              { icon: "🤝", tip: "Meet in public places", desc: "Always meet for the first time in a safe, public location." },
              { icon: "🧠", tip: "Trust your instincts", desc: "If something feels wrong, trust your gut and report it." },
            ].map((tip) => (
              <div key={tip.tip} className="card p-5 flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-pale rounded-xl flex items-center justify-center text-2xl flex-shrink-0">{tip.icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{tip.tip}</h3>
                  <p className="text-sm text-gray-500">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Bar */}
        <div className="bg-rose-pale rounded-3xl p-6">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-12 h-12 bg-primary-DEFAULT rounded-xl flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-gray-900">Need Help or Have a Concern?</h3>
                <p className="text-sm text-gray-500">We're here for you. Reach out to us anytime.</p>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-3">
              {contacts.map((c) => {
                const Icon = c.icon;
                return (
                  <Link
                    key={c.title}
                    href="/contact"
                    className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 hover:shadow-card transition-shadow"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${c.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900">{c.title}</div>
                      <div className="text-xs text-gray-500 truncate">{c.desc}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6 flex items-center justify-center gap-2">
          <Shield className="w-4 h-4 text-primary-DEFAULT" />
          Second Chance Matrimony is a community built on trust, respect and second chances.
        </p>
      </div>
    </div>
  );
}
