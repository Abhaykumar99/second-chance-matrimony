"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Clock, ChevronRight, Heart } from "lucide-react";
import { mockBlogPosts } from "@/data";

const categories = ["All Articles","Relationships","Dating Tips","Remarriage","Self Growth","Success Stories","Safety Tips","Family & Life"];
const categoryCounts: Record<string,number> = { Relationships:18, "Dating Tips":15, Remarriage:14, "Self Growth":12, "Success Stories":10, "Safety Tips":8, "Family & Life":7 };

const popularArticles = [
  { title:"Signs You're Ready for a New Relationship", date:"Apr 15, 2024", img:"https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=80&h=60&fit=crop" },
  { title:"How to Handle Emotional Baggage", date:"Apr 12, 2024", img:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=80&h=60&fit=crop" },
  { title:"Balancing Kids and New Relationships", date:"Apr 6, 2024", img:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=80&h=60&fit=crop" },
  { title:"Creating a Strong Foundation Together", date:"Apr 5, 2024", img:"https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=80&h=60&fit=crop" },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = mockBlogPosts.filter((post) => {
    const matchCat = activeCategory === "All Articles" || post.category === activeCategory;
    const matchSearch = !searchQuery || post.title.toLowerCase().includes(searchQuery.toLowerCase()) || post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-br from-rose-pale via-white to-rose-pale py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="font-display font-bold text-4xl text-gray-900 mb-3">Our Blog & Articles</h1>
              <p className="text-gray-600 mb-6 leading-relaxed max-w-lg">
                Tips, stories and expert advice to help you find love, build meaningful relationships and start a happy new journey.
              </p>
              <div className="relative max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="w-full pl-10 pr-12 py-3.5 bg-white border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-DEFAULT/20 focus:border-primary-DEFAULT"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary-DEFAULT text-white rounded-lg flex items-center justify-center hover:opacity-90">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>
            <img src="https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=500&h=280&fit=crop" alt="Blog" className="w-full h-52 object-cover rounded-3xl shadow-soft hidden lg:block" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Pills */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeCategory === cat ? "bg-gradient-primary text-white shadow-pink" : "bg-white border border-gray-200 text-gray-600 hover:border-primary-DEFAULT hover:text-primary-DEFAULT"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Articles Grid */}
          <div className="lg:col-span-2">
            {filtered.length === 0 ? (
              <div className="card p-12 text-center">
                <div className="text-5xl mb-3">📝</div>
                <h3 className="font-display font-bold text-xl text-gray-900 mb-2">No articles found</h3>
                <p className="text-gray-500">Try a different search or category.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-5 mb-8">
                {filtered.map((post) => (
                  <div key={post.id} className="card-hover group overflow-hidden">
                    <div className="relative h-44">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 bg-primary-DEFAULT text-white text-xs font-bold px-2.5 py-1 rounded-full">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                        <span>{post.publishedAt}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime} min read</span>
                      </div>
                      <h3 className="font-display font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-DEFAULT transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-3">{post.excerpt}</p>
                      <Link href={`/blog/${post.slug}`} className="flex items-center gap-1 text-sm text-primary-DEFAULT font-semibold hover:gap-2 transition-all">
                        Read More <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
              <button className="w-9 h-9 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:border-primary-DEFAULT hover:text-primary-DEFAULT flex-shrink-0">‹</button>
              {[1,2,3,4,5,"...",10].map((p, i) => (
                <button key={i} className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors flex-shrink-0 ${i > 0 && i < 5 ? "hidden sm:inline-flex" : ""} ${p===1?"bg-primary-DEFAULT text-white":p==="..."?"text-gray-400":"border border-gray-200 text-gray-600 hover:border-primary-DEFAULT hover:text-primary-DEFAULT"}`}>{p}</button>
              ))}
              <button className="w-9 h-9 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:border-primary-DEFAULT hover:text-primary-DEFAULT flex-shrink-0">›</button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Popular Articles */}
            <div className="card p-5">
              <h3 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-amber-400">⭐</span> Popular Articles
              </h3>
              <div className="space-y-3">
                {popularArticles.map((a) => (
                  <Link key={a.title} href="/blog" className="flex gap-3 group">
                    <img src={a.img} alt="" className="w-16 h-12 rounded-lg object-cover flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 group-hover:text-primary-DEFAULT transition-colors line-clamp-2">{a.title}</p>
                      <p className="text-xs text-gray-400 mt-1 flex items-center gap-1"><Clock className="w-3 h-3" />{a.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="card p-5">
              <h3 className="font-display font-bold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-1.5">
                {Object.entries(categoryCounts).map(([cat, count]) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="w-full flex items-center justify-between py-2 px-1 rounded-lg hover:bg-gray-50 text-sm transition-colors group"
                  >
                    <span className="text-gray-600 group-hover:text-primary-DEFAULT transition-colors">{cat}</span>
                    <span className="font-bold text-primary-DEFAULT">{count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Share Story */}
            <div className="card p-5 bg-rose-pale border-primary-DEFAULT/20">
              <Heart className="w-6 h-6 text-primary-DEFAULT mb-2 fill-primary-DEFAULT" />
              <h3 className="font-display font-bold text-gray-900 mb-1">Share Your Story</h3>
              <p className="text-sm text-gray-600 mb-3">Inspire others with your journey and help spread hope.</p>
              <button className="w-full flex items-center justify-center py-2.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 text-sm">
                Share Now →
              </button>
            </div>

            {/* Newsletter */}
            <div className="card p-5">
              <div className="text-3xl mb-2">📧</div>
              <h3 className="font-display font-bold text-gray-900 mb-1">Stay Updated</h3>
              <p className="text-xs text-gray-500 mb-3">Subscribe to get the latest articles, success stories and tips.</p>
              <input type="email" placeholder="Enter your email" className="input-field mb-2 text-sm" />
              <button className="w-full py-2.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 text-sm">Subscribe</button>
              <p className="text-xs text-gray-400 text-center mt-2">🔒 We respect your privacy. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
