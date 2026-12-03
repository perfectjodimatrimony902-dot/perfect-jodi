"use client";

import { useRouter } from "@/lib/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  CheckCheck,
  ChevronRight,
  Clock,
  Heart,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserCheck,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";
import { formatDateTime, useSession } from "@/hooks/use-demo";
import { markAllNotificationsRead, markNotificationRead, syncNotificationsFromDb } from "@/lib/actions";
import { getSocket } from "@/lib/socket-client";
import type { AppNotification, NotificationKind } from "@/lib/types";
import { cn } from "@/lib/utils";

type FilterTab = "all" | "unread";

function getNotificationMeta(n: AppNotification) {
  const kind: NotificationKind | undefined = n.kind;
  const text = (n.text || "").toLowerCase();

  if (kind === "accepted" || text.includes("accepted")) {
    return {
      icon: UserCheck,
      label: "Connection Accepted",
      iconBoxClass: "bg-emerald-500/12 text-emerald-700 ring-1 ring-emerald-500/20",
      badgeClass: "bg-emerald-500/12 text-emerald-700",
    };
  }
  if (kind === "declined" || text.includes("declined")) {
    return {
      icon: XCircle,
      label: "Update",
      iconBoxClass: "bg-stone-500/12 text-stone-600 ring-1 ring-stone-500/20",
      badgeClass: "bg-stone-500/12 text-stone-600",
    };
  }
  if (kind === "message" || text.includes("message") || text.includes("chat")) {
    return {
      icon: MessageCircle,
      label: "New Message",
      iconBoxClass: "bg-sky-500/12 text-sky-700 ring-1 ring-sky-500/20",
      badgeClass: "bg-sky-500/12 text-sky-700",
    };
  }
  if (kind === "interest" || kind === "shortlist" || text.includes("interest") || text.includes("shortlist")) {
    return {
      icon: Heart,
      label: kind === "shortlist" || text.includes("shortlist") ? "Shortlist" : "Interest Received",
      iconBoxClass: "bg-primary/10 text-primary ring-1 ring-primary/20",
      badgeClass: "bg-primary/10 text-primary",
    };
  }
  if (kind === "match" || text.includes("match")) {
    return {
      icon: Sparkles,
      label: "Match Alert",
      iconBoxClass: "bg-gold/20 text-amber-800 ring-1 ring-gold/40",
      badgeClass: "bg-gold/20 text-amber-800",
    };
  }
  if (kind === "system") {
    return {
      icon: ShieldCheck,
      label: "Account Notice",
      iconBoxClass: "bg-primary/10 text-primary ring-1 ring-primary/20",
      badgeClass: "bg-primary/10 text-primary",
    };
  }
  return {
    icon: Bell,
    label: "Notification",
    iconBoxClass: "bg-primary/10 text-primary ring-1 ring-gold/25",
    badgeClass: "bg-primary/10 text-primary",
  };
}

