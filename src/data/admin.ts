import type {
  AdminUserRecord, VerificationRequest, UserReport, AdminMatchRecord,
  AdminSubscription, AdminPayment, ContentPage, AdminSuccessStory,
  AdminBlogPost, SupportTicket, TicketMessage, AdminNotificationCampaign,
  Coupon, AnalyticsSnapshot, Moderator, AuditLogEntry, AdminProfile, DashboardKpi,
} from "@/types/admin";

const AV = (seed: string) => `https://images.unsplash.com/${seed}?w=80&h=80&fit=crop`;

const avatars = [
  "photo-1573496359142-b8d87734a5a2", "photo-1560250097-0b93528c311a",
  "photo-1494790108377-be9c29b29330", "photo-1472099645785-5658abf4ff4e",
  "photo-1438761681033-6461ffad8d80", "photo-1500648767791-00dcc994a43e",
  "photo-1519085360753-af0119f7cbe7", "photo-1507003211169-0a1dd7228f2d",
  "photo-1517841905240-472988babdf9", "photo-1531746020798-e6953c6e8e04",
  "photo-1488426862026-3ee34a7d66df", "photo-1487412720507-e7ab37603c6f",
];

const names = [
  "Priya Mehta", "Arjun Nair", "Ananya Joshi", "Rohit Verma", "Neha Singh",
  "Karan Malhotra", "Meera Iyer", "Saurabh Desai", "Divya Kapoor", "Vikram Rao",
  "Sneha Patil", "Aditya Khanna", "Pooja Reddy", "Rahul Bhatt", "Kavya Menon",
  "Aman Gupta", "Ishita Sharma", "Nikhil Jain", "Tanvi Rao", "Suresh Pillai",
];

