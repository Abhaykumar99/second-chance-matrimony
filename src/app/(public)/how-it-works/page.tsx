import Link from "next/link";
import { ArrowRight, Shield, Lock, Heart, Users, Headphones, CheckCircle } from "lucide-react";

const steps = [
  { n: 1, icon: "📝", title: "Create Profile", desc: "Sign up for free and create your profile with basic details." },
  { n: 2, icon: "✅", title: "Verify Your Identity", desc: "Complete verification to build trust and ensure a safe community." },
  { n: 3, icon: "🔍", title: "Search Matches", desc: "Use advanced filters to find compatible matches that suit your preferences." },
  { n: 4, icon: "📨", title: "Send Interest", desc: "Send interest to profiles you like and show your intention." },
  { n: 5, icon: "💬", title: "Start a Conversation", desc: "Once interest is accepted, connect and start meaningful conversations." },
  { n: 6, icon: "❤️", title: "Find Your Partner", desc: "Build a connection, understand each other and find your life partner." },
];

const whyUs = [
  { icon: Shield, title: "100% Verified Profiles", desc: "All profiles are manually verified for your safety." },
  { icon: Lock, title: "Privacy Protection", desc: "Your privacy is our top priority. Your data is safe with us." },
  { icon: Heart, title: "Serious Matches Only", desc: "Connect with people who are genuinely looking for meaningful relationships." },
  { icon: Users, title: "Trusted by Thousands", desc: "Join thousands of happy members who found their second chance." },
  { icon: Headphones, title: "24/7 Support", desc: "Our support team is always here to help you anytime." },
  { icon: Shield, title: "Safe & Secure", desc: "We follow strict guidelines to ensure a safe and respectful community." },
];

const faqs = [
  { q: "Is registration really free?", a: "Yes, creating a profile and browsing matches is completely free. Premium features are available for better connectivity." },
  { q: "How does the matching work?", a: "Our algorithm matches you based on your preferences, location, lifestyle and compatibility score." },
  { q: "Is my personal information safe?", a: "Absolutely. We never share your personal information with anyone and follow strict privacy guidelines." },
  { q: "How long does it take to find a match?", a: "Most members start receiving interests within 48 hours of creating a verified profile." },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-pale via-white to-rose-pale py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="text-center lg:text-left">
              <h1 className="font-display font-bold text-4xl lg:text-5xl text-gray-900 leading-tight mb-4">
                How It Works
              </h1>
              <p className="text-xl text-gray-500 font-medium mb-2">Find your life partner in simple steps</p>
              <div className="w-12 h-1 bg-gradient-primary rounded-full mb-4 mx-auto lg:mx-0" />
              <p className="text-gray-600 max-w-lg">
                We make it easy, safe and meaningful for you to find your second chance at happiness.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1521294559940-dd3a73e5df4b?w=500&h=300&fit=crop"
                alt="Couple"
                className="w-full h-60 object-cover rounded-3xl shadow-soft"
              />
              <div className="absolute top-4 -left-2 text-3xl animate-float">💗</div>
              <div className="absolute -bottom-2 right-6 text-2xl animate-float" style={{ animationDelay: "1s" }}>❤️</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Steps */}
        <div className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative">
            {steps.map((step, i) => (
              <div key={step.n} className="relative text-center group">
                {/* Connector */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full border-t-2 border-dashed border-rose-200 z-0" />
                )}
                {/* Card */}
                <div className="relative z-10 card p-5 hover:-translate-y-2 hover:shadow-glow transition-all duration-300">
                  <div className="w-16 h-16 bg-rose-pale rounded-2xl flex items-center justify-center mx-auto mb-3 text-3xl group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <div className="w-7 h-7 bg-gradient-primary text-white text-xs font-bold rounded-full flex items-center justify-center mx-auto mb-3">
                    {step.n}
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-sm mb-1">{step.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity text-base"
            >
              Create Your Profile Now <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-sm text-gray-500 mt-2">It's Free and always will be.</p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="section-title">Why Choose Second Chance Matrimony?</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {whyUs.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="w-14 h-14 bg-rose-pale rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-7 h-7 text-primary-DEFAULT" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{title}</h3>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16">
          <h2 className="section-title text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="card p-5 group cursor-pointer">
                <summary className="flex items-center justify-between font-semibold text-gray-900 list-none">
                  {faq.q}
                  <span className="text-primary-DEFAULT text-xl group-open:rotate-45 transition-transform duration-200">+</span>
                </summary>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-rose-pale via-white to-rose-pale rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary-DEFAULT rounded-2xl flex items-center justify-center flex-shrink-0">
              <Heart className="w-7 h-7 text-white fill-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-gray-900">Ready to start your journey?</h3>
              <p className="text-gray-500 text-sm">Join thousands of members who have found love, companionship and happiness.</p>
            </div>
          </div>
          <Link
            href="/register"
            className="flex-shrink-0 inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
          >
            Register Free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
