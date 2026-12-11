import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { Design } from "@/store/use-design"
import { Bell, FileText, Home, Settings, Trash2, User } from "lucide-react"
import type { ReactNode } from "react"

const SIDES = [
  { label: "Right", side: "right" as const },
  { label: "Left", side: "left" as const },
  { label: "Top", side: "top" as const },
  { label: "Bottom", side: "bottom" as const },
]

function SheetPanel({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <div className="flex h-60 w-48 flex-col overflow-hidden rounded-2xl border bg-popover text-left shadow-xl">
      <div className="space-y-0.5 border-b p-2.5">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs">{description}</p>
      </div>
      <div className="flex-1 space-y-1 p-2">{children}</div>
    </div>
  )
}

export function SheetDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Sheet"
      title="Sheets"
      description="A sheet slides a panel in from an edge to hold secondary content or tasks."
      preview={
        <Sheet>
          <SheetTrigger render={<Button>Open sheet</Button>} />
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet title</SheetTitle>
              <SheetDescription>
                A short description of the sheet content.
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Direction">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {SIDES.map((item) => (
                  <DocTile key={item.label} label={item.label}>
                    <Sheet>
                      <SheetTrigger
                        render={<Button variant="outline">{item.label}</Button>}
                      />
                      <SheetContent side={item.side}>
                        <SheetHeader>
                          <SheetTitle>{item.label} sheet</SheetTitle>
                          <SheetDescription>
                            Slides in from the {item.label.toLowerCase()}.
                          </SheetDescription>
                        </SheetHeader>
                      </SheetContent>
                    </Sheet>
                  </DocTile>
                ))}
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With footer">
                  <Sheet>
                    <SheetTrigger
                      render={<Button variant="outline">With footer</Button>}
                    />
                    <SheetContent>
                      <SheetHeader>
                        <SheetTitle>Sheet title</SheetTitle>
                        <SheetDescription>
                          Confirm or dismiss the change.
                        </SheetDescription>
                      </SheetHeader>
                      <SheetFooter>
                        <Button>Save changes</Button>
                        <SheetClose
                          render={<Button variant="outline">Cancel</Button>}
                        />
                      </SheetFooter>
                    </SheetContent>
                  </Sheet>
                </DocTile>
                <DocTile label="Form">
                  <Sheet>
                    <SheetTrigger
                      render={<Button variant="outline">Form</Button>}
                    />
                    <SheetContent>
                      <SheetHeader>
                        <SheetTitle>Edit profile</SheetTitle>
                        <SheetDescription>
                          Changes are visible to your team.
                        </SheetDescription>
                      </SheetHeader>
                      <div className="space-y-4 p-6 pt-0">
                        <div className="space-y-2">
                          <Label htmlFor="sheet-name">Name</Label>
                          <Input id="sheet-name" placeholder="Ada Lovelace" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sheet-role">Role</Label>
                          <Input id="sheet-role" placeholder="Design lead" />
                        </div>
                      </div>
                      <SheetFooter>
                        <Button>Save</Button>
                        <SheetClose
                          render={<Button variant="outline">Cancel</Button>}
                        />
                      </SheetFooter>
                    </SheetContent>
                  </Sheet>
                </DocTile>
                <DocTile label="Navigation">
                  <Sheet>
                    <SheetTrigger
                      render={<Button variant="outline">Navigation</Button>}
                    />
                    <SheetContent side="left">
                      <SheetHeader>
                        <SheetTitle>Menu</SheetTitle>
                        <SheetDescription>Jump to a section.</SheetDescription>
                      </SheetHeader>
                      <div className="space-y-1 p-3">
                        {[
                          { label: "Home", icon: Home },
                          { label: "Projects", icon: FileText },
                          { label: "Activity", icon: Bell },
                          { label: "Settings", icon: Settings },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-foreground"
                          >
                            <item.icon className="size-4" />
                            {item.label}
                          </div>
                        ))}
                      </div>
                    </SheetContent>
                  </Sheet>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open right">
                  <SheetPanel title="Menu" description="Jump to a section.">
                    {[
                      { label: "Home", icon: Home },
                      { label: "Projects", icon: FileText },
                      { label: "Activity", icon: Bell },
                      { label: "Settings", icon: Settings },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-medium text-foreground"
                      >
                        <item.icon className="size-4" />
                        {item.label}
                      </div>
                    ))}
                  </SheetPanel>
                </DocTile>
                <DocTile label="Open form">
                  <SheetPanel
                    title="Edit profile"
                    description="Visible to your team."
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs">Name</p>
                      <div className="rounded-xl border bg-background px-3 py-1 text-sm">
                        Ada Lovelace
                      </div>
                      <p className="text-xs">Role</p>
                      <div className="rounded-xl border bg-background px-3 py-1 text-sm">
                        Design lead
                      </div>
                      <Button size="sm" className="mt-1 w-full">
                        Save
                      </Button>
                    </div>
                  </SheetPanel>
                </DocTile>
                <DocTile label="Open confirm">
                  <SheetPanel
                    title="Delete project?"
                    description="This cannot be undone."
                  >
                    <div className="flex flex-col items-center gap-2 p-2 text-center">
                      <div className="flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                        <Trash2 className="size-5" />
                      </div>
                      <p className="text-xs">
                        All files and comments will be removed.
                      </p>
                      <div className="mt-1 flex w-full gap-2">
                        <Button
                          size="sm"
                          variant="destructive"
                          className="flex-1"
                        >
                          Delete
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </SheetPanel>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-5 shadow-lg">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-muted">
                    <User className="size-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-foreground">
                      Profile
                    </p>
                    <p className="text-xs">ada@example.com</p>
                  </div>
                </div>
                <Sheet>
                  <SheetTrigger
                    render={
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    }
                  />
                  <SheetContent>
                    <SheetHeader>
                      <SheetTitle>Edit profile</SheetTitle>
                      <SheetDescription>
                        Changes are visible to your team.
                      </SheetDescription>
                    </SheetHeader>
                    <div className="space-y-4 p-6 pt-0">
                      <div className="space-y-2">
                        <Label htmlFor="example-name">Name</Label>
                        <Input id="example-name" defaultValue="Ada Lovelace" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="example-email">Email</Label>
                        <Input
                          id="example-email"
                          type="email"
                          defaultValue="ada@example.com"
                        />
                      </div>
                    </div>
                    <SheetFooter>
                      <Button>Save changes</Button>
                      <SheetClose
                        render={<Button variant="outline">Cancel</Button>}
                      />
                    </SheetFooter>
                  </SheetContent>
                </Sheet>
              </div>
              <Separator className="my-4" />
              <SheetPanel
                title="Edit profile"
                description="Changes are visible to your team."
              >
                <div className="space-y-2 p-1">
                  <p className="text-xs">Name</p>
                  <div className="rounded-xl border bg-background px-3 py-1.5 text-sm">
                    Ada Lovelace
                  </div>
                  <Button size="sm" className="mt-2 w-full">
                    Save changes
                  </Button>
                </div>
              </SheetPanel>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Width",
                values: ["75%", "384px max (sm)"],
              },
              {
                label: "Sides",
                values: ["Top", "Right", "Bottom", "Left"],
              },
              {
                label: "Composition",
                values: ["Header", "Title", "Description", "Footer", "Close"],
              },
              {
                label: "Overlay",
                values: ["black/30", "Backdrop blur"],
              },
              {
                label: "State",
                values: ["Closed", "Open"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