export default function NotificationsPage() {
  const { state, account } = useSession();
  const router = useRouter();
  const [filter, setFilter] = useState<FilterTab>("all");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    syncNotificationsFromDb();
    const socket = getSocket();
    if (!socket) return;
    const handleInstantSync = () => {
      syncNotificationsFromDb();
    };
    socket.on("new-notification", handleInstantSync);
    return () => {
      socket.off("new-notification", handleInstantSync);
    };
  }, []);

  const list = useMemo(
    () => (account ? state.notifications.filter((n) => n.accountId === account.id) : []),
    [account, state.notifications],
  );
  const unread = useMemo(() => list.filter((n) => !n.read).length, [list]);
  const visible = useMemo(
    () => (filter === "unread" ? list.filter((n) => !n.read) : list),
    [filter, list],
  );

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await syncNotificationsFromDb();
    } finally {
      setTimeout(() => setRefreshing(false), 350);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner Card */}
      <section className="relative overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br from-primary/6 via-card to-gold/10 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-gold shadow-sm ring-2 ring-gold/30">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-gold-foreground/80">
                Activity & Alerts
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                Notifications
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {unread > 0 ? (
                  <>
                    You have <span className="font-semibold text-primary">{unread}</span> unread{" "}
                    {unread === 1 ? "notification" : "notifications"} waiting.
                  </>
                ) : (
                  "You're all caught up — no unread updates right now."
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              aria-label="Refresh notifications"
              className="h-9 gap-1.5 rounded-xl border-border/80 bg-card/80 px-3.5 text-xs font-semibold hover:border-gold/50 hover:bg-card"
            >
              <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin text-primary")} />
              <span>Refresh</span>
            </Button>
            <Button
              variant={unread > 0 ? "default" : "outline"}
              size="sm"
              onClick={markAllNotificationsRead}
              disabled={!unread}
              className="h-9 gap-1.5 rounded-xl px-3.5 text-xs font-semibold shadow-xs"
            >
              <CheckCheck className="h-4 w-4" />
              <span>Mark all as read</span>
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        {list.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
            <div className="inline-flex rounded-xl bg-muted/70 p-1 ring-1 ring-border/50">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={cn(
                  "cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200",
                  filter === "all"
                    ? "bg-card text-primary shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span>All</span>
                <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                  {list.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setFilter("unread")}
                className={cn(
                  "cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200",
                  filter === "unread"
                    ? "bg-card text-primary shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span>Unread</span>
                {unread > 0 && (
                  <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                    {unread}
                  </span>
                )}
              </button>
            </div>

            <span className="text-xs text-muted-foreground">
              Click any notification to view details
            </span>
          </div>
        )}
      </section>

      {/* Notifications List */}
      {visible.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={filter === "unread" ? "No unread notifications" : "No notifications yet"}
          text={
            filter === "unread"
              ? "All your recent alerts have been read. Switch to All to review past updates."
              : "We'll let you know right here when someone sends or accepts a connection request."
          }
          action={
            filter === "unread" ? (
              <Button variant="outline" size="sm" onClick={() => setFilter("all")}>
                Show all notifications
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ul className="space-y-3">
          {visible.map((n) => {
            const meta = getNotificationMeta(n);
            const Icon = meta.icon;
            return (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => {
                    markNotificationRead(n.id);
                    if (n.link) router.push(n.link);
                  }}
                  className={cn(
                    "group relative flex w-full cursor-pointer items-center gap-3.5 sm:gap-4 rounded-2xl border p-4 sm:p-4.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md",
                    !n.read
                      ? "border-gold/30 border-l-4 border-l-primary bg-gradient-to-r from-primary/[0.05] via-card to-gold/[0.04] shadow-xs"
                      : "border-border/80 bg-card hover:bg-card",
                  )}
                >
                  {/* Category Icon Tile */}
                  <div
                    className={cn(
                      "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                      meta.iconBoxClass,
                    )}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                    {!n.read && (
                      <span className="absolute -right-1 -top-1 flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                        <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-card bg-primary" />
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                          meta.badgeClass,
                        )}
                      >
                        {meta.label}
                      </span>
                      {!n.read && (
                        <span className="inline-flex items-center rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                          New
                        </span>
                      )}
                    </div>

                    <p
                      className={cn(
                        "text-sm sm:text-[15px] leading-snug",
                        !n.read ? "font-semibold text-foreground" : "font-medium text-foreground/80",
                      )}
                    >
                      {n.text}
                    </p>

                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 shrink-0" />
                      <span>{formatDateTime(n.at)}</span>
                    </div>
                  </div>

                  {/* Right Action Indicator */}
                  {n.link && (
                    <div className="hidden sm:flex shrink-0 items-center gap-1 rounded-full bg-muted/60 px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-all duration-200 group-hover:bg-primary/10 group-hover:text-primary">
                      <span>View</span>
                      <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
