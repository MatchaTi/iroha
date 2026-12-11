import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import type { Design } from "@/store/use-design"

export function SwitchDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Switch"
      title="Switches"
      description="A switch toggles a single setting on or off, taking effect immediately."
      preview={
        <div className="flex items-center gap-2.5">
          <Switch id="switch-preview" defaultChecked />
          <Label htmlFor="switch-preview">Enabled</Label>
        </div>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Off">
                  <div className="flex items-center gap-2.5">
                    <Switch id="switch-off" />
                    <Label htmlFor="switch-off">Off</Label>
                  </div>
                </DocTile>
                <DocTile label="On">
                  <div className="flex items-center gap-2.5">
                    <Switch id="switch-on" defaultChecked />
                    <Label htmlFor="switch-on">On</Label>
                  </div>
                </DocTile>
                <DocTile label="Small">
                  <div className="flex items-center gap-2.5">
                    <Switch id="switch-sm-off" size="sm" />
                    <Switch id="switch-sm-on" size="sm" defaultChecked />
                  </div>
                </DocTile>
                <DocTile label="Disabled off">
                  <div className="flex items-center gap-2.5">
                    <Switch id="switch-disabled-off" disabled />
                    <Label htmlFor="switch-disabled-off">Disabled</Label>
                  </div>
                </DocTile>
                <DocTile label="Disabled on">
                  <div className="flex items-center gap-2.5">
                    <Switch id="switch-disabled-on" disabled defaultChecked />
                    <Label htmlFor="switch-disabled-on">Disabled</Label>
                  </div>
                </DocTile>
                <DocTile label="Invalid">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <Switch id="switch-invalid" aria-invalid />
                      <Label
                        htmlFor="switch-invalid"
                        className="text-destructive"
                      >
                        Two-factor auth
                      </Label>
                    </div>
                    <p className="text-xs text-destructive">
                      Enable two-factor authentication.
                    </p>
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With description">
                  <div className="flex w-full items-start justify-between gap-4">
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-foreground">
                        Public profile
                      </p>
                      <p className="text-xs">Anyone can see your projects.</p>
                    </div>
                    <Switch id="switch-public" defaultChecked />
                  </div>
                </DocTile>
                <DocTile label="Settings row">
                  <div className="w-full divide-y">
                    {[
                      { label: "Analytics", on: true },
                      { label: "Personalised ads", on: false },
                    ].map((item, index) => (
                      <div
                        key={item.label}
                        className={
                          index === 0
                            ? "flex items-center justify-between gap-4 pb-2.5"
                            : "flex items-center justify-between gap-4 pt-2.5"
                        }
                      >
                        <p className="text-sm text-foreground">{item.label}</p>
                        <Switch
                          id={`switch-setting-${index}`}
                          defaultChecked={item.on}
                          size="sm"
                        />
                      </div>
                    ))}
                  </div>
                </DocTile>
                <DocTile label="With badge">
                  <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-foreground">Beta features</p>
                      <Badge variant="info">New</Badge>
                    </div>
                    <Switch id="switch-beta" />
                  </div>
                </DocTile>
                <DocTile label="Card row">
                  <div className="flex w-full items-center justify-between gap-3 rounded-2xl border px-3 py-2.5">
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-foreground">
                        Auto-save
                      </p>
                      <p className="text-xs">Every 30 seconds.</p>
                    </div>
                    <Switch id="switch-autosave" defaultChecked />
                  </div>
                </DocTile>
                <DocTile label="Stacked">
                  <div className="w-full space-y-2.5">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm text-foreground">Wi-Fi</p>
                      <Switch id="switch-stack-1" defaultChecked size="sm" />
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm text-foreground">Bluetooth</p>
                      <Switch id="switch-stack-2" size="sm" />
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm text-foreground">Airplane mode</p>
                      <Switch id="switch-stack-3" size="sm" />
                    </div>
                  </div>
                </DocTile>
                <DocTile label="Inside field">
                  <div className="w-full rounded-2xl border px-3 py-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-foreground">
                          Email digest
                        </p>
                        <p className="text-xs">Sent at 9:00 every day.</p>
                      </div>
                      <Switch id="switch-field" defaultChecked />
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
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-6 shadow-lg">
              <div className="space-y-1">
                <h3 className="font-medium">Notifications</h3>
                <p className="text-sm">Choose what we send you.</p>
              </div>
              <div className="mt-4 divide-y">
                {[
                  {
                    label: "Product updates",
                    description: "New features and improvements.",
                    on: true,
                  },
                  {
                    label: "Weekly digest",
                    description: "A summary every Monday.",
                    on: true,
                  },
                  {
                    label: "Comments",
                    description: "When someone replies to you.",
                    on: false,
                  },
                  {
                    label: "Marketing",
                    description: "Occasional offers and news.",
                    on: false,
                  },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    className={
                      index === 0
                        ? "flex items-center justify-between gap-4 pb-3"
                        : index === 3
                          ? "flex items-center justify-between gap-4 pt-3"
                          : "flex items-center justify-between gap-4 py-3"
                    }
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-foreground">
                        {item.label}
                      </p>
                      <p className="text-xs">{item.description}</p>
                    </div>
                    <Switch
                      id={`notify-switch-${index}`}
                      defaultChecked={item.on}
                    />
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
                label: "Size",
                values: ["44 × 20px default", "28 × 16px small"],
              },
              {
                label: "Thumb",
                values: ["24 × 16px", "Full radius"],
              },
              {
                label: "States",
                values: ["Off", "On", "Disabled", "Invalid"],
              },
              {
                label: "Behavior",
                values: ["Immediate", "No submit button"],
              },
              {
                label: "Tokens",
                values: ["bg-input/90", "bg-primary", "border-ring"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
