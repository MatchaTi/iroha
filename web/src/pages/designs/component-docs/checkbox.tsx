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
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"

export function CheckboxDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Checkbox"
      title="Checkboxes"
      description="A checkbox lets the user select one or more independent options."
      preview={
        <div className="flex items-center gap-2">
          <Checkbox id="checkbox-preview" defaultChecked />
          <Label htmlFor="checkbox-preview">Accept terms</Label>
        </div>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Unchecked">
                  <div className="flex items-center gap-2">
                    <Checkbox id="checkbox-unchecked" />
                    <Label htmlFor="checkbox-unchecked">Unchecked</Label>
                  </div>
                </DocTile>
                <DocTile label="Checked">
                  <div className="flex items-center gap-2">
                    <Checkbox id="checkbox-checked" defaultChecked />
                    <Label htmlFor="checkbox-checked">Checked</Label>
                  </div>
                </DocTile>
                <DocTile label="Indeterminate">
                  <div className="flex items-center gap-2">
                    <Checkbox id="checkbox-indeterminate" indeterminate />
                    <Label htmlFor="checkbox-indeterminate">Partial</Label>
                  </div>
                </DocTile>
                <DocTile label="Disabled">
                  <div className="flex items-center gap-2">
                    <Checkbox id="checkbox-disabled" disabled />
                    <Label htmlFor="checkbox-disabled">Disabled</Label>
                  </div>
                </DocTile>
                <DocTile label="Invalid">
                  <div className="flex items-center gap-2">
                    <Checkbox id="checkbox-invalid" aria-invalid />
                    <Label htmlFor="checkbox-invalid">Required</Label>
                  </div>
                </DocTile>
                <DocTile label="Without label">
                  <Checkbox aria-label="Select row" defaultChecked />
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With description">
                  <div className="flex items-start gap-2">
                    <Checkbox id="checkbox-description" defaultChecked />
                    <div className="space-y-0.5">
                      <Label htmlFor="checkbox-description">Email me</Label>
                      <p className="text-xs">Product updates and releases.</p>
                    </div>
                  </div>
                </DocTile>
                <DocTile label="List">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox id="checkbox-list-1" defaultChecked />
                      <Label htmlFor="checkbox-list-1">Design</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="checkbox-list-2" defaultChecked />
                      <Label htmlFor="checkbox-list-2">Engineering</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox id="checkbox-list-3" />
                      <Label htmlFor="checkbox-list-3">Marketing</Label>
                    </div>
                  </div>
                </DocTile>
                <DocTile label="Select all">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox id="checkbox-all" indeterminate />
                      <Label htmlFor="checkbox-all">Select all</Label>
                    </div>
                    <Separator />
                    <div className="flex items-center gap-2">
                      <Checkbox id="checkbox-child" defaultChecked />
                      <Label htmlFor="checkbox-child">Notifications</Label>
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
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-6 shadow-xl">
              <div className="space-y-1">
                <h3 className="font-medium">Notification preferences</h3>
                <p className="text-sm">Choose what lands in your inbox.</p>
              </div>
              <Separator className="my-5" />
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Checkbox id="pref-product" defaultChecked />
                  <div className="space-y-0.5">
                    <Label htmlFor="pref-product">Product updates</Label>
                    <p className="text-xs">New features and improvements.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox id="pref-security" defaultChecked />
                  <div className="space-y-0.5">
                    <Label htmlFor="pref-security">Security alerts</Label>
                    <p className="text-xs">Sign-ins from new devices.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox id="pref-newsletter" />
                  <div className="space-y-0.5">
                    <Label htmlFor="pref-newsletter">Newsletter</Label>
                    <p className="text-xs">A monthly design digest.</p>
                  </div>
                </div>
              </div>
              <Separator className="my-5" />
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm">
                  Cancel
                </Button>
                <Button size="sm">Save changes</Button>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "States",
                values: [
                  "Unchecked",
                  "Checked",
                  "Indeterminate",
                  "Disabled",
                  "Invalid",
                ],
              },
              {
                label: "Label",
                values: ["With label", "Without label", "With description"],
              },
              {
                label: "Composition",
                values: ["List", "Select all"],
              },
              {
                label: "Size",
                values: ["Default"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
