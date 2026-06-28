import type {
  FraudCase, FlaggedMessage, Escalation, WatchlistEntry, SecurityEvent,
  Integration, BackupRecord, SystemIncident, ModeratorPerformance,
} from "@/types/admin-ops";

const AV = (seed: string) => `https://images.unsplash.com/${seed}?w=80&h=80&fit=crop`;
const avatars = [
  "photo-1573496359142-b8d87734a5a2", "photo-1560250097-0b93528c311a", "photo-1494790108377-be9c29b29330",
  "photo-1472099645785-5658abf4ff4e", "photo-1438761681033-6461ffad8d80", "photo-1500648767791-00dcc994a43e",
  "photo-1519085360753-af0119f7cbe7", "photo-1507003211169-0a1dd7228f2d", "photo-1517841905240-472988babdf9",
];
const names = [
  "Priya Mehta", "Arjun Nair", "Ananya Joshi", "Rohit Verma", "Neha Singh", "Karan Malhotra",
  "Meera Iyer", "Saurabh Desai", "Divya Kapoor", "Vikram Rao", "Sneha Patil", "Aditya Khanna",
];
function pick<T>(arr: readonly T[], i: number): T { return arr[i % arr.length]; }

// ============================================================
// FRAUD DETECTION
// ============================================================
const fraudSignalSets: FraudCase["signals"][] = [
  ["duplicate_photos", "bot_behavior"], ["fake_id_pattern"], ["multiple_accounts", "location_mismatch"],
  ["payment_fraud"], ["bot_behavior"], ["duplicate_photos", "multiple_accounts"], ["fake_id_pattern", "payment_fraud"],
];

export const fraudCases: FraudCase[] = Array.from({ length: 13 }, (_, i) => ({
  id: `FRD${6001 + i}`,
  user: { id: `USR${10234 + i}`, name: pick(names, i), avatar: AV(pick(avatars, i)), email: `${pick(names, i).toLowerCase().replace(" ", ".")}@email.com` },
  riskScore: 55 + (i % 9) * 5,
  signals: pick(fraudSignalSets, i),
  detectedOn: `Jun ${14 - (i % 12)}, 2026`,
  status: i % 9 === 0 ? "banned" : i % 7 === 0 ? "escalated" : i % 5 === 0 ? "cleared" : i % 3 === 0 ? "investigating" : "flagged",
  autoDetected: i % 3 !== 0,
  assignedTo: i % 4 === 0 ? "Karthik Iyer" : undefined,
}));

// ============================================================
// MESSAGE MONITORING
// ============================================================
const flagReasons = ["harassment", "explicit_content", "scam_attempt", "contact_info_share", "hate_speech", "spam_link"] as const;
const snippets: Record<string, string> = {
  harassment: "I won't stop messaging you until you respond, you can't ignore me forever...",
  explicit_content: "[Message contained content flagged by automated content filter]",
  scam_attempt: "I urgently need ₹50,000 transferred to my account, I'll pay you back after we meet...",
  contact_info_share: "Let's move this off platform, here's my WhatsApp number 98xxxxxxx21...",
  hate_speech: "[Message contained language flagged by hate speech detection model]",
  spam_link: "Check out this amazing investment opportunity at bit.ly/xxxxx, guaranteed returns!",
};

export const flaggedMessages: FlaggedMessage[] = Array.from({ length: 14 }, (_, i) => {
  const reason = pick(flagReasons, i);
  return {
    id: `MSG${8001 + i}`,
    sender: { id: `USR${10234 + i}`, name: pick(names, i), avatar: AV(pick(avatars, i)) },
    receiver: { id: `USR${10300 + i}`, name: pick(names, i + 4), avatar: AV(pick(avatars, i + 4)) },
    snippet: snippets[reason],
    reason,
    severity: reason === "scam_attempt" || reason === "hate_speech" ? "critical" : reason === "harassment" ? "high" : i % 3 === 0 ? "medium" : "low",
    detectedOn: `Jun ${14 - (i % 12)}, 2026, ${9 + (i % 10)}:${(i * 7) % 60} AM`,
    status: i % 7 === 0 ? "escalated" : i % 5 === 0 ? "action_taken" : i % 4 === 0 ? "reviewed_safe" : "pending",
    autoFlagged: i % 4 !== 0,
    conversationId: `CONV${5000 + i}`,
  };
});

