// ============================================================
// EXTENDED TYPES — Trust & Safety (Moderator) + System (Super Admin)
// ============================================================

export type FraudSignalType = "duplicate_photos" | "fake_id_pattern" | "bot_behavior" | "payment_fraud" | "multiple_accounts" | "location_mismatch";
export type FraudStatus = "flagged" | "investigating" | "cleared" | "escalated" | "banned";

export interface FraudCase {
  id: string;
  user: { id: string; name: string; avatar: string; email: string };
  riskScore: number;
  signals: FraudSignalType[];
  detectedOn: string;
  status: FraudStatus;
  autoDetected: boolean;
  assignedTo?: string;
  notes?: string;
}

export type MessageFlagReason = "harassment" | "explicit_content" | "scam_attempt" | "contact_info_share" | "hate_speech" | "spam_link";
export type MessageFlagStatus = "pending" | "reviewed_safe" | "action_taken" | "escalated";

export interface FlaggedMessage {
  id: string;
  sender: { id: string; name: string; avatar: string };
  receiver: { id: string; name: string; avatar: string };
  snippet: string;
  reason: MessageFlagReason;
  severity: "low" | "medium" | "high" | "critical";
  detectedOn: string;
  status: MessageFlagStatus;
  autoFlagged: boolean;
  conversationId: string;
}

export type EscalationStatus = "pending" | "in_review" | "resolved" | "breached_sla";

export interface Escalation {
  id: string;
  ticketRef: string;
  user: { id: string; name: string; avatar: string };
  escalatedBy: { id: string; name: string; avatar: string };
  reason: string;
  category: "safety_concern" | "fraud" | "harassment" | "legal" | "payment_dispute" | "data_request";
  status: EscalationStatus;
  priority: "high" | "urgent" | "critical";
  escalatedOn: string;
  slaDeadline: string;
  slaRemainingHours: number;
}

export interface WatchlistEntry {
  id: string;
  user: { id: string; name: string; avatar: string; email: string };
  reason: string;
  riskLevel: "medium" | "high" | "critical";
  addedBy: string;
  addedOn: string;
  reportsLinked: number;
  status: "monitoring" | "restricted" | "under_investigation";
  notes: string;
}

export interface SecurityEvent {
  id: string;
  actor: { name: string; avatar: string; email: string };
  eventType: "login_success" | "login_failed" | "password_reset" | "2fa_enabled" | "suspicious_login" | "permission_change";
  ipAddress: string;
  location: string;
  device: string;
  timestamp: string;
  status: "success" | "blocked" | "flagged";
}

export interface Integration {
  id: string;
  name: string;
  category: "payments" | "communications" | "ai" | "analytics" | "storage";
  logo: string;
  status: "connected" | "disconnected" | "error" | "syncing";
  lastSync: string;
  description: string;
  apiCallsThisMonth: number;
}

export interface BackupRecord {
  id: string;
  date: string;
  type: "full" | "incremental";
  size: string;
  status: "completed" | "in_progress" | "failed";
  retentionDays: number;
  triggeredBy: "scheduled" | "manual";
}

export interface SystemIncident {
  id: string;
  title: string;
  severity: "minor" | "major" | "critical";
  status: "investigating" | "identified" | "monitoring" | "resolved";
  startedOn: string;
  resolvedOn?: string;
  affectedServices: string[];
}

export interface ModeratorPerformance {
  reportsHandled: number;
  avgResolutionTime: string;
  accuracyScore: number;
  ticketsClosed: number;
  slaCompliance: number;
}
