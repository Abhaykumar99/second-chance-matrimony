"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, MapPin, ArrowRight, Quote } from "lucide-react";
import { mockSuccessStories } from "@/data";

const categories = [
  { id: "all", label: "All Stories", icon: "⊞" },
  { id: "married", label: "Recently Married", icon: "💍" },
  { id: "long", label: "Long Term Relationships", icon: "❤️" },
  { id: "single", label: "From Single Parents", icon: "👨‍👧" },
  { id: "divorced", label: "From Divorcees", icon: "💔" },
  { id: "widow", label: "From Widows / Widowers", icon: "🕊️" },
];

const stats = [
  { icon: "❤️", value: "10,000+", label: "Successful Stories" },
  { icon: "👥", value: "50,000+", label: "Happy Members" },
  { icon: "💍", value: "15,000+", label: "Matches Created" },
  { icon: "✅", value: "100%", label: "Verified & Trusted" },
];

export default function SuccessStoriesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-pale via-white to-rose-pale py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Heart className="w-5 h-5 text-primary-DEFAULT fill-primary-DEFAULT animate-pulse-soft" />
                <span className="text-primary-DEFAULT font-semibold text-sm">Real Love Stories</span>
              </div>
              <h1 className="font-display font-bold text-4xl lg:text-5xl text-gray-900 leading-tight mb-4">
                Success Stories
              </h1>
              <p className="text-xl text-gray-700 font-medium mb-3">Real Stories. Real People. True Second Chances.</p>
              <div className="w-12 h-1 bg-primary-DEFAULT rounded-full mb-4" />
              <p className="text-gray-600 leading-relaxed max-w-lg">
                Thousands of members have found love, companionship and happiness again. Here are some of their stories.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&h=320&fit=crop"
                alt="Happy couple"
                className="w-full h-64 object-cover rounded-3xl shadow-soft"
              />
              <div className="absolute -bottom-3 -left-3 text-4xl animate-float">💗</div>
              <div className="absolute top-4 -right-2 text-3xl animate-float" style={{ animationDelay: "1s" }}>❤️</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? "bg-primary-DEFAULT text-white shadow-pink"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-primary-DEFAULT hover:text-primary-DEFAULT"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {mockSuccessStories.map((story) => (
            <div key={story.id} className="card-hover group overflow-hidden">
              <div className="relative h-56">
                <img
                  src={story.image}
                  alt={story.coupleNames}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 bg-primary-DEFAULT text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <span>📅</span>
                  Married {story.marriedDate}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-gray-900 text-lg">{story.coupleNames}</h3>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5 mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  {story.location}
                </p>
                <p className="text-sm text-gray-600 italic leading-relaxed line-clamp-3">
                  "{story.quote}"
                </p>
                <button className="mt-3 text-sm text-primary-DEFAULT font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  Read Their Story <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="card p-6 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <div className="font-display font-bold text-xl text-gray-900">{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              </div>
            ))}
            <div className="md:border-l md:border-gray-200 md:pl-6 text-center">
              <p className="text-sm font-medium text-gray-700 mb-3">Your love story could be next!</p>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 text-sm"
              >
                Register Free Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Testimonial Quote */}
        <div className="bg-rose-pale rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1 text-center lg:text-left">
            <Quote className="w-8 h-8 text-primary-DEFAULT/30 mb-3 mx-auto lg:mx-0" />
            <p className="text-lg text-gray-700 italic leading-relaxed font-medium">
              "Second Chance Matrimony not only helped us find each other, but also gave us a second chance at happiness and a beautiful future together."
            </p>
            <p className="text-primary-DEFAULT font-bold mt-4 text-sm">— Happy Members</p>
          </div>
          <div className="flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1521146764736-56c929d59c83?w=200&h=200&fit=crop"
              alt="Happy couple"
              className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-soft"
            />
          </div>
        </div>

        {/* View More */}
        <div className="text-center mt-8">
          <button className="px-8 py-3.5 border-2 border-primary-DEFAULT text-primary-DEFAULT font-bold rounded-xl hover:bg-rose-pale transition-colors">
            View More Stories
          </button>
        </div>
      </div>
    </div>
  );
}
