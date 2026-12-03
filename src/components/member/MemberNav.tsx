"use client";

import { Link } from "@/lib/navigation";
import {
  Bell,
  Heart,
  Inbox,
  LayoutDashboard,
  MessageCircle,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { useSession } from "@/hooks/use-demo";

const LINKS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/my-profile", label: "My Profile", icon: User },
  { to: "/matches", label: "Matches", icon: Sparkles },
  { to: "/interests/received", label: "Received", icon: Inbox },
  { to: "/interests/sent", label: "Sent", icon: Send },
  { to: "/shortlist", label: "Shortlist", icon: Heart },
  { to: "/messages", label: "Messages", icon: MessageCircle },
  { to: "/notifications", label: "Notifications", icon: Bell },
] as const;

export function MemberNav() {
  const { state, account, profile } = useSession();
  const pendingReceived = profile
    ? state.interests.filter((i) => i.toProfileId === profile.id && i.status === "pending").length
    : 0;
  const unread = account
    ? state.notifications.filter((n) => n.accountId === account.id && !n.read).length
    : 0;
  const counts: Record<string, number> = {
    "/interests/received": pendingReceived,
    "/notifications": unread,
  };

  const links = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    ...(profile
      ? [{ to: "/my-profile", label: "My Profile", icon: User }]
      : [
        {
          to: "/create-profile",
          label: "Create Profile",
          icon: Sparkles,
          badgeText: "Required",
        },
      ]),
    { to: "/matches", label: "Matches", icon: Sparkles },
    { to: "/interests/received", label: "Received", icon: Inbox },
    { to: "/interests/sent", label: "Sent", icon: Send },
    { to: "/shortlist", label: "Shortlist", icon: Heart },
    { to: "/messages", label: "Messages", icon: MessageCircle },
    { to: "/notifications", label: "Notifications", icon: Bell },
  ] as const;

  return (
    <nav
      aria-label="Member"
      className="-mx-4 overflow-x-auto px-4 lg:mx-0 lg:overflow-visible lg:rounded-2xl lg:border lg:border-border/80 lg:bg-card/90 lg:p-2.5 lg:shadow-xs"
    >
      <ul className="flex gap-1.5 lg:flex-col lg:gap-1">
        {links.map((link) => {
          const Icon = link.icon;
          const to = link.to;
          const label = link.label;
          const badgeText = "badgeText" in link ? link.badgeText : undefined;
          return (
            <li key={to}>
              <Link
                to={to}
                className="group flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-foreground/75 transition-all duration-200 hover:bg-primary/6 hover:text-primary"
                activeProps={{
                  className:
                    "is-active bg-gradient-to-r from-primary/12 to-gold/10 text-primary font-semibold ring-1 ring-gold/25 shadow-xs hover:bg-primary/12 hover:text-primary",
                }}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted/70 text-foreground/70 transition-all duration-200 group-hover:bg-primary/10 group-hover:text-primary group-[.is-active]:bg-primary group-[.is-active]:text-white group-[.is-active]:shadow-xs">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="flex-1">{label}</span>
                {badgeText && (
                  <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-semibold text-primary">
                    {badgeText}
                  </span>
                )}
                {(counts[to] ?? 0) > 0 && (
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-foreground shadow-xs">
                    {counts[to]}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
