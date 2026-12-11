import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import type { Design } from "@/store/use-design"
import { ChevronDown } from "lucide-react"

export function CollapsibleDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Collapsible"
      title="Collapsibles"
      description="A collapsible hides secondary content until the user asks for it."
      preview={
        <Collapsible className="w-full">
          <CollapsibleTrigger
            render={
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-between"
              >
                Details <ChevronDown />
              </Button>
            }
          />
          <CollapsibleContent className="pt-2">
            <p className="text-sm">Hidden content revealed on demand.</p>
          </CollapsibleContent>
        </Collapsible>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Closed">
                  <Collapsible className="w-full">
                    <CollapsibleTrigger
                      render={
                        <Button variant="outline" size="sm" className="w-full">
                          Show details
                        </Button>
                      }
                    />
                    <CollapsibleContent className="pt-2">
                      <p className="text-sm">Hidden content.</p>
                    </CollapsibleContent>
                  </Collapsible>
                </DocTile>
                <DocTile label="Open">
                  <Collapsible defaultOpen className="w-full">
                    <CollapsibleTrigger
                      render={
                        <Button variant="outline" size="sm" className="w-full">
                          Hide details
                        </Button>
                      }
                    />
                    <CollapsibleContent className="pt-2">
                      <p className="text-sm">Visible content.</p>
                    </CollapsibleContent>
                  </Collapsible>
                </DocTile>
                <DocTile label="Disabled">
                  <Collapsible disabled className="w-full">
                    <CollapsibleTrigger
                      render={
                        <Button variant="outline" size="sm" className="w-full">
                          Unavailable
                        </Button>
                      }
                    />
                    <CollapsibleContent className="pt-2">
                      <p className="text-sm">Hidden content.</p>
                    </CollapsibleContent>
                  </Collapsible>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Triggers">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Button">
                  <Collapsible className="w-full">
                    <CollapsibleTrigger
                      render={
                        <Button size="sm" className="w-full">
                          Toggle content
                        </Button>
                      }
                    />
                    <CollapsibleContent className="pt-2">
                      <p className="text-sm">Hidden content.</p>
                    </CollapsibleContent>
                  </Collapsible>
                </DocTile>
                <DocTile label="Row">
                  <Collapsible className="w-full">
                    <CollapsibleTrigger className="flex w-full items-center justify-between rounded-xl border p-3 text-sm font-medium">
                      Shipping details <ChevronDown className="size-4" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="px-3 pt-2">
                      <p className="text-sm">Ships in 2–3 business days.</p>
                    </CollapsibleContent>
                  </Collapsible>
                </DocTile>
                <DocTile label="With icon">
                  <Collapsible className="w-full">
                    <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-xl border p-3 text-sm font-medium">
                      <ChevronDown className="size-4" />
                      More information
                    </CollapsibleTrigger>
                    <CollapsibleContent className="px-3 pt-2">
                      <p className="text-sm">Additional details.</p>
                    </CollapsibleContent>
                  </Collapsible>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-6 shadow-xl">
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex w-full items-center justify-between">
                  <div className="space-y-0.5 text-left">
                    <p className="text-sm font-medium text-foreground">
                      Notification settings
                    </p>
                    <p className="text-xs">Manage how we reach you.</p>
                  </div>
                  <ChevronDown className="size-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-4 pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-foreground">
                        Email
                      </p>
                      <p className="text-xs">Product and account updates.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-foreground">
                        Push notifications
                      </p>
                      <p className="text-xs">Alerts on this device.</p>
                    </div>
                    <Switch />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "States",
                values: ["Closed", "Open", "Disabled"],
              },
              {
                label: "Triggers",
                values: ["Button", "Row", "With icon"],
              },
              {
                label: "Content",
                values: ["Text", "Settings rows", "Nested content"],
              },
              {
                label: "Animation",
                values: ["Height transition"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
