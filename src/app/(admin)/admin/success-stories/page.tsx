"use client";
import { useState, useMemo } from "react";
import { BookHeart, Star, CheckCircle2, XCircle, Plus, Eye, Edit2, Trash2 } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import { RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { ConfirmDialog } from "@/components/admin/Overlays";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { adminSuccessStories } from "@/data/admin";

export default function SuccessStoriesPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [rejectTarget, setRejectTarget] = useState<string | null>(null);

  if (!hasAccess) return <RestrictedAccess module="Success Stories" />;

  const filtered = useMemo(() => adminSuccessStories.filter((s) => {
    if (statusFilter !== "all" && s.status !== statusFilter) return false;
    if (search && !s.coupleNames.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [statusFilter, search]);

  const stats = {
    published: adminSuccessStories.filter((s) => s.status === "published").length,
    pending: adminSuccessStories.filter((s) => s.status === "pending_review").length,
    featured: adminSuccessStories.filter((s) => s.featured).length,
  };

  return (
    <div>
      <PageHeader
        title="Success Stories"
        subtitle="Review, publish, and curate member success stories for the public site."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Success Stories" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Add Story
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Published Stories" value={stats.published} icon={<BookHeart className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Pending Review" value={stats.pending} icon={<CheckCircle2 className="w-[18px] h-[18px]" />} accent="amber" />
        <StatCard label="Featured" value={stats.featured} icon={<Star className="w-[18px] h-[18px]" />} accent="pink" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={setSearch} placeholder="Search by couple names..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["all", "published", "pending_review", "draft", "rejected"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => setStatusFilter(s)}>{s.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}</FilterButton>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((s) => (
          <div key={s.id} className="card overflow-hidden">
            <div className="relative h-40">
              <img src={s.image} alt={s.coupleNames} className="w-full h-full object-cover" />
              {s.featured && <span className="absolute top-2 left-2 bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><Star className="w-2.5 h-2.5 fill-white" /> Featured</span>}
              <div className="absolute top-2 right-2"><StatusBadge status={s.status} /></div>
            </div>
            <div className="p-4">
              <h3 className="font-display font-bold text-gray-900">{s.coupleNames}</h3>
              <p className="text-xs text-gray-500 mb-2">{s.location} • Married {s.marriedDate}</p>
              <p className="text-sm text-gray-600 italic line-clamp-2 mb-3">"{s.quote}"</p>
              <div className="flex items-center justify-between">
                <Badge tone="gray">{s.category}</Badge>
                <RowActionsMenu>
                  <MenuItem icon={<Eye className="w-4 h-4 text-gray-400" />}>Preview</MenuItem>
                  <MenuItem icon={<Edit2 className="w-4 h-4 text-gray-400" />}>Edit Story</MenuItem>
                  {s.status === "pending_review" && (
                    <>
                      <MenuItem icon={<CheckCircle2 className="w-4 h-4 text-green-500" />}>Approve & Publish</MenuItem>
                      <MenuItem danger icon={<XCircle className="w-4 h-4" />} onClick={() => setRejectTarget(s.id)}>Reject</MenuItem>
                    </>
                  )}
                  <MenuItem danger icon={<Trash2 className="w-4 h-4" />}>Delete</MenuItem>
                </RowActionsMenu>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={!!rejectTarget}
        onClose={() => setRejectTarget(null)}
        onConfirm={() => setRejectTarget(null)}
        tone="danger"
        title="Reject this story?"
        description="The submitter will be notified that their success story submission was not approved."
        confirmLabel="Reject Story"
      />
    </div>
  );
}
