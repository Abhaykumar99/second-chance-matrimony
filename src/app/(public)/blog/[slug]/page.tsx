"use client";
import Link from "next/link";
import { Clock, ChevronLeft, Heart, Share2, Bookmark, Copy, CheckCircle } from "lucide-react";

const FacebookIcon = () => <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const TwitterIcon = () => <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>;
import { mockBlogPosts } from "@/data";
import { useState } from "react";

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = mockBlogPosts.find((p) => p.slug === params.slug) || mockBlogPosts[0];
  const related = mockBlogPosts.filter((p) => p.id !== post.id).slice(0, 3);
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const articleContent = `
Starting over after a difficult chapter in life is one of the most courageous things a person can do. Whether you've been through a divorce, lost a spouse, or are navigating single parenthood, the idea of finding love again can feel both exciting and terrifying.

But here's the truth: second chances at love are not only possible — they are beautiful, profound, and often more meaningful than first-time relationships.

## Why Second Chances Matter

When we go through heartbreak or loss, we gain something invaluable: wisdom. We learn what we truly value in a partner, what we need in a relationship, and most importantly, we learn about ourselves. This self-awareness makes us better partners the second time around.

Many of our members share that their second relationship is actually more fulfilling than their first. They approach it with maturity, patience, and a deeper understanding of what truly matters in life.

## The Emotional Journey

It's completely normal to feel a mix of emotions when considering a new relationship:

**Hope** — the possibility of happiness again is real and attainable.

**Fear** — being vulnerable again after being hurt is understandably scary.

**Guilt** — especially for widows/widowers who may feel they're being disloyal to their late partner.

**Excitement** — the prospect of new beginnings and fresh connections.

All of these feelings are valid. Give yourself permission to feel them without judgment.

## Practical Steps to Embrace Your Second Chance

**1. Heal before you seek.** Take time to process your past before jumping into something new. Rushing into a relationship before you're ready can lead to unnecessary pain.

**2. Redefine your standards.** Your past experiences have given you clarity. Use them to identify what you truly need — not just what seemed appealing before.

**3. Be honest from the start.** Share your story when you feel comfortable. Authenticity attracts the right people and filters out those who aren't right for you.

**4. Involve your support system.** Family and close friends can offer valuable perspective. Don't isolate yourself as you begin this new chapter.

**5. Trust the process.** Finding the right person takes time. Be patient with yourself and the journey.

## A Note on Children

If you're a single parent, you might worry about how a new relationship will affect your children. This is a real and important consideration. The right partner will understand and respect your role as a parent. They won't rush things with your children, and over time, they can become a positive presence in your family's life.

## The Role of Community

One of the most powerful aspects of platforms like Second Chance Matrimony is the community of people who truly understand your journey. You're not navigating this alone — thousands of others are walking the same path, finding love, companionship, and happiness again.

Their stories are proof that it's possible. Your story is still being written.

## Final Thoughts

Embracing a second chance at love requires courage, vulnerability, and faith in your own worthiness of happiness. You deserve love. You deserve companionship. You deserve to smile again.

The path forward may be uncertain, but it is full of possibility. Take it one step at a time, and remember — the best chapters of your life may still be ahead of you.
  `;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary-DEFAULT">Home</Link>
            <span>›</span>
            <Link href="/blog" className="hover:text-primary-DEFAULT">Blog</Link>
            <span>›</span>
            <span className="text-gray-900 truncate max-w-xs">{post.title}</span>
          </div>

          {/* Category */}
          <span className="inline-block bg-gradient-primary text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4">
            {post.category}
          </span>

          {/* Title */}
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 leading-tight mb-4">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
            <div className="flex items-center gap-2">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=32&h=32&fit=crop"
                alt={post.author}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="font-medium text-gray-700">{post.author}</span>
            </div>
            <span>•</span>
            <span>{post.publishedAt}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime} min read
            </span>
          </div>

          {/* Tags */}
          <div className="flex gap-2 flex-wrap mb-6">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                #{tag}
              </span>
            ))}
          </div>

          {/* Share + Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <span className="text-sm text-gray-500 font-medium">Share:</span>
            <button className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:opacity-90">
              <FacebookIcon />
            </button>
            <button className="w-8 h-8 bg-sky-500 text-white rounded-lg flex items-center justify-center hover:opacity-90">
              <TwitterIcon />
            </button>
            <button
              onClick={handleCopy}
              className="w-8 h-8 bg-gray-700 text-white rounded-lg flex items-center justify-center hover:opacity-90"
            >
              {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                  liked ? "border-primary-DEFAULT bg-rose-pale text-primary-DEFAULT" : "border-gray-200 text-gray-600 hover:border-primary-DEFAULT"
                }`}
              >
                <Heart className={`w-4 h-4 ${liked ? "fill-primary-DEFAULT" : ""}`} />
                {liked ? "Liked" : "Like"}
              </button>
              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                  bookmarked ? "border-primary-DEFAULT bg-rose-pale text-primary-DEFAULT" : "border-gray-200 text-gray-600 hover:border-primary-DEFAULT"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-primary-DEFAULT" : ""}`} />
                {bookmarked ? "Saved" : "Save"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Article Content */}
          <div className="lg:col-span-2">
            {/* Hero Image */}
            <div className="card overflow-hidden mb-8">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-72 object-cover"
              />
            </div>

            {/* Content */}
            <div className="card p-8 mb-8">
              <div className="prose prose-gray max-w-none">
                {articleContent.split("\n\n").map((para, i) => {
                  if (para.startsWith("## ")) {
                    return (
                      <h2 key={i} className="font-display font-bold text-xl text-gray-900 mt-8 mb-4 first:mt-0">
                        {para.replace("## ", "")}
                      </h2>
                    );
                  }
                  if (para.startsWith("**") && para.endsWith("**")) {
                    return null;
                  }
                  if (para.trim() === "") return null;

                  // Handle bold within paragraph
                  const parts = para.split(/(\*\*[^*]+\*\*)/g);
                  return (
                    <p key={i} className="text-gray-700 leading-relaxed mb-4 text-[15px]">
                      {parts.map((part, j) => {
                        if (part.startsWith("**") && part.endsWith("**")) {
                          return <strong key={j} className="font-bold text-gray-900">{part.slice(2, -2)}</strong>;
                        }
                        return part;
                      })}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Author Card */}
            <div className="card p-6 mb-8 flex items-start gap-4">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop"
                alt={post.author}
                className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
              />
              <div>
                <p className="text-xs text-gray-500 mb-1">Written by</p>
                <h3 className="font-display font-bold text-gray-900">{post.author}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Relationship counselor and author with over 10 years of experience helping individuals navigate life transitions and find meaningful connections.
                </p>
              </div>
            </div>

            {/* Related Articles */}
            <div>
              <h2 className="font-display font-bold text-xl text-gray-900 mb-5">Related Articles</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {related.map((rpost) => (
                  <Link key={rpost.id} href={`/blog/${rpost.slug}`} className="card-hover group overflow-hidden block">
                    <img src={rpost.image} alt={rpost.title} className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="p-3">
                      <span className="text-xs text-primary-DEFAULT font-semibold">{rpost.category}</span>
                      <h3 className="font-semibold text-sm text-gray-900 mt-1 line-clamp-2 group-hover:text-primary-DEFAULT transition-colors">
                        {rpost.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />{rpost.readTime} min read
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-24 self-start">
            {/* Back */}
            <Link href="/blog" className="flex items-center gap-2 text-sm text-primary-DEFAULT font-semibold hover:underline">
              <ChevronLeft className="w-4 h-4" /> Back to All Articles
            </Link>

            {/* CTA */}
            <div className="card p-5 bg-gradient-primary text-white">
              <div className="text-3xl mb-3">💕</div>
              <h3 className="font-display font-bold text-lg mb-2">Ready to Find Your Second Chance?</h3>
              <p className="text-white/80 text-sm mb-4">
                Join thousands of members who have found love and happiness again.
              </p>
              <Link
                href="/register"
                className="w-full flex items-center justify-center py-2.5 bg-white text-primary-DEFAULT font-bold rounded-xl hover:bg-gray-50 transition-colors text-sm"
              >
                Register Free →
              </Link>
            </div>

            {/* Newsletter */}
            <div className="card p-5">
              <div className="text-2xl mb-2">📧</div>
              <h3 className="font-display font-bold text-gray-900 mb-1">Get More Stories</h3>
              <p className="text-xs text-gray-500 mb-3">
                Subscribe for the latest relationship tips and success stories.
              </p>
              <input type="email" placeholder="Your email address" className="input-field text-sm mb-2" />
              <button className="w-full py-2.5 bg-gradient-primary text-white font-bold rounded-xl shadow-pink hover:opacity-90 text-sm">
                Subscribe
              </button>
            </div>

            {/* Popular Tags */}
            <div className="card p-5">
              <h3 className="font-display font-bold text-gray-900 mb-3">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {["second chance", "relationships", "healing", "remarriage", "single parent", "trust", "self love", "dating tips"].map((tag) => (
                  <Link
                    key={tag}
                    href="/blog"
                    className="px-3 py-1 bg-gray-50 border border-gray-200 text-gray-600 text-xs font-medium rounded-full hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="card p-5">
              <h3 className="font-display font-bold text-gray-900 mb-3">
                <Share2 className="w-4 h-4 inline mr-1" /> Share This Article
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center gap-2 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl hover:opacity-90">
                  <FacebookIcon /> Facebook
                </button>
                <button className="flex items-center justify-center gap-2 py-2 bg-sky-500 text-white text-xs font-bold rounded-xl hover:opacity-90">
                  <TwitterIcon /> Twitter
                </button>
                <button
                  onClick={handleCopy}
                  className="col-span-2 flex items-center justify-center gap-2 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-xl hover:border-primary-DEFAULT hover:text-primary-DEFAULT transition-colors"
                >
                  {copied ? <CheckCircle className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Link Copied!" : "Copy Link"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
