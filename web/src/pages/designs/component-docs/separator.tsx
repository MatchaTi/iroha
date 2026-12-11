import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Bold, Italic, Link2, Underline } from "lucide-react"

export function SeparatorDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Separator"
      title="Separators"
      description="A separator is a thin rule that groups or divides content."
      preview={
        <div className="w-48 space-y-2">
          <p className="text-xs">Above</p>
          <Separator />
          <p className="text-xs">Below</p>
        </div>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Orientation">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Horizontal">
                  <div className="w-full space-y-2">
                    <p className="text-xs">Section one</p>
                    <Separator />
                    <p className="text-xs">Section two</p>
                  </div>
                </DocTile>
                <DocTile label="Vertical">
                  <div className="flex h-16 items-center gap-3">
                    <p className="text-xs">Draft</p>
                    <Separator orientation="vertical" />
                    <p className="text-xs">Saved</p>
                    <Separator orientation="vertical" />
                    <p className="text-xs">Synced</p>
                  </div>
                </DocTile>
                <DocTile label="With label">
                  <div className="flex w-full items-center gap-3">
                    <Separator className="flex-1" />
                    <p className="text-xs">OR</p>
                    <Separator className="flex-1" />
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Usage">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="List">
                  <div className="w-full divide-y">
                    {["Profile", "Billing", "Notifications"].map((item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between gap-2 py-2.5"
                      >
                        <p className="text-sm text-foreground">{item}</p>
                        <p className="text-xs">Edit</p>
                      </div>
                    ))}
                  </div>
                </DocTile>
                <DocTile label="Toolbar">
                  <div className="flex items-center gap-1 rounded-2xl border p-1">
                    <Button size="icon-sm" variant="ghost" aria-label="Bold">
                      <Bold />
                    </Button>
                    <Button size="icon-sm" variant="ghost" aria-label="Italic">
                      <Italic />
                    </Button>
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label="Underline"
                    >
                      <Underline />
                    </Button>
                    <Separator orientation="vertical" className="mx-1 h-5" />
                    <Button size="icon-sm" variant="ghost" aria-label="Link">
                      <Link2 />
                    </Button>
                  </div>
                </DocTile>
                <DocTile label="Metadata">
                  <div className="w-full space-y-2">
                    <div className="flex items-center gap-3">
                      <Avatar size="sm">
                        <AvatarFallback>AL</AvatarFallback>
                      </Avatar>
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-foreground">
                          Ada Lovelace
                        </p>
                        <p className="text-xs">Design lead</p>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span>Joined 2021</span>
                      <Badge variant="secondary">Pro</Badge>
                    </div>
                  </div>
                </DocTile>
                <DocTile label="Menu">
                  <div className="w-full space-y-1">
                    <p className="rounded-xl px-3 py-1.5 text-sm text-foreground">
                      Copy
                    </p>
                    <p className="rounded-xl px-3 py-1.5 text-sm text-foreground">
                      Paste
                    </p>
                    <Separator />
                    <p className="rounded-xl px-3 py-1.5 text-sm text-destructive">
                      Delete
                    </p>
                  </div>
                </DocTile>
                <DocTile label="Form sections">
                  <div className="w-full space-y-2">
                    <p className="text-xs">Account</p>
                    <div className="h-7 rounded-xl bg-input/50" />
                    <Separator />
                    <p className="text-xs">Security</p>
                    <div className="h-7 rounded-xl bg-input/50" />
                  </div>
                </DocTile>
                <DocTile label="Stacked">
                  <div className="w-full space-y-2">
                    {[1, 2, 3].map((row) => (
                      <div key={row}>
                        <div className="h-5 rounded-xl bg-muted" />
                        {row < 3 ? <Separator className="my-2" /> : null}
                      </div>
                    ))}
                  </div>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-5 shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>AL</AvatarFallback>
                  </Avatar>
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-foreground">
                      Ada Lovelace
                    </p>
                    <p className="text-xs">ada@example.com</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  Edit
                </Button>
              </div>
              <Separator className="my-4" />
              <div className="space-y-3">
                {[
                  { label: "Plan", value: "Pro" },
                  { label: "Seats", value: "8 of 10" },
                  { label: "Renews", value: "1 Oct 2026" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4"
                  >
                    <p className="text-sm">{row.label}</p>
                    <p className="text-sm font-medium text-foreground">
                      {row.value}
                    </p>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm">Notifications</p>
                <Badge>On</Badge>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Thickness",
                values: ["1px"],
              },
              {
                label: "Orientation",
                values: ["Horizontal", "Vertical"],
              },
              {
                label: "Color",
                values: ["bg-border"],
              },
              {
                label: "Behavior",
                values: ["Decorative", "Semantic role"],
              },
              {
                label: "Usage",
                values: ["List", "Toolbar", "Form", "Metadata", "Menu"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
