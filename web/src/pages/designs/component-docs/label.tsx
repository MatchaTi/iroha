import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Info, Mail, Sparkles } from "lucide-react"

export function LabelDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Label"
      title="Labels"
      description="A label names a form control and can carry hints, icons and required markers."
      preview={
        <div className="w-full max-w-xs space-y-2">
          <Label htmlFor="preview-email">Email</Label>
          <Input id="preview-email" placeholder="ada@example.com" />
        </div>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <div className="w-full space-y-2">
                    <Label htmlFor="label-default">Name</Label>
                    <Input id="label-default" placeholder="Ada Lovelace" />
                  </div>
                </DocTile>
                <DocTile label="Required">
                  <div className="w-full space-y-2">
                    <Label htmlFor="label-required">
                      Email
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input id="label-required" type="email" />
                  </div>
                </DocTile>
                <DocTile label="With icon">
                  <div className="w-full space-y-2">
                    <Label htmlFor="label-icon">
                      <Mail className="size-3.5" />
                      Email
                    </Label>
                    <Input id="label-icon" type="email" />
                  </div>
                </DocTile>
                <DocTile label="With hint">
                  <div className="w-full space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Label htmlFor="label-hint">Workspace</Label>
                      <span className="text-xs">Optional</span>
                    </div>
                    <Input id="label-hint" placeholder="Iroha" />
                  </div>
                </DocTile>
                <DocTile label="With description">
                  <div className="w-full space-y-2">
                    <Label htmlFor="label-description">Display name</Label>
                    <Input id="label-description" placeholder="Ada" />
                    <p className="text-xs">Shown to everyone in your team.</p>
                  </div>
                </DocTile>
                <DocTile label="With checkbox">
                  <div className="flex items-center gap-2">
                    <Checkbox id="label-checkbox" defaultChecked />
                    <Label htmlFor="label-checkbox">Accept terms</Label>
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <div className="w-full space-y-2">
                    <Label htmlFor="state-default">Team</Label>
                    <Input id="state-default" placeholder="Design" />
                  </div>
                </DocTile>
                <DocTile label="Disabled">
                  <div className="w-full space-y-2">
                    <Label htmlFor="state-disabled" className="opacity-50">
                      Team
                    </Label>
                    <Input id="state-disabled" placeholder="Design" disabled />
                  </div>
                </DocTile>
                <DocTile label="Invalid">
                  <div className="w-full space-y-2">
                    <Label htmlFor="state-invalid" className="text-destructive">
                      Email
                    </Label>
                    <Input
                      id="state-invalid"
                      defaultValue="ada@"
                      aria-invalid
                    />
                    <p className="flex items-center gap-1.5 text-xs text-destructive">
                      <Info className="size-3" />
                      Enter a valid email.
                    </p>
                  </div>
                </DocTile>
                <DocTile label="With badge">
                  <div className="w-full space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="state-badge">Plan</Label>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px]">
                        Pro
                      </span>
                    </div>
                    <Input id="state-badge" defaultValue="Team" />
                  </div>
                </DocTile>
                <DocTile label="With action">
                  <div className="w-full space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Label htmlFor="state-action">Password</Label>
                      <Button variant="link" size="xs">
                        Forgot?
                      </Button>
                    </div>
                    <Input
                      id="state-action"
                      type="password"
                      defaultValue="pass"
                    />
                  </div>
                </DocTile>
                <DocTile label="Icon only support">
                  <Label>
                    <Sparkles className="size-4" />
                    New feature
                  </Label>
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
                <h3 className="font-medium">Preferences</h3>
                <p className="text-sm">Tune how the workspace behaves.</p>
              </div>
              <div className="mt-5 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pref-name">
                    Display name
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input id="pref-name" defaultValue="Ada Lovelace" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Label htmlFor="pref-email">
                      <Mail className="size-3.5" />
                      Email
                    </Label>
                    <span className="text-xs">Private</span>
                  </div>
                  <Input
                    id="pref-email"
                    type="email"
                    defaultValue="ada@example.com"
                  />
                  <p className="text-xs">Used for sign in and receipts.</p>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <Checkbox id="pref-updates" defaultChecked />
                  <Label htmlFor="pref-updates">Send me product updates</Label>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Save</Button>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Typography",
                values: ["14px", "Medium", "Leading none"],
              },
              {
                label: "Composition",
                values: ["Icon", "Required marker", "Hint", "Badge", "Action"],
              },
              {
                label: "States",
                values: ["Default", "Disabled", "Invalid"],
              },
              {
                label: "Association",
                values: ["htmlFor", "Nested control"],
              },
              {
                label: "Tokens",
                values: ["text-sm", "font-medium", "text-destructive"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
