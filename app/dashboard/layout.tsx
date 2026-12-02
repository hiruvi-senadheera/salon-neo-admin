import DashboardSidebar from "@/components/dashboard-sidebar"

import { Separator } from "@/components/ui/separator"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ModeToggle } from "@/components/ui/mode-toggle"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-muted/30">

      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Area */}
      <div className="min-h-screen md:pl-[260px]">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur md:px-8">

          {/* Left Section */}
          <div className="flex items-center gap-3">

            {/* Mobile Sidebar Trigger */}
            <div className="md:hidden">
              <DashboardSidebar />
            </div>

            <div>
              <h1 className="text-sm font-semibold md:text-base">
                Admin Dashboard
              </h1>

              <p className="hidden text-xs text-muted-foreground sm:block">
                Welcome back! Manage your salon business.
              </p>
            </div>

          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">

            <Button
              variant="ghost"
              size="icon"
              className="relative"
            >
              <Bell className="h-5 w-5" />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-background" />
            </Button>
             <ModeToggle/>

            <Separator
              orientation="vertical"
              className="hidden h-8 sm:block"
            />

            <div className="flex items-center gap-2">

              <Avatar className="h-9 w-9">
                <AvatarImage src="/avatar.png" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>

              <div className="hidden sm:block">
                <p className="text-sm font-medium">
                  Admin User
                </p>
                <p className="text-xs text-muted-foreground">
                  Administrator
                </p>
              </div>

            </div>

          </div>

        </header>

        {/* Page Content */}
        <main className="p-4 md:p-8">
          <div className="mx-auto w-full max-w-[1600px]">
            {children}
          </div>
        </main>

      </div>

    </div>
  )
}