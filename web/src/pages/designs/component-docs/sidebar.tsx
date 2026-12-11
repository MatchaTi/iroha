import { cn } from "cn"
import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocOverlayPanel,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Separator } from "@/components/ui/separator"
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import type { Design } from "@/store/use-design"
import {
  Bell,
  ChevronsUpDown,
  FolderKanban,
  Home,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react"

const NAV = [
  { label: "Home", icon: Home, active: true },
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Projects", icon: FolderKanban, badge: "4" },
  { label: "Team", icon: Users },
  { label: "Activity", icon: Bell, badge: "3" },
  { label: "Settings", icon: Settings },
]

function SidebarFrame({
  variant = "sidebar",
  collapsed = false,
  withSubmenu = false,
  loading = false,
}: {
  variant?: "sidebar" | "floating" | "inset"
  collapsed?: boolean
  withSubmenu?: boolean
  loading?: boolean
}) {
  return (
    <div className="h-56 w-full overflow-hidden">
      <SidebarProvider defaultOpen className="h-full min-h-0">
        <div className="flex h-full w-full">
          <div
            data-collapsible={collapsed ? "icon" : ""}
            className={cn(
              "group flex h-full shrink-0 flex-col bg-sidebar text-sidebar-foreground",
              collapsed ? "w-12" : "w-40",
              variant === "floating" &&
                "my-2 h-[calc(100%-1rem)] rounded-2xl border shadow-sm",
              variant === "inset" &&
                "m-2 h-[calc(100%-1rem)] rounded-2xl border"
            )}
          >
            <SidebarHeader>
              <div className="flex items-center gap-2 px-1">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-xl bg-primary text-xs font-medium text-primary-foreground">
                  I
                </div>
                {!collapsed && (
                  <>
                    <p className="truncate text-sm font-medium">Iroha</p>
                    <ChevronsUpDown className="ml-auto size-3.5" />
                  </>
                )}
              </div>
              {!collapsed && (
                <SidebarInput placeholder="Search..." className="h-7 text-xs" />
              )}
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {NAV.map((item) => (
                      <SidebarMenuItem key={item.label}>
                        <SidebarMenuButton
                          isActive={item.active}
                          tooltip={item.label}
                        >
                          <item.icon />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                        {item.badge ? (
                          <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                        ) : null}
                      </SidebarMenuItem>
                    ))}
                    {withSubmenu ? (
                      <SidebarMenuItem>
                        <SidebarMenuButton tooltip="Projects">
                          <FolderKanban />
                          <span>Projects</span>
                        </SidebarMenuButton>
                        <SidebarMenuSub>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton isActive>
                              Design system
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton>Website</SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        </SidebarMenuSub>
                      </SidebarMenuItem>
                    ) : null}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              {loading ? (
                <SidebarGroup>
                  <SidebarGroupLabel>Recent</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      <SidebarMenuSkeleton showIcon />
                      <SidebarMenuSkeleton showIcon />
                      <SidebarMenuSkeleton showIcon />
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              ) : null}
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton size="lg" tooltip="Ada Lovelace">
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10px]">
                      AL
                    </div>
                    <span className="truncate">Ada Lovelace</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </div>
          <div className="min-w-0 flex-1 bg-background p-3">
            <div className="flex items-center gap-2 pb-2">
              <SidebarTrigger />
              <p className="text-xs font-medium text-foreground">Dashboard</p>
            </div>
            <div className="space-y-2">
              <div className="h-16 rounded-2xl bg-muted" />
              <div className="grid grid-cols-2 gap-2">
                <div className="h-16 rounded-2xl bg-muted" />
                <div className="h-16 rounded-2xl bg-muted" />
              </div>
            </div>
          </div>
        </div>
      </SidebarProvider>
    </div>
  )
}

