import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Separator } from "@/components/ui/separator"
import { Toggle } from "@/components/ui/toggle"
import type { Design } from "@/store/use-design"
import { Bold, Italic, List, Underline } from "lucide-react"

export function ToggleDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Toggle"
      title="Toggles"
      description="A toggle is a two-state button that stays pressed until the user presses it again."
      preview={
        <Toggle defaultPressed aria-label="Bold">
          <Bold />
        </Toggle>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Off">
                  <Toggle aria-label="Bold">
                    <Bold />
                  </Toggle>
                </DocTile>
                <DocTile label="On">
                  <Toggle defaultPressed aria-label="Bold">
                    <Bold />
                  </Toggle>
                </DocTile>
                <DocTile label="Disabled">
                  <Toggle disabled aria-label="Bold">
                    <Bold />
                  </Toggle>
                </DocTile>
                <DocTile label="Disabled and on">
                  <Toggle disabled defaultPressed aria-label="Bold">
                    <Bold />
                  </Toggle>
                </DocTile>
                <DocTile label="Invalid">
                  <Toggle aria-invalid aria-label="Bold">
                    <Bold />
                  </Toggle>
                </DocTile>
                <DocTile label="With text">
                  <Toggle defaultPressed>Following</Toggle>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Variants">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Outline off">
                  <Toggle variant="outline">
                    <Italic />
                    Italic
                  </Toggle>
                </DocTile>
                <DocTile label="Outline on">
                  <Toggle variant="outline" defaultPressed>
                    <Bold />
                    Bold
                  </Toggle>
                </DocTile>
                <DocTile label="Icon with label">
                  <Toggle>
                    <Underline />
                    Underline
                  </Toggle>
                </DocTile>
                <DocTile label="Small">
                  <Toggle size="sm" defaultPressed aria-label="Bold">
                    <Bold />
                  </Toggle>
                </DocTile>
                <DocTile label="Default size">
                  <Toggle defaultPressed aria-label="Bold">
                    <Bold />
                  </Toggle>
                </DocTile>
                <DocTile label="Large">
                  <Toggle size="lg" defaultPressed aria-label="Bold">
                    <Bold />
                  </Toggle>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Usage">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Toolbar">
                  <div className="flex items-center gap-1 rounded-2xl border p-1">
                    <Toggle size="sm" defaultPressed aria-label="Bold">
                      <Bold />
                    </Toggle>
                    <Toggle size="sm" aria-label="Italic">
                      <Italic />
                    </Toggle>
                    <Toggle size="sm" aria-label="Underline">
                      <Underline />
                    </Toggle>
                    <Toggle size="sm" aria-label="List">
                      <List />
                    </Toggle>
                  </div>
                </DocTile>
                <DocTile label="Outline pair">
                  <div className="flex items-center gap-2">
                    <Toggle variant="outline" defaultPressed>
                      Grid
                    </Toggle>
                    <Toggle variant="outline">List</Toggle>
                  </div>
                </DocTile>
                <DocTile label="Follow button">
                  <Toggle variant="outline" defaultPressed>
                    Following
                  </Toggle>
                </DocTile>
                <DocTile label="Mute">
                  <Toggle aria-label="Mute">
                    <span className="text-xs">Mute</span>
                  </Toggle>
                </DocTile>
                <DocTile label="Favorite">
                  <Toggle defaultPressed aria-label="Favorite">
                    <span className="text-sm">★</span>
                    Saved
                  </Toggle>
                </DocTile>
                <DocTile label="Stacked">
                  <div className="flex flex-col items-center gap-2">
                    <Toggle defaultPressed aria-label="Bold">
                      <Bold />
                    </Toggle>
                    <p className="text-xs">Bold</p>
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
                <h3 className="font-medium">Formatting</h3>
                <p className="text-sm">Styles apply to the selected text.</p>
              </div>
              <div className="mt-4 flex items-center gap-1 rounded-2xl border p-1">
                <Toggle size="sm" defaultPressed aria-label="Bold">
                  <Bold />
                </Toggle>
                <Toggle size="sm" aria-label="Italic">
                  <Italic />
                </Toggle>
                <Toggle size="sm" aria-label="Underline">
                  <Underline />
                </Toggle>
                <Separator orientation="vertical" className="mx-1 h-5" />
                <Toggle size="sm" aria-label="Bulleted list">
                  <List />
                </Toggle>
              </div>
              <div className="mt-4 rounded-2xl border p-4">
                <p className="text-sm font-medium text-foreground">
                  Release notes
                </p>
                <p className="mt-1 text-sm">
                  Tokens now support dark values, so every component can switch
                  themes without a separate palette.
                </p>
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
                values: ["36px default", "32px small", "40px large"],
              },
              {
                label: "Radius",
                values: ["3xl"],
              },
              {
                label: "Variants",
                values: ["Default", "Outline"],
              },
              {
                label: "States",
                values: ["Off", "On", "Hover", "Focus", "Disabled", "Invalid"],
              },
              {
                label: "Behavior",
                values: ["Stays pressed", "aria-pressed"],
              },
              {
                label: "Tokens",
                values: ["bg-muted", "border-input", "ring-ring"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