// ============================================================
// ESCALATIONS
// ============================================================
const escalationCategories = ["safety_concern", "fraud", "harassment", "legal", "payment_dispute", "data_request"] as const;
export const escalations: Escalation[] = Array.from({ length: 11 }, (_, i) => {
  const remaining = [4, 12, -2, 22, 1, 8, -5, 36, 6, 18, 2][i];
  return {
    id: `ESC${4501 + i}`,
    ticketRef: `#${45210 + i}`,
    user: { id: `USR${10234 + i}`, name: pick(names, i), avatar: AV(pick(avatars, i)) },
    escalatedBy: { id: "MOD003", name: "Riya Kapoor", avatar: AV("photo-1517841905240-472988babdf9") },
    reason: [
      "User reported receiving threats after rejecting interest",
      "Suspected payment fraud — chargeback initiated by bank",
      "Repeated harassment reports against same profile",
      "Legal request for data deletion under DPDP Act",
      "Customer disputing ₹1,999 charge, claims unauthorized",
      "Minor claiming to be 18+ flagged by age verification model",
    ][i % 6],
    category: pick(escalationCategories, i),
    status: remaining < 0 ? "breached_sla" : i % 5 === 0 ? "resolved" : i % 3 === 0 ? "in_review" : "pending",
    priority: i % 6 === 0 ? "critical" : i % 3 === 0 ? "urgent" : "high",
    escalatedOn: `Jun ${14 - (i % 10)}, 2026`,
    slaDeadline: `Jun ${15 - (i % 10)}, 2026`,
    slaRemainingHours: remaining,
  };
});

// ============================================================
// WATCHLIST
// ============================================================
export const watchlistEntries: WatchlistEntry[] = Array.from({ length: 9 }, (_, i) => ({
  id: `WL${1001 + i}`,
  user: { id: `USR${10400 + i}`, name: pick(names, i + 2), avatar: AV(pick(avatars, i + 2)), email: `${pick(names, i + 2).toLowerCase().replace(" ", ".")}@email.com` },
  reason: [
    "Multiple unresolved harassment reports from different users",
    "Suspicious payment pattern matching known fraud signatures",
    "Repeated attempts to share external contact information",
    "Profile photos flagged as duplicates of public stock images",
    "Age verification documents flagged as potentially altered",
  ][i % 5],
  riskLevel: i % 5 === 0 ? "critical" : i % 3 === 0 ? "high" : "medium",
  addedBy: i % 2 === 0 ? "Vikram Singh" : "Karthik Iyer",
  addedOn: `Jun ${14 - (i % 10)}, 2026`,
  reportsLinked: i % 6,
  status: i % 4 === 0 ? "under_investigation" : i % 3 === 0 ? "restricted" : "monitoring",
  notes: "Account flagged for elevated monitoring. Review before approving new actions.",
}));

export const moderatorPerformance: ModeratorPerformance = {
  reportsHandled: 1204,
  avgResolutionTime: "3.4 hrs",
  accuracyScore: 96.8,
  ticketsClosed: 892,
  slaCompliance: 94.2,
};

// ============================================================
// SECURITY EVENTS (Super Admin)
// ============================================================
const eventTypes = ["login_success", "login_failed", "password_reset", "2fa_enabled", "suspicious_login", "permission_change"] as const;
export const securityEvents: SecurityEvent[] = Array.from({ length: 14 }, (_, i) => ({
  id: `SEC${9001 + i}`,
  actor: { name: pick(["Anjali Rao", "Vikram Singh", "Riya Kapoor", "Karthik Iyer", "Unknown User"], i), avatar: AV(pick(avatars, i)), email: `${pick(names, i).toLowerCase().replace(" ", ".")}@scmatrimony.com` },
  eventType: pick(eventTypes, i),
  ipAddress: `103.${i * 3 % 255}.${i * 7 % 255}.${i * 13 % 255}`,
  location: pick(["Mumbai, IN", "Delhi, IN", "Bangalore, IN", "Unknown — VPN detected", "Singapore"], i),
  device: pick(["Chrome on macOS", "Safari on iOS", "Chrome on Windows", "Firefox on Linux"], i),
  timestamp: `Jun ${14 - (i % 10)}, 2026, ${9 + (i % 10)}:${(i * 11) % 60} ${i % 2 === 0 ? "AM" : "PM"}`,
  status: i % 9 === 0 ? "blocked" : i % 7 === 0 ? "flagged" : "success",
}));

