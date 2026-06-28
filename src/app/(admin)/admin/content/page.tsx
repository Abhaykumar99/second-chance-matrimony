"use client";
import { useState, useMemo } from "react";
import { FileText, Eye, Edit2, Archive, Plus, Globe } from "lucide-react";
import { PageHeader, StatCard, SearchInput, FilterButton, StatusBadge, Badge } from "@/components/admin/ui";
import DataTable, { Column, RowActionsMenu, MenuItem } from "@/components/admin/DataTable";
import { useRoleAccess, RestrictedAccess } from "@/components/admin/RoleGate";
import { contentPages } from "@/data/admin";
import type { ContentPage } from "@/types/admin";

const typeLabels: Record<string, string> = { page: "Page", banner: "Banner", faq_item: "FAQ Item", legal: "Legal" };
const typeColors: Record<string, "gray" | "blue" | "purple" | "amber"> = { page: "blue", banner: "purple", faq_item: "amber", legal: "gray" };

export default function ContentPage_() {
  const hasAccess = useRoleAccess(["super_admin"]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  if (!hasAccess) return <RestrictedAccess module="Content Management" />;

  const filtered = useMemo(() => contentPages.filter((c) => {
    if (typeFilter !== "all" && c.type !== typeFilter) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }), [search, typeFilter]);

  const stats = {
    published: contentPages.filter((c) => c.status === "published").length,
    draft: contentPages.filter((c) => c.status === "draft").length,
    totalViews: contentPages.reduce((s, c) => s + c.views, 0),
  };

  const columns: Column<ContentPage>[] = [
    { key: "title", header: "Title", render: (c) => <div><p className="font-semibold text-gray-900 text-sm">{c.title}</p><p className="text-xs text-gray-400">/{c.slug}</p></div> },
    { key: "type", header: "Type", render: (c) => <Badge tone={typeColors[c.type]}>{typeLabels[c.type]}</Badge> },
    { key: "status", header: "Status", render: (c) => <StatusBadge status={c.status} /> },
    { key: "views", header: "Views", render: (c) => <span className="text-sm font-medium text-gray-700">{c.views.toLocaleString()}</span> },
    { key: "editedBy", header: "Last Edited By", render: (c) => <span className="text-sm text-gray-500">{c.lastEditedBy}</span> },
    { key: "editedOn", header: "Last Edited", render: (c) => <span className="text-sm text-gray-500">{c.lastEditedOn}</span> },
  ];

  return (
    <div>
      <PageHeader
        title="Content Management"
        subtitle="Manage static pages, banners, legal documents, and FAQ content."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Content" }]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-primary text-white text-sm font-bold rounded-xl shadow-pink hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> New Page
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard label="Published Pages" value={stats.published} icon={<Globe className="w-[18px] h-[18px]" />} accent="green" />
        <StatCard label="Drafts" value={stats.draft} icon={<FileText className="w-[18px] h-[18px]" />} accent="gray" />
        <StatCard label="Total Page Views" value={`${(stats.totalViews / 1000).toFixed(0)}K`} icon={<Eye className="w-[18px] h-[18px]" />} accent="blue" />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex-1 min-w-[240px]"><SearchInput value={search} onChange={setSearch} placeholder="Search content by title..." /></div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {["all", "page", "banner", "faq_item", "legal"].map((t) => (
            <FilterButton key={t} active={typeFilter === t} onClick={() => setTypeFilter(t)}>{t === "all" ? "All" : typeLabels[t]}</FilterButton>
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        getRowId={(c) => c.id}
        rowActions={() => (
          <RowActionsMenu>
            <MenuItem icon={<Eye className="w-4 h-4 text-gray-400" />}>Preview</MenuItem>
            <MenuItem icon={<Edit2 className="w-4 h-4 text-gray-400" />}>Edit Content</MenuItem>
            <MenuItem danger icon={<Archive className="w-4 h-4" />}>Archive</MenuItem>
          </RowActionsMenu>
        )}
        emptyTitle="No content found"
      />
    </div>
  );
}