const cities = ["Mumbai", "Delhi", "Bangalore", "Pune", "Jaipur", "Chandigarh", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad"];
const states = ["Maharashtra", "Delhi", "Karnataka", "Maharashtra", "Rajasthan", "Punjab", "Telangana", "Tamil Nadu", "West Bengal", "Gujarat"];

function pick<T>(arr: readonly T[], i: number): T { return arr[i % arr.length]; }

// ============================================================
// DASHBOARD KPIs
// ============================================================
export const dashboardKpis: DashboardKpi[] = [
  { label: "Total Users", value: "52,847", change: 8.2, changeLabel: "vs last month", trend: "up" },
  { label: "Active Subscriptions", value: "8,412", change: 12.4, changeLabel: "vs last month", trend: "up" },
  { label: "Monthly Revenue", value: "₹24.8L", change: 6.7, changeLabel: "vs last month", trend: "up" },
  { label: "New Signups Today", value: "342", change: -3.1, changeLabel: "vs yesterday", trend: "down" },
  { label: "Matches Created", value: "9,156", change: 15.3, changeLabel: "vs last month", trend: "up" },
  { label: "Open Reports", value: "23", change: -18.5, changeLabel: "vs last week", trend: "down" },
  { label: "Pending Verifications", value: "187", change: 4.2, changeLabel: "vs yesterday", trend: "up" },
  { label: "Support Tickets", value: "64", change: -9.8, changeLabel: "vs last week", trend: "down" },
];

export const revenueChartData = [
  { label: "Jan", value: 1680000 }, { label: "Feb", value: 1820000 }, { label: "Mar", value: 1750000 },
  { label: "Apr", value: 2010000 }, { label: "May", value: 2240000 }, { label: "Jun", value: 2150000 },
  { label: "Jul", value: 2380000 }, { label: "Aug", value: 2290000 }, { label: "Sep", value: 2480000 },
  { label: "Oct", value: 2620000 }, { label: "Nov", value: 2540000 }, { label: "Dec", value: 2480000 },
];

export const signupChartData = [
  { label: "Mon", value: 285 }, { label: "Tue", value: 312 }, { label: "Wed", value: 298 },
  { label: "Thu", value: 356 }, { label: "Fri", value: 410 }, { label: "Sat", value: 468 },
  { label: "Sun", value: 342 },
];

export const planDistribution = [
  { label: "Basic", value: 44391, color: "#9CA3AF" },
  { label: "Premium", value: 6203, color: "#E01560" },
  { label: "Elite", value: 2209, color: "#F59E0B" },
];

export const genderDistribution = [
  { label: "Male", value: 27890, color: "#3B82F6" },
  { label: "Female", value: 24957, color: "#E01560" },
];

export const recentActivityFeed = [
  { id: "1", icon: "👤", text: "New user Priya Mehta registered", time: "2 min ago", type: "signup" },
  { id: "2", icon: "🛡️", text: "Government ID verification approved for Arjun Nair", time: "8 min ago", type: "verification" },
  { id: "3", icon: "🚩", text: "New report filed against profile #SCM78234", time: "14 min ago", type: "report" },
  { id: "4", icon: "💳", text: "Payment of ₹999 received from Karan Malhotra", time: "22 min ago", type: "payment" },
  { id: "5", icon: "❤️", text: "New match created between Neha Singh & Rohit Verma", time: "35 min ago", type: "match" },
  { id: "6", icon: "🎫", text: "Support ticket #4521 marked resolved", time: "48 min ago", type: "support" },
  { id: "7", icon: "⛔", text: "Account suspended: suspicious activity detected", time: "1 hour ago", type: "moderation" },
  { id: "8", icon: "📝", text: "Blog post 'Healing After Divorce' published", time: "2 hours ago", type: "content" },
];

// ============================================================
// USERS
// ============================================================
export const adminUsers: AdminUserRecord[] = Array.from({ length: 20 }, (_, i) => ({
  id: `USR${10234 + i}`,
  name: pick(names, i),
  email: `${pick(names, i).toLowerCase().replace(" ", ".")}@email.com`,
  mobile: `+91 9${(800000000 + i * 137).toString().slice(0, 9)}`,
  avatar: AV(pick(avatars, i)),
  age: 26 + (i % 18),
  gender: i % 2 === 0 ? "female" : "male",
  city: pick(cities, i),
  state: pick(states, i),
  plan: i % 7 === 0 ? "elite" : i % 3 === 0 ? "premium" : "basic",
  status: i % 11 === 0 ? "suspended" : i % 13 === 0 ? "banned" : i % 9 === 0 ? "pending" : "active",
  kycStatus: i % 5 === 0 ? "pending" : i % 8 === 0 ? "rejected" : i % 6 === 0 ? "not_submitted" : "verified",
  riskLevel: i % 12 === 0 ? "high" : i % 9 === 0 ? "medium" : "low",
  joinedOn: `${["May", "Apr", "Mar", "Feb", "Jan"][i % 5]} ${(i % 27) + 1}, 2024`,
  lastActive: i % 3 === 0 ? "Online now" : `${(i % 12) + 1} hours ago`,
  profileCompleteness: 45 + (i % 11) * 5,
  reportsCount: i % 12 === 0 ? 3 : i % 7 === 0 ? 1 : 0,
  isVerified: i % 4 !== 0,
  totalSpend: i % 7 === 0 ? 1999 : i % 3 === 0 ? 999 : 0,
  matchesCount: i % 15,
  interestsSent: i % 22,
  interestsReceived: i % 18,
  loginCount: 12 + i * 4,
  source: i % 4 === 0 ? "referral" : i % 3 === 0 ? "ad_campaign" : i % 5 === 0 ? "partner" : "organic",
}));

// ============================================================
// VERIFICATION REQUESTS
// ============================================================
export const verificationRequests: VerificationRequest[] = Array.from({ length: 14 }, (_, i) => ({
  id: `VRF${5001 + i}`,
  user: { id: `USR${10234 + i}`, name: pick(names, i), avatar: AV(pick(avatars, i)), email: `${pick(names, i).toLowerCase().replace(" ", ".")}@email.com` },
  type: pick(["government_id", "selfie", "address", "background"] as const, i),
  documentUrl: "#",
  submittedOn: `${["Jun 14", "Jun 13", "Jun 12", "Jun 11", "Jun 10"][i % 5]}, 2026, ${9 + (i % 8)}:${(i * 7) % 60} AM`,
  status: i % 6 === 0 ? "rejected" : i % 4 === 0 ? "needs_info" : i % 3 === 0 ? "approved" : "pending",
  reviewedBy: i % 3 === 0 ? "Anjali Rao" : undefined,
  reviewedOn: i % 3 === 0 ? "Jun 12, 2026" : undefined,
  priority: i % 9 === 0 ? "high" : i % 4 === 0 ? "normal" : "low",
}));

// ============================================================
// REPORTS
// ============================================================
const reportCategories = ["fake_profile", "harassment", "inappropriate_content", "spam", "scam", "offensive_language"] as const;
export const userReports: UserReport[] = Array.from({ length: 16 }, (_, i) => ({
  id: `RPT${7001 + i}`,
  reportedUser: { id: `USR${10300 + i}`, name: pick(names, i + 3), avatar: AV(pick(avatars, i + 3)) },
  reportedBy: { id: `USR${10500 + i}`, name: pick(names, i + 7), avatar: AV(pick(avatars, i + 7)) },
  category: pick(reportCategories, i),
  description: [
    "Profile photos appear to be stock images, not the actual person.",
    "Sent inappropriate messages after I declined further conversation.",
    "Profile contains content that violates community guidelines.",
    "Receiving repeated unsolicited messages and interest requests.",
    "Asked for money transfer claiming a financial emergency.",
    "Used offensive language during a chat conversation.",
  ][i % 6],
  status: i % 8 === 0 ? "resolved" : i % 5 === 0 ? "dismissed" : i % 3 === 0 ? "investigating" : "open",
  priority: i % 10 === 0 ? "urgent" : i % 6 === 0 ? "high" : i % 3 === 0 ? "medium" : "low",
  createdOn: `Jun ${14 - (i % 10)}, 2026`,
  resolvedOn: i % 8 === 0 ? "Jun 13, 2026" : undefined,
  assignedTo: i % 3 === 0 ? "Vikram Singh" : undefined,
}));

// ============================================================
// MATCHES
// ============================================================
export const adminMatches: AdminMatchRecord[] = Array.from({ length: 14 }, (_, i) => ({
  id: `MTC${3001 + i}`,
  userA: { id: `USR${10234 + i}`, name: pick(names, i), avatar: AV(pick(avatars, i)) },
  userB: { id: `USR${10250 + i}`, name: pick(names, i + 5), avatar: AV(pick(avatars, i + 5)) },
  matchedOn: `Jun ${14 - (i % 12)}, 2026`,
  compatibilityScore: 65 + (i % 33),
  status: i % 10 === 0 ? "married" : i % 7 === 0 ? "unmatched" : i % 4 === 0 ? "stalled" : i % 3 === 0 ? "messaging" : "active",
  messagesExchanged: i * 14,
  lastActivity: i % 3 === 0 ? "2 hours ago" : `${i % 6 + 1} days ago`,
  flagged: i % 11 === 0,
}));

// ============================================================
// SUBSCRIPTIONS
// ============================================================
export const adminSubscriptions: AdminSubscription[] = Array.from({ length: 16 }, (_, i) => ({
  id: `SUB${4001 + i}`,
  user: { id: `USR${10234 + i}`, name: pick(names, i), avatar: AV(pick(avatars, i)), email: `${pick(names, i).toLowerCase().replace(" ", ".")}@email.com` },
  plan: i % 5 === 0 ? "elite" : i % 2 === 0 ? "premium" : "basic",
  amount: i % 5 === 0 ? 1999 : i % 2 === 0 ? 999 : 499,
  startDate: `${["May", "Apr", "Mar"][i % 3]} ${(i % 27) + 1}, 2026`,
  endDate: `${["Aug", "Jul", "Jun"][i % 3]} ${(i % 27) + 1}, 2026`,
  status: i % 9 === 0 ? "cancelled" : i % 7 === 0 ? "expired" : i % 11 === 0 ? "refunded" : i % 13 === 0 ? "trial" : "active",
  autoRenew: i % 3 !== 0,
  paymentMethod: i % 3 === 0 ? "UPI" : i % 2 === 0 ? "Credit Card" : "Net Banking",
  invoiceId: `INV-2026-${8800 + i}`,
}));

// ============================================================
// PAYMENTS
// ============================================================
export const adminPayments: AdminPayment[] = Array.from({ length: 18 }, (_, i) => ({
  id: `PAY${9001 + i}`,
  transactionId: `TXN${("" + (820000000 + i * 9173)).slice(0, 12)}`,
  user: { id: `USR${10234 + i}`, name: pick(names, i), avatar: AV(pick(avatars, i)) },
  amount: i % 5 === 0 ? 1999 : i % 2 === 0 ? 999 : 499,
  plan: i % 5 === 0 ? "Premium Plus" : i % 2 === 0 ? "Premium" : "Basic",
  method: pick(["card", "upi", "netbanking", "wallet"] as const, i),
  status: i % 9 === 0 ? "failed" : i % 11 === 0 ? "refunded" : i % 14 === 0 ? "disputed" : i % 6 === 0 ? "pending" : "success",
  date: `Jun ${14 - (i % 12)}, 2026, ${9 + (i % 10)}:${(i * 9) % 60} AM`,
  gateway: i % 3 === 0 ? "stripe" : i % 2 === 0 ? "payu" : "razorpay",
  gatewayFee: Math.round((i % 5 === 0 ? 1999 : i % 2 === 0 ? 999 : 499) * 0.02),
  refundReason: i % 11 === 0 ? "Customer requested refund within 7-day window" : undefined,
}));

// ============================================================
// CONTENT PAGES
// ============================================================
export const contentPages: ContentPage[] = [
  { id: "CNT001", title: "Homepage Hero Banner", slug: "home-hero", type: "banner", status: "published", lastEditedBy: "Anjali Rao", lastEditedOn: "Jun 10, 2026", views: 284502 },
  { id: "CNT002", title: "About Us", slug: "about", type: "page", status: "published", lastEditedBy: "Vikram Singh", lastEditedOn: "May 28, 2026", views: 18420 },
  { id: "CNT003", title: "Privacy Policy", slug: "privacy", type: "legal", status: "published", lastEditedBy: "Legal Team", lastEditedOn: "Apr 15, 2026", views: 9821 },
  { id: "CNT004", title: "Terms & Conditions", slug: "terms", type: "legal", status: "published", lastEditedBy: "Legal Team", lastEditedOn: "Apr 15, 2026", views: 7234 },
  { id: "CNT005", title: "Summer Offer Banner", slug: "summer-offer", type: "banner", status: "draft", lastEditedBy: "Riya Kapoor", lastEditedOn: "Jun 13, 2026", views: 0 },
  { id: "CNT006", title: "Is registration really free?", slug: "faq-free-reg", type: "faq_item", status: "published", lastEditedBy: "Support Team", lastEditedOn: "Mar 2, 2026", views: 12043 },
  { id: "CNT007", title: "How does verification work?", slug: "faq-verification", type: "faq_item", status: "published", lastEditedBy: "Support Team", lastEditedOn: "Mar 2, 2026", views: 15820 },
  { id: "CNT008", title: "Safety Center Page", slug: "safety", type: "page", status: "published", lastEditedBy: "Anjali Rao", lastEditedOn: "May 5, 2026", views: 22910 },
  { id: "CNT009", title: "Refund Policy", slug: "refund-policy", type: "legal", status: "archived", lastEditedBy: "Legal Team", lastEditedOn: "Jan 18, 2026", views: 3120 },
];

// ============================================================
// SUCCESS STORIES (Admin)
// ============================================================
export const adminSuccessStories: AdminSuccessStory[] = [
  { id: "STR001", coupleNames: "Rohit & Anjali", location: "Delhi, India", marriedDate: "Feb 2026", image: AV("photo-1521146764736-56c929d59c83"), quote: "Second Chance Matrimony gave me hope and today I have a beautiful life partner.", status: "published", submittedOn: "Mar 1, 2026", featured: true, category: "Divorcees" },
  { id: "STR002", coupleNames: "Neha & Sandeep", location: "Pune, India", marriedDate: "Jan 2026", image: AV("photo-1583939003579-730e3918a45a"), quote: "We connected, understood each other's past and built a strong bond.", status: "published", submittedOn: "Feb 10, 2026", featured: true, category: "Divorcees" },
  { id: "STR003", coupleNames: "Meera & Arvind", location: "Bangalore, India", marriedDate: "Dec 2025", image: AV("photo-1529634806980-85c3dd6d34ac"), quote: "It was easy to communicate and the verification process gave us trust.", status: "published", submittedOn: "Jan 5, 2026", featured: false, category: "Widowers" },
  { id: "STR004", coupleNames: "Pooja & Karan", location: "Chennai, India", marriedDate: "Oct 2025", image: AV("photo-1585829365295-ab7cd400c167"), quote: "As a single parent, I found my perfect match here. Truly grateful!", status: "published", submittedOn: "Nov 2, 2025", featured: false, category: "Single Parents" },
  { id: "STR005", coupleNames: "Vikram & Sneha", location: "Hyderabad, India", marriedDate: "Pending", image: AV("photo-1519741497674-611481863552"), quote: "Submitted our story last week, waiting on verification of married certificate.", status: "pending_review", submittedOn: "Jun 9, 2026", featured: false, category: "Divorcees" },
  { id: "STR006", coupleNames: "Ankit & Priya", location: "Jaipur, India", marriedDate: "Mar 2026", image: AV("photo-1511285560929-80b456fea0bc"), quote: "Thank you for helping us build our beautiful family.", status: "draft", submittedOn: "Jun 5, 2026", featured: false, category: "Single Parents" },
  { id: "STR007", coupleNames: "Suresh & Anitha", location: "Mumbai, India", marriedDate: "—", image: AV("photo-1521334884684-d80222895322"), quote: "Submission contained unverifiable claims, flagged for follow-up.", status: "rejected", submittedOn: "May 28, 2026", featured: false, category: "Widowers" },
];

// ============================================================
// BLOG POSTS (Admin)
// ============================================================
export const adminBlogPosts: AdminBlogPost[] = [
  { id: "BLG001", title: "Starting Over: Embracing Second Chances in Life and Love", slug: "starting-over-second-chances", author: "Dr. Priya Kapoor", authorAvatar: AV("photo-1573496359142-b8d87734a5a2"), category: "Relationships", status: "published", publishedOn: "May 10, 2026", views: 18420, comments: 64, featuredImage: AV("photo-1522202176988-66273c2fd55f") },
  { id: "BLG002", title: "How to Build Trust Again in a Relationship", slug: "build-trust-relationship", author: "Anita Sharma", authorAvatar: AV("photo-1494790108377-be9c29b29330"), category: "Dating Tips", status: "published", publishedOn: "May 6, 2026", views: 12940, comments: 38, featuredImage: AV("photo-1501854140801-50d01698950b") },
  { id: "BLG003", title: "Healing from the Past and Moving Forward", slug: "healing-past-moving-forward", author: "Rahul Mehta", authorAvatar: AV("photo-1472099645785-5658abf4ff4e"), category: "Self Growth", status: "published", publishedOn: "May 2, 2026", views: 21830, comments: 92, featuredImage: AV("photo-1516912481808-3406841bd33c") },
  { id: "BLG004", title: "Important Questions to Ask Before Getting Serious", slug: "questions-before-getting-serious", author: "Sunita Gupta", authorAvatar: AV("photo-1438761681033-6461ffad8d80"), category: "Dating Tips", status: "scheduled", publishedOn: "Jun 20, 2026", views: 0, comments: 0, featuredImage: AV("photo-1521295121783-8a321d551ad2") },
  { id: "BLG005", title: "Self Love: The First Step towards Finding Love", slug: "self-love-finding-love", author: "Dr. Priya Kapoor", authorAvatar: AV("photo-1573496359142-b8d87734a5a2"), category: "Self Growth", status: "draft", publishedOn: "—", views: 0, comments: 0, featuredImage: AV("photo-1542596768-5d1d21f1cf98") },
  { id: "BLG006", title: "Talking to Family About Remarriage", slug: "talking-family-remarriage", author: "Anita Sharma", authorAvatar: AV("photo-1494790108377-be9c29b29330"), category: "Family & Life", status: "published", publishedOn: "Apr 20, 2026", views: 9650, comments: 27, featuredImage: AV("photo-1529156069898-49953e39b3ac") },
  { id: "BLG007", title: "Red Flags to Watch For When Dating Again", slug: "red-flags-dating-again", author: "Vikram Singh", authorAvatar: AV("photo-1507003211169-0a1dd7228f2d"), category: "Safety Tips", status: "archived", publishedOn: "Jan 14, 2026", views: 14200, comments: 51, featuredImage: AV("photo-1518199266791-5375a83190b7") },
];

// ============================================================
// SUPPORT TICKETS
// ============================================================
const ticketCategories = ["account", "billing", "technical", "safety", "verification", "other"] as const;
export const supportTickets: SupportTicket[] = Array.from({ length: 16 }, (_, i) => ({
  id: `TKT${2001 + i}`,
  ticketNumber: `#${45210 + i}`,
  user: { id: `USR${10234 + i}`, name: pick(names, i), avatar: AV(pick(avatars, i)), email: `${pick(names, i).toLowerCase().replace(" ", ".")}@email.com`, plan: i % 3 === 0 ? "Premium" : "Basic" },
  subject: [
    "Unable to upload profile photos", "Payment deducted but plan not activated", "How do I delete my account?",
    "Received inappropriate message from a match", "Verification stuck at 67% for 3 days", "Can't reset my password",
    "Refund request for premium subscription", "Profile shows as unverified despite uploading ID",
  ][i % 8],
  category: pick(ticketCategories, i),
  status: i % 9 === 0 ? "closed" : i % 7 === 0 ? "resolved" : i % 5 === 0 ? "waiting_on_user" : i % 3 === 0 ? "in_progress" : "open",
  priority: i % 10 === 0 ? "urgent" : i % 6 === 0 ? "high" : i % 3 === 0 ? "medium" : "low",
  assignedTo: i % 4 !== 0 ? { id: "MOD01", name: "Riya Kapoor", avatar: AV("photo-1531746020798-e6953c6e8e04") } : undefined,
  createdOn: `Jun ${14 - (i % 12)}, 2026`,
  lastUpdated: `${i % 10 + 1} hours ago`,
  messageCount: 2 + (i % 8),
  satisfactionRating: i % 7 === 0 ? 5 : i % 9 === 0 ? 3 : undefined,
}));

export const ticketMessages: TicketMessage[] = [
  { id: "M1", sender: "user", senderName: "Priya Mehta", senderAvatar: AV("photo-1573496359142-b8d87734a5a2"), message: "Hi, I'm trying to upload my profile photos but it keeps failing with an error. I've tried 3 different images.", timestamp: "Jun 12, 2026, 10:15 AM" },
  { id: "M2", sender: "agent", senderName: "Riya Kapoor", senderAvatar: AV("photo-1531746020798-e6953c6e8e04"), message: "Hi Priya, thanks for reaching out! Could you let me know what file format and size the images are? Our system supports JPG/PNG up to 5MB.", timestamp: "Jun 12, 2026, 10:42 AM" },
  { id: "M3", sender: "user", senderName: "Priya Mehta", senderAvatar: AV("photo-1573496359142-b8d87734a5a2"), message: "They are JPG files, around 8MB each from my phone camera.", timestamp: "Jun 12, 2026, 11:03 AM" },
  { id: "M4", sender: "agent", senderName: "Riya Kapoor", senderAvatar: AV("photo-1531746020798-e6953c6e8e04"), message: "Found it! That's exceeding our 5MB limit. Could you try compressing them or use a different photo? I've also flagged this for our team to increase the upload limit.", timestamp: "Jun 12, 2026, 11:20 AM" },
  { id: "M5", sender: "user", senderName: "Priya Mehta", senderAvatar: AV("photo-1573496359142-b8d87734a5a2"), message: "That worked! Thank you so much for the quick help 🙏", timestamp: "Jun 12, 2026, 12:05 PM" },
];

// ============================================================
// NOTIFICATION CAMPAIGNS
// ============================================================
export const notificationCampaigns: AdminNotificationCampaign[] = [
  { id: "CMP001", title: "Welcome Series — Day 1", message: "Complete your profile to get 3x more matches!", type: "push", audience: "new_users", status: "sent", sentOn: "Jun 14, 2026", recipientCount: 342, openRate: 68, clickRate: 24 },
  { id: "CMP002", title: "Premium Upgrade — 20% OFF", message: "Limited time offer! Upgrade to Premium and save 20%.", type: "email", audience: "basic", status: "sent", sentOn: "Jun 12, 2026", recipientCount: 44391, openRate: 31, clickRate: 8 },
  { id: "CMP003", title: "We Miss You!", message: "It's been a while — come back and discover new matches.", type: "push", audience: "inactive", status: "scheduled", scheduledFor: "Jun 18, 2026, 10:00 AM", recipientCount: 8204 },
  { id: "CMP004", title: "Profile Verification Reminder", message: "Verify your profile to build trust and get more responses.", type: "in_app", audience: "all", status: "sent", sentOn: "Jun 10, 2026", recipientCount: 52847, openRate: 54, clickRate: 19 },
  { id: "CMP005", title: "Elite Member Exclusive Event", message: "Join our exclusive virtual meetup this weekend!", type: "email", audience: "premium", status: "draft", recipientCount: 6203 },
  { id: "CMP006", title: "Safety Tips Newsletter", message: "Stay safe while dating online — read our latest safety guide.", type: "sms", audience: "all", status: "sending", recipientCount: 52847 },
];

// ============================================================
// COUPONS
// ============================================================
export const coupons: Coupon[] = [
  { id: "CPN001", code: "SCM20", description: "20% off on Premium & Premium Plus plans", discountType: "percentage", discountValue: 20, applicablePlans: ["Premium", "Premium Plus"], usageLimit: 5000, usedCount: 3842, validFrom: "May 1, 2026", validTo: "May 31, 2026", status: "expired" },
  { id: "CPN002", code: "WELCOME50", description: "Flat ₹500 off for first-time subscribers", discountType: "flat", discountValue: 500, applicablePlans: ["Premium"], usageLimit: 10000, usedCount: 6204, validFrom: "Jan 1, 2026", validTo: "Dec 31, 2026", status: "active" },
  { id: "CPN003", code: "SECONDCHANCE25", description: "25% off all plans — anniversary special", discountType: "percentage", discountValue: 25, applicablePlans: ["Basic", "Premium", "Premium Plus"], usageLimit: 2000, usedCount: 487, validFrom: "Jun 15, 2026", validTo: "Jun 30, 2026", status: "scheduled" },
  { id: "CPN004", code: "FESTIVE999", description: "Premium Plus at flat ₹999", discountType: "flat", discountValue: 1000, applicablePlans: ["Premium Plus"], usageLimit: 1500, usedCount: 1498, validFrom: "Apr 1, 2026", validTo: "Apr 15, 2026", status: "expired" },
  { id: "CPN005", code: "REFER100", description: "₹100 off for referred users", discountType: "flat", discountValue: 100, applicablePlans: ["Basic", "Premium"], usageLimit: 50000, usedCount: 8921, validFrom: "Jan 1, 2026", validTo: "Dec 31, 2026", status: "active" },
  { id: "CPN006", code: "TESTPROMO", description: "Internal testing coupon — do not distribute", discountType: "percentage", discountValue: 99, applicablePlans: ["Basic"], usageLimit: 10, usedCount: 2, validFrom: "Jun 1, 2026", validTo: "Jun 30, 2026", status: "disabled" },
];

// ============================================================
// ANALYTICS
// ============================================================
export const analyticsSnapshots: AnalyticsSnapshot[] = Array.from({ length: 30 }, (_, i) => ({
  date: `Jun ${i + 1}`,
  newSignups: 280 + Math.round(Math.sin(i / 3) * 60) + (i % 5) * 10,
  activeUsers: 18000 + Math.round(Math.cos(i / 4) * 1500) + i * 40,
  matchesCreated: 240 + Math.round(Math.sin(i / 2) * 50),
  revenue: 78000 + Math.round(Math.cos(i / 5) * 12000) + i * 600,
  subscriptions: 180 + Math.round(Math.sin(i / 3) * 30),
  messagesExchanged: 12000 + Math.round(Math.cos(i / 3) * 2000),
}));

export const acquisitionChannels = [
  { label: "Organic Search", value: 38, color: "#E01560" },
  { label: "Social Media", value: 24, color: "#3B82F6" },
  { label: "Referral", value: 18, color: "#10B981" },
  { label: "Paid Ads", value: 14, color: "#F59E0B" },
  { label: "Partnerships", value: 6, color: "#8B5CF6" },
];

export const cityWiseUsers = [
  { city: "Mumbai", users: 8420 }, { city: "Delhi NCR", users: 7680 }, { city: "Bangalore", users: 6240 },
  { city: "Pune", users: 4580 }, { city: "Hyderabad", users: 3920 }, { city: "Chennai", users: 3410 },
  { city: "Jaipur", users: 2680 }, { city: "Chandigarh", users: 1940 },
];

// ============================================================
// MODERATORS
// ============================================================
export const moderators: Moderator[] = [
  { id: "MOD001", name: "Anjali Rao", email: "anjali.rao@scmatrimony.com", avatar: AV("photo-1531746020798-e6953c6e8e04"), role: "super_admin", department: "Operations", status: "active", lastLogin: "Online now", joinedOn: "Jan 15, 2024", permissions: ["all"], actionsThisMonth: 1842 },
  { id: "MOD002", name: "Vikram Singh", email: "vikram.singh@scmatrimony.com", avatar: AV("photo-1507003211169-0a1dd7228f2d"), role: "admin", department: "Trust & Safety", status: "active", lastLogin: "12 mins ago", joinedOn: "Mar 2, 2024", permissions: ["users", "verification", "reports"], actionsThisMonth: 1204 },
  { id: "MOD003", name: "Riya Kapoor", email: "riya.kapoor@scmatrimony.com", avatar: AV("photo-1517841905240-472988babdf9"), role: "support_agent", department: "Customer Support", status: "active", lastLogin: "1 hour ago", joinedOn: "Jun 10, 2024", permissions: ["support", "users_readonly"], actionsThisMonth: 892 },
  { id: "MOD004", name: "Karthik Iyer", email: "karthik.iyer@scmatrimony.com", avatar: AV("photo-1500648767791-00dcc994a43e"), role: "moderator", department: "Trust & Safety", status: "active", lastLogin: "3 hours ago", joinedOn: "Aug 22, 2024", permissions: ["reports", "verification"], actionsThisMonth: 654 },
  { id: "MOD005", name: "Sneha Patil", email: "sneha.patil@scmatrimony.com", avatar: AV("photo-1488426862026-3ee34a7d66df"), role: "content_editor", department: "Marketing", status: "active", lastLogin: "5 hours ago", joinedOn: "Oct 5, 2024", permissions: ["blog", "content", "success_stories"], actionsThisMonth: 312 },
  { id: "MOD006", name: "Aman Gupta", email: "aman.gupta@scmatrimony.com", avatar: AV("photo-1487412720507-e7ab37603c6f"), role: "support_agent", department: "Customer Support", status: "inactive", lastLogin: "12 days ago", joinedOn: "Nov 18, 2024", permissions: ["support"], actionsThisMonth: 0 },
  { id: "MOD007", name: "Divya Kapoor", email: "divya.kapoor@scmatrimony.com", avatar: AV("photo-1531123897727-8f129e1688ce"), role: "moderator", department: "Trust & Safety", status: "suspended", lastLogin: "28 days ago", joinedOn: "Feb 1, 2024", permissions: ["reports"], actionsThisMonth: 0 },
];

// ============================================================
// AUDIT LOGS
// ============================================================
const auditActions = ["create", "update", "delete", "approve", "reject", "suspend", "ban", "login", "export", "refund"] as const;
const auditModules = ["Users", "Verification", "Reports", "Subscriptions", "Payments", "Content", "Moderators", "Settings"];
export const auditLogs: AuditLogEntry[] = Array.from({ length: 24 }, (_, i) => {
  const action = pick(auditActions, i);
  const moderator = pick(moderators, i);
  return {
    id: `LOG${20001 + i}`,
    actor: { id: moderator.id, name: moderator.name, avatar: moderator.avatar, role: moderator.role.replace("_", " ") },
    action,
    module: pick(auditModules, i),
    targetType: i % 3 === 0 ? "User" : i % 2 === 0 ? "Verification Request" : "Payment",
    targetId: `${["USR", "VRF", "PAY"][i % 3]}${10000 + i}`,
    targetName: pick(names, i),
    description: `${action.charAt(0).toUpperCase() + action.slice(1)} action performed on ${pick(names, i)}'s ${i % 3 === 0 ? "account" : i % 2 === 0 ? "verification request" : "payment record"}`,
    timestamp: `Jun ${14 - (i % 13)}, 2026, ${9 + (i % 10)}:${(i * 11) % 60} ${i % 2 === 0 ? "AM" : "PM"}`,
    ipAddress: `103.${i * 3 % 255}.${i * 7 % 255}.${i * 13 % 255}`,
    severity: action === "ban" || action === "delete" ? "critical" : action === "suspend" || action === "reject" ? "warning" : "info",
  };
});

// ============================================================
// ADMIN PROFILE (current logged-in admin)
// ============================================================
export const currentAdmin: AdminProfile = {
  id: "MOD001",
  name: "Anjali Rao",
  email: "anjali.rao@scmatrimony.com",
  avatar: AV("photo-1531746020798-e6953c6e8e04"),
  role: "super_admin",
  department: "Operations",
  phone: "+91 98765 12340",
  joinedOn: "January 15, 2024",
  twoFactorEnabled: true,
  lastPasswordChange: "45 days ago",
};