export function SidebarDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Sidebar"
      title="Sidebars"
      description="A sidebar keeps primary navigation beside the content and can collapse to icons."
      preview={
        <div className="w-full max-w-xs overflow-hidden rounded-2xl border">
          <SidebarFrame />
        </div>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Variants">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <SidebarFrame />
                </DocTile>
                <DocTile label="Floating">
                  <SidebarFrame variant="floating" />
                </DocTile>
                <DocTile label="Inset">
                  <SidebarFrame variant="inset" />
                </DocTile>
                <DocTile label="With badges">
                  <SidebarFrame />
                </DocTile>
                <DocTile label="With submenu">
                  <SidebarFrame withSubmenu />
                </DocTile>
                <DocTile label="Collapsed">
                  <SidebarFrame collapsed />
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Expanded">
                  <SidebarFrame />
                </DocTile>
                <DocTile label="Collapsed">
                  <SidebarFrame collapsed />
                </DocTile>
                <DocTile label="Loading">
                  <SidebarFrame loading />
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open mobile sidebar">
                  <DocOverlayPanel className="h-52 w-40 p-0">
                    <div className="space-y-1 border-b p-3">
                      <p className="text-sm font-medium text-foreground">
                        Iroha
                      </p>
                      <p className="text-xs">Navigation</p>
                    </div>
                    <div className="space-y-1 p-2">
                      {NAV.slice(0, 5).map((item) => (
                        <div
                          key={item.label}
                          className={cn(
                            "flex items-center gap-2 rounded-xl px-2 py-1.5 text-xs font-medium",
                            item.active
                              ? "bg-sidebar-accent text-sidebar-accent-foreground"
                              : "text-sidebar-foreground"
                          )}
                        >
                          <item.icon className="size-3.5" />
                          {item.label}
                        </div>
                      ))}
                    </div>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with footer">
                  <DocOverlayPanel className="h-52 w-40 p-0">
                    <div className="flex h-full flex-col">
                      <div className="space-y-1 border-b p-3">
                        <p className="text-sm font-medium text-foreground">
                          Menu
                        </p>
                        <p className="text-xs">Signed in as Ada.</p>
                      </div>
                      <div className="flex-1 space-y-1 p-2">
                        <div className="flex items-center gap-2 rounded-xl bg-sidebar-accent px-2 py-1.5 text-xs font-medium">
                          <Home className="size-3.5" />
                          Home
                        </div>
                        <div className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-xs font-medium">
                          <Settings className="size-3.5" />
                          Settings
                        </div>
                      </div>
                      <div className="border-t p-2">
                        <div className="flex items-center gap-2 px-1">
                          <div className="flex size-6 items-center justify-center rounded-full bg-muted text-[10px]">
                            AL
                          </div>
                          <p className="text-xs font-medium text-foreground">
                            Ada Lovelace
                          </p>
                        </div>
                      </div>
                    </div>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Mobile overlay">
                  <div className="relative h-52 w-full overflow-hidden rounded-2xl border bg-muted/40">
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="relative h-full w-36 bg-sidebar p-2">
                      <p className="px-2 py-1 text-sm font-medium text-foreground">
                        Iroha
                      </p>
                      <SidebarSeparator className="mx-0 my-2" />
                      {["Home", "Projects", "Settings"].map((item) => (
                        <p
                          key={item}
                          className="rounded-xl px-2 py-1.5 text-xs text-sidebar-foreground"
                        >
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-lg overflow-hidden rounded-3xl border bg-background shadow-lg">
              <div className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
                <p className="text-sm font-medium text-foreground">Iroha</p>
                <div className="flex items-center gap-1">
                  <Bell className="size-4" />
                  <div className="flex size-6 items-center justify-center rounded-full bg-muted text-[10px]">
                    AL
                  </div>
                </div>
              </div>
              <SidebarFrame withSubmenu />
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Width",
                values: ["16rem expanded", "3rem collapsed", "18rem mobile"],
              },
              {
                label: "Variants",
                values: ["Sidebar", "Floating", "Inset"],
              },
              {
                label: "Collapsible",
                values: ["Offcanvas", "Icon", "None"],
              },
              {
                label: "Parts",
                values: ["Header", "Content", "Group", "Menu", "Footer"],
              },
              {
                label: "State",
                values: ["Expanded", "Collapsed", "Mobile sheet"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
