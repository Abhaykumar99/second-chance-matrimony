"use client";
import { useState, useMemo } from "react";
import { Newspaper, Eye, MessageSquare, Plus, Edit2, Archive, Trash2 } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column, RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { adminBlogPosts } from "@/data/admin";
import type { AdminBlogPost } from "@/types/admin";

export default function BlogManagementPage() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  if (!hasAccess) return <RestrictedAccess module="Blog Management" />;

  const filtered = useMemo(() => adminBlogPosts.filter((b) => {
    if (statusFilter !== "all" && b.status !== statusFilter) return false;
    if (search && !b.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, statusFilter]);

  const stats = {
    published: adminBlogPosts.filter((b) => b.status === "published").length,
    totalViews: adminBlogPosts.reduce((s, b) => s + b.views, 0),
    totalComments: adminBlogPosts.reduce((s, b) => s + b.comments, 0),
  };

  const columns: Column<AdminBlogPost>[] = [
    {
      key: "title", header: "Article", render: (b) => (
        <div className="flex items-center gap-3 max-w-md">
          <img src={b.featuredImage} alt="" className="w-12 h-9 rounded-lg object-cover flex-shrink-0" />
          <div className="min-w-0">
            <p className="font-semibold text-gray-900 text-sm truncate">{b.title}</p>
            <p className="text-xs text-gray-400">/{b.slug}</p>
          </div>
        </div>
      )
    },
    { key: "author", header: "Author", render: (b) => <div className="flex items-center gap-2"><img src={b.authorAvatar} alt="" className="w-7 h-7 rounded-full object-cover" /><span className="text-sm text-gray-700">{b.author}</span></div> },
    { key: "category", header: "Category", render: (b) => <Badge tone="gray">{b.category}</Badge> },
    { key: "status", header: "Status", render: (b) => <StatusBadge status={b.status} /> },
    { key: "views", header: "Views", render: (b) => <span className="flex items-center gap-1 text-sm text-gray-600"><Eye className="w-3.5 h-3.5 text-gray-400" />{b.views.toLocaleString()}</span> },
    { key: "comments", header: "Comments", render: (b) => <span className="flex items-center gap-1 text-sm text-gray-600"><MessageSquare className="w-3.5 h-3.5 text-gray-400" />{b.comments}</span> },
    { key: "published", header: "Published", render: (b) => <span className="text-sm text-gray-500">{b.publishedOn}</span> },
  ];

  return (
    <div>
      <PageHeader
        title="Blog Management"
        subtitle="Create, edit, and publish articles for the platform's blog."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Blog" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> New Article
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Published Articles" value={stats.published} icon={<Newspaper className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Total Views" value={`${(stats.totalViews / 1000).toFixed(0)}K`} icon={<Eye className="w-[18px] h-[18px]" />} accent="blue" />
        <StatCard label="Total Comments" value={stats.totalComments} icon={<MessageSquare className="w-[18px] h-[18px]" />} accent="pink" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={setSearch} placeholder="Search articles by title..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["all", "published", "draft", "scheduled", "archived"].map((s) => (
            <FilterButton key={s} active={statusFilter === s} onClick={() => setStatusFilter(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        getRowId={(b) => b.id}
        rowActions={() => (
          <RowActionsMenu>
            <MenuItem icon={<Eye className="w-4 h-4 text-gray-400" />}>Preview</MenuItem>
            <MenuItem icon={<Edit2 className="w-4 h-4 text-gray-400" />}>Edit Article</MenuItem>
            <MenuItem danger icon={<Archive className="w-4 h-4" />}>Archive</MenuItem>
            <MenuItem danger icon={<Trash2 className="w-4 h-4" />}>Delete</MenuItem>
          </RowActionsMenu>
        )}
        emptyTitle="No articles found"
      />
    </div>
  );
}
