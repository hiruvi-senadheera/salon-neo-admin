"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

import { Activity, BarChart3, CalendarDays, ChevronDown, LayoutDashboard, LogOut, Menu, Package, Settings, ShoppingBag, Sparkles, Users, UserRound, UserRoundCog,} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetTitle, SheetTrigger,} from "@/components/ui/sheet"

// Navigation link styling
const navLinkClass = "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200"

// Sidebar navigation link
function NavLink(
    {
        href,
        icon: Icon,
        title,
        onNavigate,
    }: {
        href: string
        icon: React.ElementType
        title: string
        onNavigate?: () => void
    }) {
            const pathname = usePathname()
            const isActive = pathname === href

            return (
                <Link
                href={href}
                onClick={onNavigate}
                className={`${navLinkClass} ${
                    isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
                >
                <Icon className="h-[18px] w-[18px]" />
                <span>{title}</span>
                </Link>
            )
        }

// Sidebar content
function SidebarContent({
  onNavigate,
}: {
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  const isUserSectionActive = pathname.startsWith("/dashboard/users")

  const [usersOpen, setUsersOpen] = useState(isUserSectionActive)

  const userLinks = [
    {
      title: "All Users",
      href: "/dashboard/users",
      icon: Users,
    },
    {
      title: "Customers",
      href: "/dashboard/users/customers",
      icon: UserRound,
    },
    {
      title: "Staff Members",
      href: "/dashboard/users/staff",
      icon: UserRoundCog,
    },
    {
      title: "Activity Logs",
      href: "/dashboard/users/activity",
      icon: Activity,
    },
  ]

  const businessLinks = [
    {
      title: "Products",
      href: "/dashboard/products",
      icon: Package,
    },
    {
      title: "Services",
      href: "/dashboard/services",
      icon: Sparkles,
    },
    {
      title: "Appointments",
      href: "/dashboard/appointments",
      icon: CalendarDays,
    },
    {
      title: "Orders",
      href: "/dashboard/orders",
      icon: ShoppingBag,
    },
  ]

  const otherLinks = [
    {
      title: "Reports",
      href: "/dashboard/reports",
      icon: BarChart3,
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ]

  return (
    <div className="flex h-full flex-col bg-background">

      {/* Brand */}
      <Link
        href="/dashboard"
        onClick={onNavigate}
        className="flex h-16 items-center gap-3 px-6 transition-opacity hover:opacity-80"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Sparkles className="h-5 w-5" />
        </div>

        <div>
          <h2 className="text-lg font-bold tracking-tight">
            Salon Neo
          </h2>
          <p className="text-[11px] text-muted-foreground">
            Management System
          </p>
        </div>
      </Link>

      <Separator />

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-5">

        {/* Overview */}
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Overview
        </p>

        <NavLink
          href="/dashboard"
          icon={LayoutDashboard}
          title="Dashboard"
          onNavigate={onNavigate}
        />

        {/* User Management */}
        <div className="mt-7">

          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            User Management
          </p>

          {/* Users Dropdown */}
          <button
            onClick={() => setUsersOpen(!usersOpen)}
            className={`${navLinkClass} w-full justify-between ${
              isUserSectionActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <span className="flex items-center gap-3">
              <Users className="h-[18px] w-[18px]" />
              Users
            </span>

            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                usersOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Users Submenu */}
          {usersOpen && (
            <div className="ml-5 mt-2 space-y-1 border-l pl-3">

              {userLinks.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-colors ${
                      isActive
                        ? "bg-primary/10 font-semibold text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.title}
                  </Link>
                )
              })}

            </div>
          )}
        </div>

        {/* Business Management */}
        <div className="mt-7">

          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Business Management
          </p>

          <nav className="space-y-1">
            {businessLinks.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                icon={item.icon}
                title={item.title}
                onNavigate={onNavigate}
              />
            ))}
          </nav>
        </div>

        {/* Analytics & Preferences */}
        <div className="mt-7">

          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Analytics & Preferences
          </p>

          <nav className="space-y-1">
            {otherLinks.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                icon={item.icon}
                title={item.title}
                onNavigate={onNavigate}
              />
            ))}
          </nav>
        </div>

      </div>

      {/* Admin Profile */}
      <div className="mt-auto p-4">

        <Separator className="mb-4" />

        <div className="flex items-center gap-3 rounded-lg p-2">

          <Avatar className="h-10 w-10">
            <AvatarImage src="/avatar.png" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">
              Admin User
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Administrator
            </p>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </Button>

        </div>
      </div>

    </div>
  )
}

// Main Sidebar Component
export default function DashboardSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] border-r bg-background md:block">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <div className="md:hidden">

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>

          <SheetTrigger className="inline-flex h-9 w-9 items-center justify-center rounded-md border hover:bg-accent">
            <Menu className="h-5 w-5" />
            <span className="sr-only">
              Open navigation menu
            </span>
          </SheetTrigger>

          <SheetContent
            side="left"
            className="w-[280px] p-0"
          >
            <SheetTitle className="sr-only">
              Dashboard Navigation
            </SheetTitle>

            <SidebarContent
              onNavigate={() => setMobileOpen(false)}
            />

          </SheetContent>

        </Sheet>
      </div>
    </>
  )
}
