import Link from "next/link";
import { Heart, Shield, Users, Star } from "lucide-react";
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-rose-pale via-white to-rose-pale py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-5xl text-gray-900 mb-4">About <span className="text-gradient">Second Chance Matrimony</span></h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">India&apos;s most trusted matrimony platform for divorcees, widows, widowers, and single parents seeking meaningful relationships.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="section-title mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-4">We believe everyone deserves a second chance at happiness. Life is full of unexpected turns, and for those who have experienced loss or heartbreak, the journey back to love can feel daunting.</p>
            <p className="text-gray-600 leading-relaxed">Second Chance Matrimony was built with deep empathy for this journey. We provide a safe, verified, and compassionate platform where people can connect with others who truly understand their story.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1521294559940-dd3a73e5df4b?w=500&h=350&fit=crop" alt="About us" className="w-full h-64 object-cover rounded-3xl shadow-soft" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[{icon:Users,v:"50,000+",l:"Happy Members"},{icon:Shield,v:"15,000+",l:"Verified Profiles"},{icon:Heart,v:"10,000+",l:"Successful Matches"},{icon:Star,v:"4.8/5",l:"Member Rating"}].map(({icon:Icon,v,l})=>(
            <div key={l} className="card p-6 text-center">
              <div className="w-12 h-12 bg-rose-pale rounded-2xl flex items-center justify-center mx-auto mb-3"><Icon className="w-6 h-6 text-primary-DEFAULT" /></div>
              <div className="font-display font-bold text-2xl text-gray-900">{v}</div>
              <div className="text-sm text-gray-500">{l}</div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <h2 className="section-title mb-4">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[{icon:"🛡️",t:"Trust & Safety",d:"Every profile is manually verified. We have zero tolerance for fake profiles."},{icon:"🔒",t:"Privacy First",d:"Your personal information is never shared without your explicit consent."},{icon:"❤️",t:"Compassion",d:"We understand your journey and provide a supportive, empathetic environment."}].map(({icon,t,d})=>(
              <div key={t} className="card p-6 hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
                <div className="text-4xl mb-3">{icon}</div>
                <h3 className="font-display font-bold text-gray-900 mb-2">{t}</h3>
                <p className="text-sm text-gray-500">{d}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-12">
          <Link href="/register" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 text-lg">
            <Heart className="w-5 h-5 fill-white" /> Join Us Today — It&apos;s Free
          </Link>
        </div>
      </div>
    </div>
  );
}