// ============================================================
// INTEGRATIONS (Super Admin)
// ============================================================
export const integrations: Integration[] = [
  { id: "INT01", name: "Razorpay", category: "payments", logo: "💳", status: "connected", lastSync: "2 min ago", description: "Primary payment gateway for subscriptions and one-time payments.", apiCallsThisMonth: 284502 },
  { id: "INT02", name: "Stripe", category: "payments", logo: "💠", status: "connected", lastSync: "5 min ago", description: "International payment processing for overseas members.", apiCallsThisMonth: 18420 },
  { id: "INT03", name: "Twilio SMS", category: "communications", logo: "💬", status: "connected", lastSync: "1 min ago", description: "OTP delivery and SMS notification service.", apiCallsThisMonth: 412800 },
  { id: "INT04", name: "SendGrid Email", category: "communications", logo: "📧", status: "connected", lastSync: "3 min ago", description: "Transactional and marketing email delivery.", apiCallsThisMonth: 892140 },
  { id: "INT05", name: "Google Gemini", category: "ai", logo: "✨", status: "connected", lastSync: "Just now", description: "AI-powered matchmaking, profile assistant, and content moderation.", apiCallsThisMonth: 156820 },
  { id: "INT06", name: "Mixpanel", category: "analytics", logo: "📊", status: "syncing", lastSync: "Syncing...", description: "Product analytics and user behavior tracking.", apiCallsThisMonth: 624500 },
  { id: "INT07", name: "Cloudinary", category: "storage", logo: "🖼️", status: "connected", lastSync: "4 min ago", description: "Image storage, optimization, and CDN delivery.", apiCallsThisMonth: 98240 },
  { id: "INT08", name: "AWS S3", category: "storage", logo: "☁️", status: "connected", lastSync: "1 min ago", description: "Document and backup storage infrastructure.", apiCallsThisMonth: 45200 },
  { id: "INT09", name: "PayU", category: "payments", logo: "💰", status: "error", lastSync: "2 hours ago", description: "Secondary payment gateway — currently experiencing sync issues.", apiCallsThisMonth: 8420 },
  { id: "INT10", name: "Slack Alerts", category: "communications", logo: "🔔", status: "disconnected", lastSync: "Never", description: "Internal team alerts for critical system events.", apiCallsThisMonth: 0 },
];

// ============================================================
// BACKUPS (Super Admin)
// ============================================================
export const backupRecords: BackupRecord[] = Array.from({ length: 10 }, (_, i) => ({
  id: `BKP${3001 + i}`,
  date: `Jun ${14 - i}, 2026, 2:00 AM`,
  type: i % 7 === 0 ? "full" : "incremental",
  size: i % 7 === 0 ? `${(48 + i * 0.4).toFixed(1)} GB` : `${(2.1 + i * 0.3).toFixed(1)} GB`,
  status: i === 0 && false ? "in_progress" : i % 11 === 0 ? "failed" : "completed",
  retentionDays: i % 7 === 0 ? 90 : 30,
  triggeredBy: "scheduled",
}));

// ============================================================
// SYSTEM INCIDENTS (Super Admin Monitoring)
// ============================================================
export const systemIncidents: SystemIncident[] = [
  { id: "INC001", title: "Elevated API latency on profile search endpoint", severity: "minor", status: "resolved", startedOn: "Jun 12, 2026, 3:14 PM", resolvedOn: "Jun 12, 2026, 4:02 PM", affectedServices: ["Search API"] },
  { id: "INC002", title: "Payment gateway timeout — PayU", severity: "major", status: "monitoring", startedOn: "Jun 14, 2026, 11:20 AM", affectedServices: ["Payments", "Subscriptions"] },
  { id: "INC003", title: "Image upload failures on mobile app", severity: "minor", status: "resolved", startedOn: "Jun 8, 2026, 9:45 AM", resolvedOn: "Jun 8, 2026, 10:30 AM", affectedServices: ["Media Upload"] },
  { id: "INC004", title: "Database replication lag in ap-south-1", severity: "major", status: "identified", startedOn: "Jun 14, 2026, 8:02 AM", affectedServices: ["Core Database", "Notifications"] },
];

export const uptimeHistory = Array.from({ length: 30 }, (_, i) => ({
  date: `Jun ${i + 1}`,
  uptime: i === 13 ? 98.2 : i === 3 ? 99.4 : 100,
}));

export const serverMetrics = [
  { label: "API Latency (p95)", value: "142ms", status: "healthy" },
  { label: "Database CPU", value: "32%", status: "healthy" },
  { label: "Database Storage", value: "68%", status: "warning" },
  { label: "Redis Cache Hit Rate", value: "94.2%", status: "healthy" },
  { label: "Queue Backlog", value: "284 jobs", status: "healthy" },
  { label: "Error Rate (24h)", value: "0.04%", status: "healthy" },
];
