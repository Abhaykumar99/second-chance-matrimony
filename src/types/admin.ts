// ============================================================
// ADMIN PANEL TYPES — Second Chance Matrimony Control Center
// ============================================================

export type AccountStatus = "active" | "suspended" | "banned" | "pending" | "deactivated";
export type KycStatus = "verified" | "pending" | "rejected" | "not_submitted";
export type RiskLevel = "low" | "medium" | "high" | "critical";

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  mobile: string;
  avatar: string;
  age: number;
  gender: "male" | "female";
  city: string;
  state: string;
  plan: "basic" | "premium" | "elite";
  status: AccountStatus;
  kycStatus: KycStatus;
  riskLevel: RiskLevel;
  joinedOn: string;
  lastActive: string;
  profileCompleteness: number;
  reportsCount: number;
  isVerified: boolean;
  totalSpend: number;
  matchesCount: number;
  interestsSent: number;
  interestsReceived: number;
  loginCount: number;
  source: "organic" | "referral" | "ad_campaign" | "partner";
}

export interface VerificationRequest {
  id: string;
  user: { id: string; name: string; avatar: string; email: string };
  type: "government_id" | "selfie" | "address" | "background";
  documentUrl: string;
  submittedOn: string;
  status: "pending" | "approved" | "rejected" | "needs_info";
  reviewedBy?: string;
  reviewedOn?: string;
  notes?: string;
  priority: "low" | "normal" | "high";
}

export type ReportCategory = "fake_profile" | "harassment" | "inappropriate_content" | "spam" | "scam" | "offensive_language" | "other";
export type ReportStatus = "open" | "investigating" | "resolved" | "dismissed";

export interface UserReport {
  id: string;
  reportedUser: { id: string; name: string; avatar: string };
  reportedBy: { id: string; name: string; avatar: string };
  category: ReportCategory;
  description: string;
  status: ReportStatus;
  priority: "low" | "medium" | "high" | "urgent";
  createdOn: string;
  resolvedOn?: string;
  assignedTo?: string;
  evidence?: string[];
}

export interface AdminMatchRecord {
  id: string;
  userA: { id: string; name: string; avatar: string };
  userB: { id: string; name: string; avatar: string };
  matchedOn: string;
  compatibilityScore: number;
  status: "active" | "messaging" | "stalled" | "unmatched" | "married";
  messagesExchanged: number;
  lastActivity: string;
  flagged: boolean;
}

export type SubscriptionStatus = "active" | "expired" | "cancelled" | "refunded" | "trial";

export interface AdminSubscription {
  id: string;
  user: { id: string; name: string; avatar: string; email: string };
  plan: "basic" | "premium" | "elite";
  amount: number;
  startDate: string;
  endDate: string;
  status: SubscriptionStatus;
  autoRenew: boolean;
  paymentMethod: string;
  invoiceId: string;
}

export type PaymentStatus = "success" | "pending" | "failed" | "refunded" | "disputed";

export interface AdminPayment {
  id: string;
  transactionId: string;
  user: { id: string; name: string; avatar: string };
  amount: number;
  plan: string;
  method: "card" | "upi" | "netbanking" | "wallet";
  status: PaymentStatus;
  date: string;
  gateway: "razorpay" | "stripe" | "payu";
  gatewayFee: number;
  refundReason?: string;
}

export interface ContentPage {
  id: string;
  title: string;
  slug: string;
  type: "page" | "banner" | "faq_item" | "legal";
  status: "published" | "draft" | "archived";
  lastEditedBy: string;
  lastEditedOn: string;
  views: number;
}

export interface AdminSuccessStory {
  id: string;
  coupleNames: string;
  location: string;
  marriedDate: string;
  image: string;
  quote: string;
  status: "published" | "pending_review" | "rejected" | "draft";
  submittedOn: string;
  featured: boolean;
  category: string;
}

export interface AdminBlogPost {
  id: string;
  title: string;
  slug: string;
  author: string;
  authorAvatar: string;
  category: string;
  status: "published" | "draft" | "scheduled" | "archived";
  publishedOn: string;
  views: number;
  comments: number;
  featuredImage: string;
}

export type TicketStatus = "open" | "in_progress" | "waiting_on_user" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  user: { id: string; name: string; avatar: string; email: string; plan: string };
  subject: string;
  category: "account" | "billing" | "technical" | "safety" | "verification" | "other";
  status: TicketStatus;
  priority: TicketPriority;
  assignedTo?: { id: string; name: string; avatar: string };
  createdOn: string;
  lastUpdated: string;
  messageCount: number;
  satisfactionRating?: number;
}

export interface TicketMessage {
  id: string;
  sender: "user" | "agent";
  senderName: string;
  senderAvatar: string;
  message: string;
  timestamp: string;
}

export interface AdminNotificationCampaign {
  id: string;
  title: string;
  message: string;
  type: "push" | "email" | "sms" | "in_app";
  audience: "all" | "premium" | "basic" | "inactive" | "new_users" | "custom";
  status: "sent" | "scheduled" | "draft" | "sending";
  scheduledFor?: string;
  sentOn?: string;
  recipientCount: number;
  openRate?: number;
  clickRate?: number;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: "percentage" | "flat";
  discountValue: number;
  applicablePlans: string[];
  usageLimit: number;
  usedCount: number;
  validFrom: string;
  validTo: string;
  status: "active" | "expired" | "scheduled" | "disabled";
  minOrderValue?: number;
}

export interface AnalyticsSnapshot {
  date: string;
  newSignups: number;
  activeUsers: number;
  matchesCreated: number;
  revenue: number;
  subscriptions: number;
  messagesExchanged: number;
}

export type ModeratorRole = "super_admin" | "admin" | "moderator" | "support_agent" | "content_editor";

export interface Moderator {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: ModeratorRole;
  department: string;
  status: "active" | "inactive" | "suspended";
  lastLogin: string;
  joinedOn: string;
  permissions: string[];
  actionsThisMonth: number;
}

export type AuditAction = "create" | "update" | "delete" | "approve" | "reject" | "suspend" | "ban" | "login" | "export" | "refund";

export interface AuditLogEntry {
  id: string;
  actor: { id: string; name: string; avatar: string; role: string };
  action: AuditAction;
  module: string;
  targetType: string;
  targetId: string;
  targetName: string;
  description: string;
  timestamp: string;
  ipAddress: string;
  severity: "info" | "warning" | "critical";
}

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: ModeratorRole;
  department: string;
  phone: string;
  joinedOn: string;
  twoFactorEnabled: boolean;
  lastPasswordChange: string;
}

export interface DashboardKpi {
  label: string;
  value: string | number;
  change: number;
  changeLabel: string;
  trend: "up" | "down" | "neutral";
}

export interface FilterOption {
  label: string;
  value: string;
  count?: number;
}

export interface TableColumn<T> {
  key: string;
  header: string;
  width?: string;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
}
