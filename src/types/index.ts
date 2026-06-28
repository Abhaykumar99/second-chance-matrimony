// Profile Types
export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female";
  location: string;
  city: string;
  state: string;
  profileImage: string;
  photos: string[];
  religion: string;
  caste: string;
  maritalStatus: "divorced" | "widowed" | "neverMarried" | "separated";
  hasChildren: boolean;
  numberOfChildren?: number;
  childrenDetail?: string;
  height: string;
  education: string;
  college?: string;
  occupation: string;
  company?: string;
  annualIncome: string;
  motherTongue: string;
  about: string;
  hobbies: string[];
  isVerified: boolean;
  isPremium: boolean;
  isOnline: boolean;
  lastActive: string;
  profileCreatedBy: "self" | "parent" | "sibling" | "relative";
  verificationStatus: VerificationStatus;
  // Physical
  bodyType: string;
  complexion: string;
  diet: "vegetarian" | "nonVegetarian" | "eggetarian";
  smoking: "no" | "occasionally" | "yes";
  drinking: "no" | "socially" | "yes";
  manglik: boolean;
  physicalStatus: string;
  // Family
  fatherStatus: string;
  motherStatus: string;
  siblings: string;
  familyType: string;
  familyValues: string;
  familyLocation: string;
  // Partner Preferences
  partnerAgeMin: number;
  partnerAgeMax: number;
  partnerHeight: string;
  partnerMaritalStatus: string[];
  partnerEducation: string;
  partnerProfession: string;
  partnerLocation: string;
  partnerCaste: string;
  partnerDiet: string;
  partnerChildren: string;
  // Scores
  compatibilityScore?: number;
  profileCompleteness: number;
  matchId?: string;
  dateOfBirth: string;
  workLocation: string;
}

export interface VerificationStatus {
  mobile: boolean;
  email: boolean;
  governmentId: boolean;
  selfie: boolean;
  address: boolean;
  background: boolean;
  percentage: number;
}

// Message Types
export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  type: "text" | "photo" | "interest";
}

export interface Conversation {
  id: string;
  profile: Profile;
  lastMessage: Message;
  unreadCount: number;
  isFavorite: boolean;
  isArchived: boolean;
  interestAcceptedOn?: string;
  matchedOn?: string;
}

// Notification Types
export interface Notification {
  id: string;
  type: "interest" | "message" | "match" | "profile_view" | "system" | "promotion" | "verification";
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  actionLabel?: string;
  actionUrl?: string;
  profileId?: string;
}

// Interest Types
export interface Interest {
  id: string;
  profile: Profile;
  status: "pending" | "accepted" | "rejected";
  sentOn: string;
  direction: "sent" | "received";
}

// Plan Types
export interface Plan {
  id: string;
  name: string;
  price: number;
  duration: string;
  durationMonths: number;
  pricePerMonth: number;
  isPopular: boolean;
  features: PlanFeature[];
  buttonLabel: string;
  buttonVariant: "primary" | "outline" | "secondary";
  savings?: number;
  savingsPercent?: number;
}

export interface PlanFeature {
  label: string;
  included: boolean;
}

// Blog Types
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  authorImage: string;
  category: string;
  tags: string[];
  readTime: number;
  publishedAt: string;
  image: string;
  isPopular: boolean;
}

// Success Story Types
export interface SuccessStory {
  id: string;
  coupleNames: string;
  location: string;
  marriedDate: string;
  category: string;
  image: string;
  quote: string;
  story: string;
}

// Filter Types
export interface SearchFilters {
  lookingFor: "male" | "female" | "";
  ageMin: number;
  ageMax: number;
  religion: string;
  caste: string;
  maritalStatus: string;
  hasChildren: string;
  education: string;
  occupation: string;
  location: string;
  heightMin: string;
  heightMax: string;
  diet: string;
  withPhoto: boolean;
  verifiedOnly: boolean;
}

// User / Auth Types
export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  profileId: string;
  plan: "basic" | "premium" | "elite";
  planExpiresOn?: string;
  avatar?: string;
  isLoggedIn: boolean;
}

// Dashboard Stats
export interface DashboardStats {
  profileViews: number;
  profileViewsThisWeek: number;
  interestsReceived: number;
  interestsReceivedThisWeek: number;
  interestsSent: number;
  interestsSentThisWeek: number;
  shortlisted: number;
  shortlistedThisWeek: number;
}
