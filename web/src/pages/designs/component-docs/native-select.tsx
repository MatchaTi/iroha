import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocMenuItem,
  DocMenuSeparator,
  DocOverlayPanel,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"

export function NativeSelectDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Native Select"
      title="Native Selects"
      description="A native select uses the platform picker while matching the design system."
      preview={
        <NativeSelect defaultValue="active" className="w-40">
          <NativeSelectOption value="active">Active</NativeSelectOption>
          <NativeSelectOption value="paused">Paused</NativeSelectOption>
          <NativeSelectOption value="archived">Archived</NativeSelectOption>
        </NativeSelect>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <NativeSelect defaultValue="" className="w-full">
                    <NativeSelectOption value="" disabled>
                      Choose a status
                    </NativeSelectOption>
                    <NativeSelectOption value="active">
                      Active
                    </NativeSelectOption>
                    <NativeSelectOption value="paused">
                      Paused
                    </NativeSelectOption>
                    <NativeSelectOption value="archived">
                      Archived
                    </NativeSelectOption>
                  </NativeSelect>
                </DocTile>
                <DocTile label="Selected">
                  <NativeSelect defaultValue="active" className="w-full">
                    <NativeSelectOption value="active">
                      Active
                    </NativeSelectOption>
                    <NativeSelectOption value="paused">
                      Paused
                    </NativeSelectOption>
                    <NativeSelectOption value="archived">
                      Archived
                    </NativeSelectOption>
                  </NativeSelect>
                </DocTile>
                <DocTile label="Small">
                  <NativeSelect
                    defaultValue="active"
                    size="sm"
                    className="w-full"
                  >
                    <NativeSelectOption value="active">
                      Active
                    </NativeSelectOption>
                    <NativeSelectOption value="paused">
                      Paused
                    </NativeSelectOption>
                  </NativeSelect>
                </DocTile>
                <DocTile label="Disabled">
                  <NativeSelect
                    defaultValue="active"
                    disabled
                    className="w-full"
                  >
                    <NativeSelectOption value="active">
                      Active
                    </NativeSelectOption>
                    <NativeSelectOption value="paused">
                      Paused
                    </NativeSelectOption>
                  </NativeSelect>
                </DocTile>
                <DocTile label="Invalid">
                  <NativeSelect defaultValue="" aria-invalid className="w-full">
                    <NativeSelectOption value="" disabled>
                      Choose a status
                    </NativeSelectOption>
                    <NativeSelectOption value="active">
                      Active
                    </NativeSelectOption>
                  </NativeSelect>
                </DocTile>
                <DocTile label="With label">
                  <div className="w-full space-y-2">
                    <Label htmlFor="native-status">Status</Label>
                    <NativeSelect
                      id="native-status"
                      defaultValue="active"
                      className="w-full"
                    >
                      <NativeSelectOption value="active">
                        Active
                      </NativeSelectOption>
                      <NativeSelectOption value="paused">
                        Paused
                      </NativeSelectOption>
                      <NativeSelectOption value="archived">
                        Archived
                      </NativeSelectOption>
                    </NativeSelect>
                  </div>
                </DocTile>
                <DocTile label="With hint">
                  <div className="w-full space-y-2">
                    <Label htmlFor="native-visibility">Visibility</Label>
                    <NativeSelect
                      id="native-visibility"
                      defaultValue="team"
                      className="w-full"
                    >
                      <NativeSelectOption value="private">
                        Private
                      </NativeSelectOption>
                      <NativeSelectOption value="team">Team</NativeSelectOption>
                      <NativeSelectOption value="public">
                        Public
                      </NativeSelectOption>
                    </NativeSelect>
                    <p className="text-xs">
                      Controls who can open the project.
                    </p>
                  </div>
                </DocTile>
                <DocTile label="With groups">
                  <NativeSelect defaultValue="design" className="w-full">
                    <NativeSelectOptGroup label="Product">
                      <NativeSelectOption value="design">
                        Design
                      </NativeSelectOption>
                      <NativeSelectOption value="engineering">
                        Engineering
                      </NativeSelectOption>
                    </NativeSelectOptGroup>
                    <NativeSelectOptGroup label="Operations">
                      <NativeSelectOption value="support">
                        Support
                      </NativeSelectOption>
                      <NativeSelectOption value="sales">
                        Sales
                      </NativeSelectOption>
                    </NativeSelectOptGroup>
                  </NativeSelect>
                </DocTile>
                <DocTile label="Full width">
                  <NativeSelect defaultValue="week" className="w-full">
                    <NativeSelectOption value="day">
                      Every day
                    </NativeSelectOption>
                    <NativeSelectOption value="week">
                      Every week
                    </NativeSelectOption>
                    <NativeSelectOption value="month">
                      Every month
                    </NativeSelectOption>
                  </NativeSelect>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open options">
                  <DocOverlayPanel className="w-44">
                    <DocMenuItem checked>Active</DocMenuItem>
                    <DocMenuItem>Paused</DocMenuItem>
                    <DocMenuItem>Archived</DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with groups">
                  <DocOverlayPanel className="w-44">
                    <p className="px-3 py-2 text-xs">Product</p>
                    <DocMenuItem checked>Design</DocMenuItem>
                    <DocMenuItem>Engineering</DocMenuItem>
                    <DocMenuSeparator />
                    <p className="px-3 py-2 text-xs">Operations</p>
                    <DocMenuItem>Support</DocMenuItem>
                    <DocMenuItem>Sales</DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with placeholder">
                  <DocOverlayPanel className="w-44">
                    <DocMenuItem>Choose a status</DocMenuItem>
                    <DocMenuSeparator />
                    <DocMenuItem>Active</DocMenuItem>
                    <DocMenuItem>Paused</DocMenuItem>
                    <DocMenuItem>Archived</DocMenuItem>
                  </DocOverlayPanel>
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
                <p className="text-sm">Choose how the project behaves.</p>
              </div>
              <div className="mt-5 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="settings-status">Status</Label>
                  <NativeSelect
                    id="settings-status"
                    defaultValue="active"
                    className="w-full"
                  >
                    <NativeSelectOption value="active">
                      Active
                    </NativeSelectOption>
                    <NativeSelectOption value="paused">
                      Paused
                    </NativeSelectOption>
                    <NativeSelectOption value="archived">
                      Archived
                    </NativeSelectOption>
                  </NativeSelect>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="settings-visibility">Visibility</Label>
                  <NativeSelect
                    id="settings-visibility"
                    defaultValue="team"
                    className="w-full"
                  >
                    <NativeSelectOption value="private">
                      Private
                    </NativeSelectOption>
                    <NativeSelectOption value="team">Team</NativeSelectOption>
                    <NativeSelectOption value="public">
                      Public
                    </NativeSelectOption>
                  </NativeSelect>
                  <p className="text-xs">Team members can always open it.</p>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Save changes</Button>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Height",
                values: ["36px", "32px (sm)"],
              },
              {
                label: "Radius",
                values: ["Full"],
              },
              {
                label: "States",
                values: ["Default", "Focus", "Disabled", "Invalid"],
              },
              {
                label: "Options",
                values: ["Option", "OptGroup", "Placeholder"],
              },
              {
                label: "Behavior",
                values: ["Native platform picker"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
