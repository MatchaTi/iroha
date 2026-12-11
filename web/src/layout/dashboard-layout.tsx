import { AppSidebar } from "@/components/shared/app-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { Outlet } from "react-router"

// <AppSidebar />
export function DashboardLayout() {
  return (
    <SidebarProvider defaultOpen={false}>
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </SidebarProvider>
  )
}
