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
import type { Design } from "@/store/use-design"
import { Check, Clock, Plus, X } from "lucide-react"

export function BadgeDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Badge"
      title="Badges"
      description="A badge labels an item with a short status, count, or category."
      preview={<Badge>Badge</Badge>}
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Variants">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Primary">
                  <Badge>Badge</Badge>
                </DocTile>
                <DocTile label="Secondary">
                  <Badge variant="secondary">Badge</Badge>
                </DocTile>
                <DocTile label="Destructive">
                  <Badge variant="destructive">Badge</Badge>
                </DocTile>
                <DocTile label="Outline">
                  <Badge variant="outline">Badge</Badge>
                </DocTile>
                <DocTile label="Ghost">
                  <Badge variant="ghost">Badge</Badge>
                </DocTile>
                <DocTile label="Link">
                  <Badge variant="link">Badge</Badge>
                </DocTile>
                <DocTile label="Success">
                  <Badge variant="success">Badge</Badge>
                </DocTile>
                <DocTile label="Info">
                  <Badge variant="info">Badge</Badge>
                </DocTile>
                <DocTile label="Warning">
                  <Badge variant="warning">Badge</Badge>
                </DocTile>
                <DocTile label="Error">
                  <Badge variant="error">Badge</Badge>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Content">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Text">
                  <Badge>Badge</Badge>
                </DocTile>
                <DocTile label="Icon + text">
                  <Badge>
                    <Plus data-icon="inline-start" />
                    Add
                  </Badge>
                </DocTile>
                <DocTile label="Icon only">
                  <Badge className="px-1.5" aria-label="Add">
                    <Plus />
                  </Badge>
                </DocTile>
                <DocTile label="Count">
                  <Badge variant="secondary">12</Badge>
                </DocTile>
                <DocTile label="Dot">
                  <Badge variant="outline">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    Active
                  </Badge>
                </DocTile>
                <DocTile label="Status">
                  <div className="flex flex-wrap justify-center gap-2">
                    <Badge variant="info">
                      <Clock />
                      Pending
                    </Badge>
                    <Badge variant="success">
                      <Check />
                      Done
                    </Badge>
                    <Badge variant="error">
                      <X />
                      Failed
                    </Badge>
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Interactions">
              <div className="space-y-4">
                <p className="text-sm font-medium">States</p>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <DocTile label="Static">
                    <Badge>Badge</Badge>
                  </DocTile>
                  <DocTile label="Hoverable">
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-muted"
                    >
                      Badge
                    </Badge>
                  </DocTile>
                  <DocTile label="On surface">
                    <div className="flex size-full items-center justify-center rounded-xl bg-primary">
                      <Badge variant="secondary">New</Badge>
                    </div>
                  </DocTile>
                </div>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-lg space-y-4">
              <h3 className="text-lg font-medium">Release history</h3>
              <div className="divide-y rounded-3xl bg-background shadow-lg">
                {[
                  {
                    version: "v2.4.0",
                    status: "Stable",
                    variant: "success" as const,
                  },
                  {
                    version: "v2.5.0",
                    status: "Beta",
                    variant: "info" as const,
                  },
                  {
                    version: "v2.3.2",
                    status: "Deprecated",
                    variant: "warning" as const,
                  },
                  {
                    version: "v2.2.0",
                    status: "Removed",
                    variant: "error" as const,
                  },
                ].map((release) => (
                  <div
                    key={release.version}
                    className="flex items-center justify-between gap-4 p-4"
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-foreground">
                        {release.version}
                      </p>
                      <p className="text-xs">Released on December 2026</p>
                    </div>
                    <Badge variant={release.variant}>{release.status}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Variants",
                values: [
                  "Primary",
                  "Secondary",
                  "Destructive",
                  "Outline",
                  "Ghost",
                  "Link",
                  "Success",
                  "Info",
                  "Warning",
                  "Error",
                ],
              },
              {
                label: "Content",
                values: ["Text", "Icon + Text", "Icon", "Count", "Dot"],
              },
              {
                label: "State",
                values: ["Static", "Hoverable"],
              },
              {
                label: "Shape",
                values: ["Pill"],
              },
              {
                label: "Size",
                values: ["Default", "Icon"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
