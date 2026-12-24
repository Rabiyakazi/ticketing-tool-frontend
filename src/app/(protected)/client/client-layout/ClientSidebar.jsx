
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  Ticket,
  Tags,
  CheckCircle,
  BarChart3,
  Settings,
  LogOut,
  Building2,
  GitBranch,
  BriefcaseBusiness,
  ShieldCheck,
  Folder,
  Flag,
  CircleDot,
  Boxes,
  Layers,
  UsersRound,
  Activity,
  ChevronDown,
  ChevronRight,
  LockKeyhole,
  X,
  UserPlus,
  Search,
} from "lucide-react";

import styles from "./ClientSidebar.module.css";

const navigation = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/client/dashboard",
  },
  {
    title: "User Management",
    icon: Users,
    children: [
      {
        title: "Create User",
        icon: UserPlus,
        href: "/client/user-management/create-user",
      },
      {
        title: "View User",
        icon: Users,
        href: "/client/user-management/view-user",
      },
    ],
  },
  {
    title: "Ticket Category",
    icon: Tags,
    children: [
      {
        title: "Add Department",
        icon: Building2,
        href: "/client/ticketing-category/department/add-department",
      },
      {
        title: "Add Branch",
        icon: GitBranch,
        href: "/client/ticketing-category/branch/add-branch",
      },
      {
        title: "Add Designation",
        icon: BriefcaseBusiness,
        href: "/client/ticketing-category/designation/add-designation",
      },
      {
        title: "Add Role",
        icon: ShieldCheck,
        href: "/client/ticketing-category/role/add-role",
      },
      {
        title: "Add Category",
        icon: Folder,
        href: "/client/ticketing-category/category/add-category",
      },
      {
        title: "Add Priority",
        icon: Flag,
        href: "/client/ticketing-category/priority/add-priority",
      },
      {
        title: "Add Status",
        icon: CircleDot,
        href: "/client/ticketing-category/status/add-status",
      },
      {
        title: "Add Module",
        icon: Boxes,
        href: "/client/ticketing-category/module/add-module",
      },
      {
        title: "Add Type",
        icon: Layers,
        href: "/client/ticketing-category/type/add-type",
      },
      {
        title: "Add Group",
        icon: UsersRound,
        href: "/client/ticketing-category/group/add-group",
      },
      {
        title: "Add Impact",
        icon: Activity,
        href: "/client/ticketing-category/impact/add-impact",
      },
    ],
  },
  {
    title: "Ticket Management",
    icon: Ticket,
    children: [
      {
        title: "Create Ticket",
        href: "/client/ticket-management/create-ticket",
      },
    ],
  },
  {
    title: "Approvals",
    icon: CheckCircle,
    children: [
      {
        title: "Pending / Approval List",
        icon: CheckCircle,
        href: "/client/approvals/pending-approval-list",
      },
    ],
  },
  {
    title: "Reports and Analysis",
    icon: BarChart3,
    children: [
      {
        title: "List of Tickets",
        href: "/client/reports-and-analysis/list-of-tickets",
      },
      {
        title: "List of Department",
        href: "/client/reports-and-analysis/list-of-department",
      },
      {
        title: "List of Branch",
        href: "/client/reports-and-analysis/list-of-branch",
      },
      {
        title: "List of Designation",
        href: "/client/reports-and-analysis/list-of-designation",
      },
      {
        title: "List of Role",
        href: "/client/reports-and-analysis/list-of-role",
      },
      {
        title: "List of Category",
        href: "/client/reports-and-analysis/list-of-category",
      },
      {
        title: "List of Priority",
        href: "/client/reports-and-analysis/list-of-priority",
      },
      {
        title: "List of Status",
        href: "/client/reports-and-analysis/list-of-status",
      },
      {
        title: "List of Module",
        href: "/client/reports-and-analysis/list-of-module",
      },
      {
        title: "List of Type",
        href: "/client/reports-and-analysis/list-of-type",
      },
      {
        title: "List of Group",
        href: "/client/reports-and-analysis/list-of-group",
      },
      {
        title: "List of Impact",
        href: "/client/reports-and-analysis/list-of-impact",
      },
    ],
  },
  {
    title: "Settings",
    icon: Settings,
    restricted: true,
    children: [
      {
        title: "Global Settings",
        href: "/client/settings/global-settings",
      },
      {
        title: "Theme Customization",
        href: "/client/settings/theme-customization",
      },
      {
        title: "Backup & Restore",
        href: "/client/settings/backup-restore",
        children: [
          {
            title: "Manual Backup",
            href: "/client/settings/backup-restore/manual-backup",
          },
          {
            title: "Scheduled Backup",
            href: "/client/settings/backup-restore/scheduled-backup",
          },
          {
            title: "Restore Backup",
            href: "/client/settings/backup-restore/restore-backup",
          },
          {
            title: "Storage Settings",
            href: "/client/settings/backup-restore/storage-settings",
          },
          {
            title: "Retention Policy",
            href: "/client/settings/backup-restore/retention-policy",
          },
          {
            title: "Backup Logs",
            href: "/client/settings/backup-restore/backup-logs",
          },
        ],
      },
      {
        title: "Language & Localization",
        href: "/client/settings/language-localization",
      },
      {
        title: "Maintenance Mode",
        href: "/client/settings/maintenance-mode",
      },
      {
        title: "Holiday Calendar",
        href: "/client/settings/holiday-calendar",
      },
    ],
  },
];

// Get all directly accessible pages for sidebar search.
const getSearchableItems = (items, parents = []) =>
  items.flatMap((item) => {
    const currentParents = [...parents, item.title];

    if (item.children?.length) {
      return getSearchableItems(item.children, currentParents);
    }

    return item.href
      ? [{
          title: item.title,
          href: item.href,
          section: parents.join(" / "),
        }]
      : [];
  });

