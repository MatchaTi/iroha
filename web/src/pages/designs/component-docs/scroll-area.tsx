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
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Bell, FileText } from "lucide-react"

const ROWS = Array.from({ length: 12 }, (_, index) => index + 1)

export function ScrollAreaDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Scroll Area"
      title="Scroll Areas"
      description="A scroll area keeps content scrollable inside a fixed frame with a custom scrollbar."
      preview={
        <ScrollArea className="h-28 w-full rounded-xl border">
          <div className="space-y-1.5 p-2">
            {ROWS.slice(0, 8).map((row) => (
              <div key={row} className="rounded-md bg-muted px-2 py-1 text-xs">
                Item {row}
              </div>
            ))}
          </div>
        </ScrollArea>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Orientation">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Vertical">
                  <ScrollArea className="h-40 w-full rounded-2xl border">
                    <div className="space-y-1.5 p-2">
                      {ROWS.map((row) => (
                        <div
                          key={row}
                          className="rounded-xl bg-muted px-3 py-1.5 text-xs"
                        >
                          Item {row}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </DocTile>
                <DocTile label="Horizontal">
                  <ScrollArea className="w-full rounded-2xl border">
                    <div className="flex w-max gap-2 p-2">
                      {Array.from({ length: 8 }).map((_, index) => (
                        <div
                          key={index}
                          className="flex h-20 w-24 shrink-0 items-center justify-center rounded-xl bg-muted text-xs"
                        >
                          Card {index + 1}
                        </div>
                      ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                  </ScrollArea>
                </DocTile>
                <DocTile label="Both axes">
                  <ScrollArea className="h-40 w-full rounded-2xl border">
                    <div className="w-[420px] space-y-1.5 p-2">
                      {ROWS.map((row) => (
                        <div
                          key={row}
                          className="flex items-center justify-between rounded-xl bg-muted px-3 py-1.5 text-xs"
                        >
                          <span>Row {row}</span>
                          <span>Wide content</span>
                        </div>
                      ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                  </ScrollArea>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Content">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="List">
                  <ScrollArea className="h-40 w-full rounded-2xl border">
                    <div className="divide-y">
                      {ROWS.slice(0, 8).map((row) => (
                        <div
                          key={row}
                          className="flex items-center gap-2.5 px-3 py-2"
                        >
                          <Avatar size="sm">
                            <AvatarFallback>{`${row}`}</AvatarFallback>
                          </Avatar>
                          <div className="space-y-0.5">
                            <p className="text-xs font-medium text-foreground">
                              Member {row}
                            </p>
                            <p className="text-[10px]">Design team</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </DocTile>
                <DocTile label="Files">
                  <ScrollArea className="h-40 w-full rounded-2xl border">
                    <div className="space-y-1.5 p-2">
                      {[
                        "Q3 report.pdf",
                        "Brand kit.zip",
                        "Roadmap.fig",
                        "Notes.md",
                        "Tokens.json",
                        "Cover.png",
                        "Specs.pdf",
                        "Exports.zip",
                      ].map((file) => (
                        <div
                          key={file}
                          className="flex items-center gap-2 rounded-xl px-2 py-1.5"
                        >
                          <FileText className="size-3.5" />
                          <p className="truncate text-xs">{file}</p>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </DocTile>
                <DocTile label="Long text">
                  <ScrollArea className="h-40 w-full rounded-2xl border">
                    <div className="space-y-2 p-3">
                      {Array.from({ length: 6 }).map((_, index) => (
                        <p key={index} className="text-xs">
                          Iroha keeps spacing, color and type in sync across
                          every product surface. This paragraph repeats to show
                          how longer content scrolls inside a fixed frame.
                        </p>
                      ))}
                    </div>
                  </ScrollArea>
                </DocTile>
                <DocTile label="Chips">
                  <ScrollArea className="w-full rounded-2xl border">
                    <div className="flex w-max gap-1.5 p-2">
                      {[
                        "Design",
                        "Engineering",
                        "Product",
                        "Research",
                        "Marketing",
                        "Support",
                        "Sales",
                      ].map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                  </ScrollArea>
                </DocTile>
                <DocTile label="Notifications">
                  <ScrollArea className="h-40 w-full rounded-2xl border">
                    <div className="space-y-1.5 p-2">
                      {ROWS.slice(0, 7).map((row) => (
                        <div
                          key={row}
                          className="flex items-start gap-2 rounded-xl px-2 py-1.5"
                        >
                          <Bell className="mt-0.5 size-3.5" />
                          <div className="space-y-0.5">
                            <p className="text-xs font-medium text-foreground">
                              Notification {row}
                            </p>
                            <p className="text-[10px]">2 minutes ago</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </DocTile>
                <DocTile label="Code block">
                  <ScrollArea className="h-40 w-full rounded-2xl border bg-muted/40">
                    <pre className="w-max p-3 text-[10px] leading-5">
                      {`const design = {
  colorPalette: { primary: "#111111" },
  typography: { sans: "Inter" },
  radius: 1,
  shadow: { y: 4, blur: 6 },
}

export function useDesign() {
  return design
}`}
                    </pre>
                    <ScrollBar orientation="horizontal" />
                  </ScrollArea>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-background shadow-lg">
              <div className="flex items-center justify-between gap-4 border-b p-4">
                <div className="space-y-0.5">
                  <h3 className="font-medium">Activity</h3>
                  <p className="text-sm">Latest changes in the project.</p>
                </div>
                <Badge variant="secondary">12</Badge>
              </div>
              <ScrollArea className="h-56">
                <div className="divide-y">
                  {[
                    "Ada renamed the project",
                    "Linus updated the color tokens",
                    "Mika added a new component",
                    "Ada exported the Figma manifest",
                    "Linus fixed the radius scale",
                    "Mika reviewed the button specs",
                    "Ada merged the docs branch",
                    "Linus published version 2.4",
                    "Mika invited two teammates",
                    "Ada archived the old palette",
                  ].map((entry, index) => (
                    <div
                      key={entry}
                      className="flex items-start gap-3 px-4 py-3"
                    >
                      <Avatar size="sm">
                        <AvatarFallback>
                          {["AL", "LN", "MK"][index % 3]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-0.5">
                        <p className="text-sm text-foreground">{entry}</p>
                        <p className="text-xs">{index + 1} hour ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Orientation",
                values: ["Vertical", "Horizontal", "Both"],
              },
              {
                label: "Sizing",
                values: ["Fixed height or width", "Content driven"],
              },
              {
                label: "Scrollbar",
                values: ["2.5px track", "Rounded thumb"],
              },
              {
                label: "Composition",
                values: ["Viewport", "Scrollbar", "Corner"],
              },
              {
                label: "Tokens",
                values: ["bg-border", "rounded-[inherit]"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
