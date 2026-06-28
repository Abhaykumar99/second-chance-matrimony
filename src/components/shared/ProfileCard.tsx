"use client";
import Link from "next/link";
import { Heart, Eye, CheckCircle, Crown } from "lucide-react";
import { Profile } from "@/types";
import { cn, getMaritalStatusLabel } from "@/lib/utils";

interface ProfileCardProps {
  profile: Profile;
  variant?: "grid" | "list" | "compact";
  onSendInterest?: (id: string) => void;
  onShortlist?: (id: string) => void;
  isShortlisted?: boolean;
  showCompatibility?: boolean;
  badge?: string;
}

export default function ProfileCard({
  profile,
  variant = "grid",
  onSendInterest,
  onShortlist,
  isShortlisted,
  showCompatibility,
  badge,
}: ProfileCardProps) {
  if (variant === "list") {
    return (
      <div className="card p-4 flex items-center gap-4 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200">
        {/* Photo */}
        <div className="relative flex-shrink-0">
          <img
            src={profile.profileImage}
            alt={profile.name}
            className="w-20 h-20 rounded-xl object-cover"
          />
          {profile.isOnline && (
            <div className="absolute top-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
          )}
          {profile.isVerified && (
            <div className="absolute bottom-1 left-1 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
              <CheckCircle className="w-2.5 h-2.5" />
              <span>Verified</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display font-bold text-gray-900">
              {profile.name}, {profile.age}
            </h3>
            {profile.isOnline && <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />}
            {profile.isPremium && (
              <span className="badge-premium">
                <Crown className="w-3 h-3" />
                Premium
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-0.5">
            {profile.location} • {profile.religion} • {profile.caste}
          </p>
          <p className="text-sm text-gray-600 mt-0.5">
            {getMaritalStatusLabel(profile.maritalStatus)} •{" "}
            {profile.hasChildren ? profile.childrenDetail || "Has Children" : "No Children"} •{" "}
            {profile.height}
          </p>
          <p className="text-sm text-gray-500 mt-0.5">
            {profile.occupation} • {profile.education}
          </p>
          <p className="text-sm text-primary-DEFAULT mt-0.5">
            {profile.annualIncome} • {profile.city}, India
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 flex-shrink-0">
          <button
            onClick={() => onShortlist?.(profile.id)}
            className={cn(
              "p-2 rounded-lg border transition-colors",
              isShortlisted
                ? "border-primary-DEFAULT bg-rose-pale text-primary-DEFAULT"
                : "border-gray-200 text-gray-400 hover:border-primary-DEFAULT hover:text-primary-DEFAULT"
            )}
          >
            <Heart className={cn("w-4 h-4", isShortlisted && "fill-primary-DEFAULT")} />
          </button>
          <Link
            href={`/profile/${profile.id}`}
            className="px-4 py-2 bg-gradient-primary text-white text-sm font-semibold rounded-xl shadow-pink hover:opacity-90 transition-opacity text-center"
          >
            View Profile
          </Link>
          <button
            onClick={() => onSendInterest?.(profile.id)}
            className="px-4 py-2 border-2 border-primary-DEFAULT text-primary-DEFAULT text-sm font-semibold rounded-xl hover:bg-rose-pale transition-colors"
          >
            Send Interest
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card-hover group">
      {/* Photo */}
      <div className="relative overflow-hidden">
        <img
          src={profile.profileImage}
          alt={profile.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {badge && (
            <span className="px-2 py-0.5 bg-primary-DEFAULT text-white text-xs font-bold rounded-full">{badge}</span>
          )}
          {profile.isPremium && (
            <span className="px-2 py-0.5 bg-amber-400 text-white text-xs font-bold rounded-full flex items-center gap-1">
              <Crown className="w-3 h-3" />
              Premium
            </span>
          )}
        </div>

        {/* Verified */}
        {profile.isVerified && (
          <div className="absolute top-2 right-2">
            <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md">
              <CheckCircle className="w-4 h-4 text-green-500 fill-green-500" />
            </div>
          </div>
        )}

        {/* Online */}
        {profile.isOnline && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-green-500 text-white text-xs font-medium px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Online
          </div>
        )}

        {/* Shortlist Heart */}
        <button
          onClick={() => onShortlist?.(profile.id)}
          className="absolute bottom-2 right-2 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
        >
          <Heart className={cn("w-4 h-4", isShortlisted ? "fill-primary-DEFAULT text-primary-DEFAULT" : "text-gray-400")} />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-display font-bold text-gray-900 text-sm">
            {profile.name}
          </h3>
          <span className="text-sm text-gray-500">{profile.age}</span>
        </div>
        <p className="text-xs text-gray-500">{profile.city}</p>
        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500 flex-wrap">
          <span>{profile.height}</span>
          <span>•</span>
          <span>{profile.religion}</span>
          <span>•</span>
          <span>{profile.caste}</span>
        </div>
        <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-500">
          <span>{getMaritalStatusLabel(profile.maritalStatus)}</span>
          <span>•</span>
          <span>{profile.hasChildren ? "Has Children" : "No Children"}</span>
        </div>
        <div className="text-xs text-gray-500 mt-0.5">{profile.occupation}</div>

        {showCompatibility && profile.compatibilityScore && (
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-primary rounded-full"
                style={{ width: `${profile.compatibilityScore}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-green-600">{profile.compatibilityScore}% Match</span>
          </div>
        )}

        {/* Last Active */}
        <div className="flex items-center gap-1 mt-2 mb-3">
          {profile.isOnline ? (
            <span className="text-xs text-green-600 font-medium">● Online now</span>
          ) : (
            <span className="text-xs text-gray-400">Last active {profile.lastActive}</span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onShortlist?.(profile.id)}
            className={cn(
              "p-2 rounded-lg border transition-colors",
              isShortlisted
                ? "border-primary-DEFAULT bg-rose-pale text-primary-DEFAULT"
                : "border-gray-200 text-gray-400 hover:border-primary-DEFAULT hover:text-primary-DEFAULT"
            )}
          >
            <Heart className={cn("w-4 h-4", isShortlisted && "fill-primary-DEFAULT")} />
          </button>
          <Link
            href={`/profile/${profile.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-gradient-primary text-white text-xs font-semibold rounded-xl shadow-pink hover:opacity-90 transition-opacity"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