// Find parent menus of the currently active page.
const getActiveParents = (items, pathname, parents = []) => {
  for (const item of items) {
    const currentParents = [...parents, item.title];

    if (item.href === pathname) {
      return parents;
    }

    if (item.children?.length) {
      const result = getActiveParents(
        item.children,
        pathname,
        currentParents
      );

      if (result) return result;
    }
  }

  return null;
};

export default function ClientSidebar({
  onLogout,
  mobileMenuOpen,
  onClose,
}) {
  const pathname = usePathname();

  const [expanded, setExpanded] = useState({});
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchableItems = useMemo(
    () => getSearchableItems(navigation),
    []
  );

  // Automatically expand the parent menu of the active page.
  useEffect(() => {
    const activeParents = getActiveParents(navigation, pathname);

    if (activeParents?.length) {
      setExpanded((previous) => ({
        ...previous,
        ...Object.fromEntries(
          activeParents.map((title) => [title, true])
        ),
      }));
    }
  }, [pathname]);

  const toggleMenu = (title) => {
    setExpanded((previous) => ({
      ...previous,
      [title]: !previous[title],
    }));
  };

  const filteredItems = searchableItems.filter((item) => {
    const query = searchQuery.trim().toLowerCase();

    return (
      item.title.toLowerCase().includes(query) ||
      item.section.toLowerCase().includes(query)
    );
  });

  const handleSearchToggle = () => {
    setSearchOpen((previous) => !previous);
    setSearchQuery("");
  };

  const handleResultClick = () => {
    setSearchOpen(false);
    setSearchQuery("");
    onClose?.();
  };

  const getItemHref = (item) =>
    item.href || `/client/${item.slug || ""}`;

  const isItemActive = (item) => {
    const href = getItemHref(item);

    if (pathname === href) return true;

    if (item.children?.length) {
      return item.children.some(isItemActive);
    }

    return false;
  };

  const renderItems = (items, level = 0) =>
    items.map((item) => {
      const Icon = item.icon;
      const hasChildren = Boolean(item.children?.length);
      const href = getItemHref(item);

      const active = pathname === href;
      const childActive =
        hasChildren && item.children.some(isItemActive);

      const isOpen = Boolean(expanded[item.title]);

      return (
        <div key={item.title} className={styles.itemWrapper}>
          {hasChildren ? (
            <button
              type="button"
              onClick={() => toggleMenu(item.title)}
              className={`${styles.navItem} ${
                childActive ? styles.parentActive : ""
              }`}
              aria-expanded={isOpen}
            >
              {Icon && <Icon size={17} strokeWidth={1.8} />}

              <span>{item.title}</span>

              {item.restricted && (
                <LockKeyhole
                  size={13}
                  className={styles.lockIcon}
                />
              )}

              {isOpen ? (
                <ChevronDown size={15} />
              ) : (
                <ChevronRight size={15} />
              )}
            </button>
          ) : (
            <Link
              href={href}
              onClick={onClose}
              className={`${styles.navItem} ${
                active ? styles.active : ""
              } ${level > 0 ? styles.nestedItem : ""}`}
            >
              {Icon && <Icon size={16} strokeWidth={1.8} />}
              <span>{item.title}</span>
            </Link>
          )}

          {hasChildren && isOpen && (
            <div className={styles.subMenu}>
              {renderItems(item.children, level + 1)}
            </div>
          )}
        </div>
      );
    });

  return (
    <aside
      className={`${styles.sidebar} ${
        mobileMenuOpen ? styles.sidebarOpen : ""
      }`}
    >
      <div className={styles.brand}>
        <div className={styles.brandIcon}>
          <Ticket size={22} />
        </div>

        <div className={styles.brandText}>
          <h2>CyraDesk</h2>
          <span>IT SERVICE MANAGEMENT</span>
        </div>

        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X size={19} />
        </button>
      </div>

      {/* SIDEBAR SEARCH */}
      <div className={styles.searchContainer}>
        <button
          type="button"
          onClick={handleSearchToggle}
          className={`${styles.navItem} ${
            searchOpen ? styles.active : ""
          }`}
          aria-expanded={searchOpen}
        >
          <Search size={17} strokeWidth={1.8} />
          <span>Search</span>

          {searchOpen ? (
            <ChevronDown size={15} />
          ) : (
            <ChevronRight size={15} />
          )}
        </button>

        {searchOpen && (
          <div className={styles.searchPanel}>
            <div className={styles.searchInputWrapper}>
              <Search size={15} />

              <input
                type="text"
                placeholder="Search modules..."
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                autoFocus
                aria-label="Search sidebar modules"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {searchQuery.trim() && (
              <div className={styles.searchResults}>
                {filteredItems.length > 0 ? (
                  filteredItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={handleResultClick}
                      className={`${styles.searchResult} ${
                        pathname === item.href
                          ? styles.searchResultActive
                          : ""
                      }`}
                    >
                      <span>{item.title}</span>
                      <small>{item.section}</small>
                    </Link>
                  ))
                ) : (
                  <p className={styles.noSearchResults}>
                    No modules found.
                  </p>
                )}
              </div>
            )}

            {!searchQuery.trim() && (
              <p className={styles.searchHint}>
                Type a module name to find it.
              </p>
            )}
          </div>
        )}
      </div>

      <nav className={styles.navigation}>
        {renderItems(navigation)}
      </nav>

      <div className={styles.sidebarBottom}>
        <button
          type="button"
          onClick={onLogout}
          className={styles.logoutButton}
        >
          <LogOut size={17} strokeWidth={1.8} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
