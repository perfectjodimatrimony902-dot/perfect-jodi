"use client";

import { Link, useNavigate } from "@/lib/navigation";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Heart,
  Send,
  Shield,
  Sparkles,
  User,
  Inbox,
  Moon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { ProfileAvatar } from "@/components/profile/ProfileAvatar";
import { getProfilePhoto } from "@/data/profile-photos";
import { useSession } from "@/hooks/use-demo";
import { logout } from "@/lib/actions";
import { cn } from "@/lib/utils";

export const PUBLIC_NAV = [
  { to: "/profiles", label: "Browse Profiles" },
  { to: "/kundali-matching", label: "Kundali & Milan" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/membership", label: "Membership" },
  { to: "/success-stories", label: "Success Stories" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const MEMBER_LINKS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/my-profile", label: "My Profile", icon: User },
  { to: "/kundali-matching", label: "Kundali & Milan", icon: Moon },
  { to: "/interests/received", label: "Interests Received", icon: Inbox },
  { to: "/interests/sent", label: "Interests Sent", icon: Send },
  { to: "/shortlist", label: "Shortlist", icon: Heart },
  { to: "/messages", label: "Messages", icon: MessageCircle },
] as const;

export function SiteHeader() {
  const { state, account, profile } = useSession();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const unread = account
    ? state.notifications.filter((n) => n.accountId === account.id && !n.read).length
    : 0;

  const onLogout = () => {
    logout();
    setOpen(false);
    toast.success("You have been logged out.");
    navigate({ to: "/" });
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300 ease-out backdrop-saturate-150 animate-in fade-in slide-in-from-top-2 duration-500",
        scrolled
          ? "bg-white/85 dark:bg-stone-950/88 backdrop-blur-2xl shadow-[0_10px_35px_-10px_rgba(80,20,30,0.14),0_2px_10px_rgba(212,175,55,0.08)] border-b border-gold/25"
          : "bg-white/75 dark:bg-stone-950/78 backdrop-blur-xl shadow-[0_4px_20px_-6px_rgba(80,20,30,0.06)] border-b border-border/60",
      )}
    >
      {/* Subtle luxury gold-and-white specular highlight along top edge */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold/55 to-transparent" />

      <div
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10 gap-2 sm:gap-4 transition-all duration-300 ease-out",
          scrolled ? "h-[72px]" : "h-[84px]",
        )}
      >
        <Logo className="shrink-0" />
        <nav
          className="hidden items-center gap-0.5 xl:gap-1 2xl:gap-1.5 lg:flex shrink min-w-0"
          aria-label="Main"
        >
          {PUBLIC_NAV.map((l, idx) => (
            <Link
              key={l.to}
              to={l.to}
              style={{ animationDelay: `${idx * 45}ms` }}
              className="animate-nav-item relative group shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] font-semibold text-foreground/80 transition-all duration-200 hover:text-primary xl:px-3 xl:py-2 xl:text-[14px] 2xl:px-3.5 2xl:text-[15px]"
              activeProps={{
                className:
                  "is-active !text-primary font-bold bg-primary/8 ring-1 ring-gold/25 shadow-xs",
              }}
            >
              {/* Soft frosted pill reveal on hover */}
              <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-primary/8 to-gold/10 opacity-0 scale-90 transition-all duration-250 ease-out group-hover:opacity-100 group-hover:scale-100 group-[.is-active]:opacity-0" />

              {/* Label with gentle hover lift */}
              <span className="relative z-10 inline-block transition-transform duration-200 ease-out group-hover:-translate-y-px">
                {l.label}
              </span>

              {/* Sliding maroon-gold gradient indicator bar */}
              <span className="pointer-events-none absolute bottom-1 left-3 right-3 h-[2px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-primary via-gold to-primary opacity-90 transition-transform duration-300 ease-out group-hover:scale-x-100 group-[.is-active]:scale-x-100" />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 xl:gap-3 shrink-0">
          {account ? (
            <>
              {!profile && account.role === "member" && (
                <Button
                  asChild
                  size="sm"
                  className="relative overflow-hidden group/cp hidden bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 sm:inline-flex whitespace-nowrap shrink-0 rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Link to="/create-profile" className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover/cp:rotate-12 group-hover/cp:scale-110" />
                    <span>Create Profile</span>
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/cp:translate-x-full" />
                  </Link>
                </Button>
              )}
              {account.role === "member" && (
                <Button
                  asChild
                  variant="ghost"
                  size="icon"
                  className="relative group shrink-0 rounded-full hover:bg-primary/8 transition-all duration-200 hover:scale-105 active:scale-95"
                  aria-label={`Notifications (${unread} unread)`}
                >
                  <Link to="/notifications">
                    <Bell className="h-5 w-5 text-foreground/80 transition-transform duration-300 ease-out group-hover:rotate-12 group-hover:scale-110 group-hover:text-primary" />
                    {unread > 0 && (
                      <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground shadow-xs">
                        <span className="absolute inset-0 rounded-full bg-primary opacity-60 animate-ping" />
                        <span className="relative">{unread}</span>
                      </span>
                    )}
                  </Link>
                </Button>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="hidden cursor-pointer items-center gap-2 rounded-full py-1 pl-1 pr-2.5 transition-all duration-200 hover:bg-primary/6 hover:shadow-xs data-[state=open]:bg-primary/8 data-[state=open]:border-gold/50 data-[state=open]:shadow-sm sm:flex shrink-0 group border border-transparent hover:border-gold/30 outline-none">
                    <ProfileAvatar
                      name={account.name}
                      imageUrl={
                        profile?.photoUrl || (profile ? getProfilePhoto(profile) : undefined)
                      }
                      tone={profile?.tone ?? 5}
                      photoUrl={profile?.photoUrl}
                      size="sm"
                      className="h-8 w-8 text-xs ring-2 ring-gold/45 group-hover:ring-gold group-data-[state=open]:ring-gold transition-all duration-200 shrink-0 shadow-xs"
                    />
                    <span className="max-w-28 truncate text-sm font-semibold text-foreground/90 group-hover:text-primary group-data-[state=open]:text-primary transition-colors">
                      {account.name.split(" ")[0]}
                    </span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-primary group-data-[state=open]:text-primary transition-transform duration-300 ease-out group-hover:translate-y-0.5 group-data-[state=open]:rotate-180 shrink-0" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  sideOffset={10}
                  className="w-64 rounded-2xl border border-gold/25 bg-white/95 dark:bg-stone-950/95 backdrop-blur-2xl backdrop-saturate-150 p-2 shadow-[0_20px_50px_-12px_rgba(80,20,30,0.22),0_4px_16px_rgba(212,175,55,0.12)] data-[state=open]:animate-dropdown-in"
                >
                  <DropdownMenuLabel className="p-0 font-normal">
                    <div className="animate-dropdown-item flex items-center gap-2.5 rounded-xl border border-gold/20 bg-gradient-to-br from-primary/8 via-gold/10 to-transparent p-2.5">
                      <ProfileAvatar
                        name={account.name}
                        imageUrl={
                          profile?.photoUrl || (profile ? getProfilePhoto(profile) : undefined)
                        }
                        tone={profile?.tone ?? 5}
                        photoUrl={profile?.photoUrl}
                        size="sm"
                        className="h-9 w-9 text-xs ring-2 ring-gold/40 shrink-0 shadow-xs"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="truncate text-sm font-bold text-foreground">
                            {account.name}
                          </span>
                          <span className="shrink-0 rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                            {account.role === "admin" ? "Admin" : account.membership || "Member"}
                          </span>
                        </div>
                        <div className="truncate text-xs text-muted-foreground">{account.email}</div>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="my-1.5 bg-border/60" />
                  {!profile && account.role === "member" && (
                    <DropdownMenuItem
                      asChild
                      style={{ animationDelay: "28ms" }}
                      className="animate-dropdown-item group/item mb-1 cursor-pointer rounded-xl bg-gradient-to-r from-primary/12 to-gold/12 px-2.5 py-2 font-semibold text-primary transition-all duration-200 hover:from-primary/18 hover:to-gold/18 focus:bg-primary/15 focus:text-primary"
                    >
                      <Link to="/create-profile" className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-gold shadow-xs transition-transform duration-200 group-hover/item:scale-105 group-hover/item:rotate-6">
                          <Sparkles className="h-3.5 w-3.5" />
                        </span>
                        <span className="flex-1 transition-transform duration-200 group-hover/item:translate-x-0.5">
                          Create Profile
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 text-primary/70 opacity-0 -translate-x-1 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0" />
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <div className="space-y-0.5">
                    {account.role === "admin" ? (
                      <DropdownMenuItem
                        asChild
                        style={{ animationDelay: "35ms" }}
                        className="animate-dropdown-item group/item cursor-pointer rounded-xl px-2.5 py-2 text-sm font-medium text-foreground/85 transition-all duration-200 hover:bg-primary/8 focus:bg-primary/10 hover:text-primary focus:text-primary"
                      >
                        <Link to="/admin" className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/8 text-primary transition-all duration-200 group-hover/item:scale-105 group-hover/item:bg-primary group-hover/item:text-white group-hover/item:shadow-xs">
                            <Shield className="h-3.5 w-3.5" />
                          </span>
                          <span className="flex-1 transition-transform duration-200 group-hover/item:translate-x-0.5">
                            Admin panel
                          </span>
                          <ChevronRight className="h-3.5 w-3.5 text-primary/60 opacity-0 -translate-x-1 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0" />
                        </Link>
                      </DropdownMenuItem>
                    ) : (
                      MEMBER_LINKS.map(({ to, label, icon: Icon }, idx) => (
                        <DropdownMenuItem
                          key={to}
                          asChild
                          style={{ animationDelay: `${(idx + 1) * 28}ms` }}
                          className="animate-dropdown-item group/item cursor-pointer rounded-xl px-2.5 py-2 text-sm font-medium text-foreground/85 transition-all duration-200 hover:bg-primary/8 focus:bg-primary/10 hover:text-primary focus:text-primary"
                        >
                          <Link to={to} className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/8 text-primary transition-all duration-200 group-hover/item:scale-105 group-hover/item:bg-primary group-hover/item:text-white group-hover/item:shadow-xs">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span className="flex-1 transition-transform duration-200 group-hover/item:translate-x-0.5">
                              {label}
                            </span>
                            <ChevronRight className="h-3.5 w-3.5 text-primary/60 opacity-0 -translate-x-1 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0" />
                          </Link>
                        </DropdownMenuItem>
                      ))
                    )}
                  </div>
                  <DropdownMenuSeparator className="my-1.5 bg-border/60" />
                  <DropdownMenuItem
                    onClick={onLogout}
                    style={{ animationDelay: `${(MEMBER_LINKS.length + 1) * 28}ms` }}
                    className="animate-dropdown-item group/logout cursor-pointer rounded-xl px-2.5 py-2 text-sm font-medium text-foreground/85 transition-all duration-200 hover:bg-destructive/10 focus:bg-destructive/10 hover:text-destructive focus:text-destructive"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive transition-all duration-200 group-hover/logout:scale-105 group-hover/logout:bg-destructive group-hover/logout:text-white group-hover/logout:shadow-xs">
                      <LogOut className="h-3.5 w-3.5" />
                    </span>
                    <span className="flex-1 transition-transform duration-200 group-hover/logout:translate-x-0.5">
                      Log out
                    </span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="hidden items-center gap-2 xl:gap-3 sm:flex shrink-0">
              <Button
                asChild
                variant="ghost"
                className="relative group shrink-0 whitespace-nowrap font-semibold text-foreground/85 hover:text-primary rounded-xl px-3 xl:px-4 text-xs xl:text-sm h-10 transition-all duration-200 hover:bg-primary/8 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Link to="/login">Log in</Link>
              </Button>
              <Button
                asChild
                variant="gold"
                className="relative group/btn overflow-hidden shrink-0 whitespace-nowrap rounded-xl font-bold px-4 xl:px-5 text-stone-950 text-xs xl:text-sm h-10 shadow-[0_4px_14px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_22px_rgba(212,175,55,0.55)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Link to="/register" className="flex items-center gap-1.5">
                  <span>Register Free</span>
                  <Sparkles className="h-3.5 w-3.5 text-stone-950 transition-transform duration-300 group-hover/btn:rotate-12 group-hover/btn:scale-110" />
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full" />
                </Link>
              </Button>
            </div>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden shrink-0 rounded-full hover:bg-primary/8 transition-transform duration-200 active:scale-95"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto bg-background">
              <SheetHeader>
                <SheetTitle className="text-left text-2xl font-bold text-primary">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-2 flex flex-col px-4" aria-label="Mobile">
                <Link to="/" onClick={() => setOpen(false)} className="border-b py-3 font-medium">
                  Home
                </Link>
                {PUBLIC_NAV.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="border-b py-3 font-medium"
                    activeProps={{ className: "text-primary" }}
                  >
                    {l.label}
                  </Link>
                ))}
                {account?.role === "member" && (
                  <>
                    {!profile && (
                      <Link
                        to="/create-profile"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 border-b py-3 font-semibold text-primary"
                      >
                        <Sparkles className="h-4 w-4 text-gold" /> Create Profile
                      </Link>
                    )}
                    {[
                      ...MEMBER_LINKS,
                      { to: "/notifications", label: "Notifications", icon: Bell } as const,
                    ].map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between border-b py-3 text-sm text-foreground/80"
                        activeProps={{ className: "text-primary font-semibold" }}
                      >
                        <span>{l.label}</span>
                        {l.to === "/notifications" && unread > 0 && (
                          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
                            {unread}
                          </span>
                        )}
                      </Link>
                    ))}
                  </>
                )}
                {account?.role === "admin" && (
                  <Link
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="border-b py-3 font-medium"
                  >
                    Admin panel
                  </Link>
                )}
              </nav>
              <div className="mt-6 flex flex-col gap-2 px-4 pb-6">
                {account ? (
                  <Button variant="outline" onClick={onLogout}>
                    <LogOut className="h-4 w-4" /> Log out
                  </Button>
                ) : (
                  <>
                    <Button asChild onClick={() => setOpen(false)}>
                      <Link to="/register">Register free</Link>
                    </Button>
                    <Button asChild variant="outline" onClick={() => setOpen(false)}>
                      <Link to="/login">Log in</Link>
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
