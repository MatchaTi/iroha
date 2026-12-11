import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Design } from "@/store/use-design"
import { Activity, FileText, LayoutDashboard, Settings } from "lucide-react"

export function TabsDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Tabs"
      title="Tabs"
      description="Tabs switch between related views in the same context, one panel at a time."
      preview={
        <Tabs defaultValue="overview" className="w-full max-w-xs">
          <TabsList className="w-full">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <p className="px-1 py-2 text-xs">Overview panel</p>
          </TabsContent>
          <TabsContent value="activity">
            <p className="px-1 py-2 text-xs">Activity panel</p>
          </TabsContent>
        </Tabs>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Variants">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="activity">Activity</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview">
                      <p className="px-1 py-2 text-xs">Overview panel</p>
                    </TabsContent>
                    <TabsContent value="activity">
                      <p className="px-1 py-2 text-xs">Activity panel</p>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="Line">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList variant="line" className="w-full">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="activity">Activity</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview">
                      <p className="px-1 pt-3 text-xs">Overview panel</p>
                    </TabsContent>
                    <TabsContent value="activity">
                      <p className="px-1 pt-3 text-xs">Activity panel</p>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="With icons">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="overview">
                        <LayoutDashboard />
                        Overview
                      </TabsTrigger>
                      <TabsTrigger value="settings">
                        <Settings />
                        Settings
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview">
                      <p className="px-1 py-2 text-xs">Overview panel</p>
                    </TabsContent>
                    <TabsContent value="settings">
                      <p className="px-1 py-2 text-xs">Settings panel</p>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="With count">
                  <Tabs defaultValue="files" className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="files">
                        Files
                        <Badge variant="secondary">12</Badge>
                      </TabsTrigger>
                      <TabsTrigger value="activity">
                        Activity
                        <Badge variant="secondary">3</Badge>
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="files">
                      <p className="px-1 py-2 text-xs">12 files</p>
                    </TabsContent>
                    <TabsContent value="activity">
                      <p className="px-1 py-2 text-xs">3 updates</p>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="Disabled tab">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="billing" disabled>
                        Billing
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview">
                      <p className="px-1 py-2 text-xs">Overview panel</p>
                    </TabsContent>
                    <TabsContent value="billing">
                      <p className="px-1 py-2 text-xs">Billing panel</p>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="Three tabs">
                  <Tabs defaultValue="all" className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="open">Open</TabsTrigger>
                      <TabsTrigger value="done">Done</TabsTrigger>
                    </TabsList>
                    <TabsContent value="all">
                      <p className="px-1 py-2 text-xs">All items</p>
                    </TabsContent>
                    <TabsContent value="open">
                      <p className="px-1 py-2 text-xs">Open items</p>
                    </TabsContent>
                    <TabsContent value="done">
                      <p className="px-1 py-2 text-xs">Done items</p>
                    </TabsContent>
                  </Tabs>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With panel">
                  <Tabs defaultValue="profile" className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="profile">Profile</TabsTrigger>
                      <TabsTrigger value="team">Team</TabsTrigger>
                    </TabsList>
                    <TabsContent value="profile">
                      <div className="mt-1 space-y-1 rounded-2xl border p-3">
                        <p className="text-sm font-medium text-foreground">
                          Ada Lovelace
                        </p>
                        <p className="text-xs">Design lead · Amsterdam</p>
                      </div>
                    </TabsContent>
                    <TabsContent value="team">
                      <div className="mt-1 space-y-1 rounded-2xl border p-3">
                        <p className="text-sm font-medium text-foreground">
                          Team
                        </p>
                        <p className="text-xs">8 members</p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="Vertical">
                  <Tabs
                    orientation="vertical"
                    defaultValue="account"
                    className="flex h-48 w-full gap-3"
                  >
                    <TabsList className="h-fit shrink-0">
                      <TabsTrigger value="account">Account</TabsTrigger>
                      <TabsTrigger value="security">Security</TabsTrigger>
                      <TabsTrigger value="billing">Billing</TabsTrigger>
                    </TabsList>
                    <TabsContent value="account">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          Account
                        </p>
                        <p className="text-xs">Profile and locale settings.</p>
                      </div>
                    </TabsContent>
                    <TabsContent value="security">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          Security
                        </p>
                        <p className="text-xs">Password and sessions.</p>
                      </div>
                    </TabsContent>
                    <TabsContent value="billing">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          Billing
                        </p>
                        <p className="text-xs">Plan and invoices.</p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="Vertical line">
                  <Tabs
                    orientation="vertical"
                    defaultValue="activity"
                    className="flex h-48 w-full gap-3"
                  >
                    <TabsList variant="line" className="h-fit shrink-0">
                      <TabsTrigger value="activity">
                        <Activity />
                        Activity
                      </TabsTrigger>
                      <TabsTrigger value="files">
                        <FileText />
                        Files
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="activity">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          Activity
                        </p>
                        <p className="text-xs">3 new updates today.</p>
                      </div>
                    </TabsContent>
                    <TabsContent value="files">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          Files
                        </p>
                        <p className="text-xs">12 files in this project.</p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="Full width">
                  <Tabs defaultValue="day" className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="day">Day</TabsTrigger>
                      <TabsTrigger value="week">Week</TabsTrigger>
                      <TabsTrigger value="month">Month</TabsTrigger>
                      <TabsTrigger value="year">Year</TabsTrigger>
                    </TabsList>
                    <TabsContent value="day">
                      <p className="px-1 py-2 text-xs">Daily view</p>
                    </TabsContent>
                    <TabsContent value="week">
                      <p className="px-1 py-2 text-xs">Weekly view</p>
                    </TabsContent>
                    <TabsContent value="month">
                      <p className="px-1 py-2 text-xs">Monthly view</p>
                    </TabsContent>
                    <TabsContent value="year">
                      <p className="px-1 py-2 text-xs">Yearly view</p>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="Segmented">
                  <Tabs defaultValue="preview" className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="preview">Preview</TabsTrigger>
                      <TabsTrigger value="code">Code</TabsTrigger>
                    </TabsList>
                    <TabsContent value="preview">
                      <div className="mt-1 flex h-16 items-center justify-center rounded-2xl bg-muted text-xs">
                        Preview
                      </div>
                    </TabsContent>
                    <TabsContent value="code">
                      <div className="mt-1 flex h-16 items-center justify-center rounded-2xl bg-muted font-mono text-[10px]">
                        {"<Button />"}
                      </div>
                    </TabsContent>
                  </Tabs>
                </DocTile>
                <DocTile label="Icon only">
                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="w-full">
                      <TabsTrigger value="overview" aria-label="Overview">
                        <LayoutDashboard />
                      </TabsTrigger>
                      <TabsTrigger value="activity" aria-label="Activity">
                        <Activity />
                      </TabsTrigger>
                      <TabsTrigger value="settings" aria-label="Settings">
                        <Settings />
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview">
                      <p className="px-1 py-2 text-xs">Overview panel</p>
                    </TabsContent>
                    <TabsContent value="activity">
                      <p className="px-1 py-2 text-xs">Activity panel</p>
                    </TabsContent>
                    <TabsContent value="settings">
                      <p className="px-1 py-2 text-xs">Settings panel</p>
                    </TabsContent>
                  </Tabs>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-6 shadow-lg">
              <div className="space-y-1">
                <h3 className="font-medium">Project settings</h3>
                <p className="text-sm">Manage how this project works.</p>
              </div>
              <Tabs defaultValue="general" className="mt-4 w-full">
                <TabsList className="w-full">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="members">Members</TabsTrigger>
                  <TabsTrigger value="danger">Danger</TabsTrigger>
                </TabsList>
                <TabsContent value="general">
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between gap-3 rounded-2xl border px-3 py-2">
                      <p className="text-sm text-foreground">Project name</p>
                      <p className="text-sm font-medium text-foreground">
                        Iroha
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3 rounded-2xl border px-3 py-2">
                      <p className="text-sm text-foreground">Visibility</p>
                      <Badge variant="secondary">Private</Badge>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="members">
                  <div className="mt-3 space-y-2">
                    {["Ada Lovelace", "Linus Nyman", "Mika Kudo"].map(
                      (member, index) => (
                        <div
                          key={member}
                          className="flex items-center justify-between gap-3 rounded-2xl border px-3 py-2"
                        >
                          <p className="text-sm text-foreground">{member}</p>
                          <p className="text-xs">
                            {["Owner", "Editor", "Viewer"][index]}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="danger">
                  <div className="mt-3 space-y-2 rounded-2xl border border-destructive/30 p-3">
                    <p className="text-sm font-medium text-foreground">
                      Delete project
                    </p>
                    <p className="text-xs">
                      This removes all files and comments permanently.
                    </p>
                    <button className="mt-1 rounded-2xl bg-destructive/10 px-3 py-1.5 text-xs font-medium text-destructive">
                      Delete
                    </button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Height",
                values: ["36px list", "28px trigger"],
              },
              {
                label: "Radius",
                values: ["Full list", "Full trigger"],
              },
              {
                label: "Variants",
                values: ["Default", "Line"],
              },
              {
                label: "Orientation",
                values: ["Horizontal", "Vertical"],
              },
              {
                label: "States",
                values: ["Inactive", "Active", "Hover", "Focus", "Disabled"],
              },
              {
                label: "Tokens",
                values: ["bg-muted", "bg-background", "text-foreground/60"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
