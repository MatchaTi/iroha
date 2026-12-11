import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Design } from "@/store/use-design"
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Grid2x2,
  Italic,
  List,
  Rows3,
  Underline,
} from "lucide-react"

function IconGroup({
  size,
  disabled,
}: {
  size?: "sm" | "default" | "lg"
  disabled?: boolean
}) {
  return (
    <ToggleGroup
      defaultValue={["bold"]}
      multiple
      size={size}
      disabled={disabled}
    >
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Bold />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Italic />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Underline />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

export function ToggleGroupDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Toggle Group"
      title="Toggle Groups"
      description="A toggle group keeps related toggle buttons together and shares one selection state."
      preview={
        <ToggleGroup defaultValue={["left"]} spacing={1}>
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeft />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenter />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRight />
          </ToggleGroupItem>
        </ToggleGroup>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Variants">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <ToggleGroup defaultValue={["center"]}>
                    <ToggleGroupItem value="left" aria-label="Align left">
                      <AlignLeft />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="center" aria-label="Align center">
                      <AlignCenter />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="right" aria-label="Align right">
                      <AlignRight />
                    </ToggleGroupItem>
                  </ToggleGroup>
                </DocTile>
                <DocTile label="Outline">
                  <ToggleGroup
                    variant="outline"
                    defaultValue={["bold"]}
                    multiple
                  >
                    <ToggleGroupItem value="bold" aria-label="Bold">
                      <Bold />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="italic" aria-label="Italic">
                      <Italic />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="underline" aria-label="Underline">
                      <Underline />
                    </ToggleGroupItem>
                  </ToggleGroup>
                </DocTile>
                <DocTile label="Segmented">
                  <ToggleGroup
                    variant="outline"
                    defaultValue={["grid"]}
                    spacing={0}
                  >
                    <ToggleGroupItem value="grid" aria-label="Grid">
                      <Grid2x2 />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="list" aria-label="List">
                      <List />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="rows" aria-label="Rows">
                      <Rows3 />
                    </ToggleGroupItem>
                  </ToggleGroup>
                </DocTile>
                <DocTile label="With text">
                  <ToggleGroup defaultValue={["week"]} variant="outline">
                    <ToggleGroupItem value="day">Day</ToggleGroupItem>
                    <ToggleGroupItem value="week">Week</ToggleGroupItem>
                    <ToggleGroupItem value="month">Month</ToggleGroupItem>
                  </ToggleGroup>
                </DocTile>
                <DocTile label="Multiple">
                  <IconGroup />
                </DocTile>
                <DocTile label="Vertical">
                  <ToggleGroup
                    orientation="vertical"
                    defaultValue={["grid"]}
                    spacing={1}
                  >
                    <ToggleGroupItem value="grid">
                      <Grid2x2 />
                      Grid
                    </ToggleGroupItem>
                    <ToggleGroupItem value="list">
                      <List />
                      List
                    </ToggleGroupItem>
                  </ToggleGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Small">
                  <IconGroup size="sm" />
                </DocTile>
                <DocTile label="Default size">
                  <IconGroup />
                </DocTile>
                <DocTile label="Large">
                  <IconGroup size="lg" />
                </DocTile>
                <DocTile label="Disabled off">
                  <ToggleGroup defaultValue={["left"]} disabled>
                    <ToggleGroupItem value="left" aria-label="Align left">
                      <AlignLeft />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="center" aria-label="Align center">
                      <AlignCenter />
                    </ToggleGroupItem>
                  </ToggleGroup>
                </DocTile>
                <DocTile label="No selection">
                  <ToggleGroup spacing={1}>
                    <ToggleGroupItem value="left" aria-label="Align left">
                      <AlignLeft />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="center" aria-label="Align center">
                      <AlignCenter />
                    </ToggleGroupItem>
                    <ToggleGroupItem value="right" aria-label="Align right">
                      <AlignRight />
                    </ToggleGroupItem>
                  </ToggleGroup>
                </DocTile>
                <DocTile label="Spacing">
                  <div className="space-y-2">
                    <ToggleGroup defaultValue={["grid"]} spacing={0}>
                      <ToggleGroupItem value="grid" aria-label="Grid">
                        <Grid2x2 />
                      </ToggleGroupItem>
                      <ToggleGroupItem value="list" aria-label="List">
                        <List />
                      </ToggleGroupItem>
                    </ToggleGroup>
                    <ToggleGroup defaultValue={["grid"]} spacing={2}>
                      <ToggleGroupItem value="grid" aria-label="Grid">
                        <Grid2x2 />
                      </ToggleGroupItem>
                      <ToggleGroupItem value="list" aria-label="List">
                        <List />
                      </ToggleGroupItem>
                    </ToggleGroup>
                  </div>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-lg rounded-3xl bg-background p-6 shadow-lg">
              <div className="space-y-1">
                <h3 className="font-medium">Text editor</h3>
                <p className="text-sm">Format the selected paragraph.</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <ToggleGroup defaultValue={["bold"]} multiple size="sm">
                  <ToggleGroupItem value="bold" aria-label="Bold">
                    <Bold />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="italic" aria-label="Italic">
                    <Italic />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="underline" aria-label="Underline">
                    <Underline />
                  </ToggleGroupItem>
                </ToggleGroup>
                <Separator orientation="vertical" className="h-5" />
                <ToggleGroup
                  defaultValue={["left"]}
                  variant="outline"
                  spacing={0}
                  size="sm"
                >
                  <ToggleGroupItem value="left" aria-label="Align left">
                    <AlignLeft />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="center" aria-label="Align center">
                    <AlignCenter />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="right" aria-label="Align right">
                    <AlignRight />
                  </ToggleGroupItem>
                </ToggleGroup>
                <ToggleGroup
                  defaultValue={["grid"]}
                  variant="outline"
                  spacing={0}
                  size="sm"
                >
                  <ToggleGroupItem value="grid" aria-label="Grid">
                    <Grid2x2 />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="list" aria-label="List">
                    <List />
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
              <div className="mt-4 rounded-2xl border p-4">
                <p className="text-sm font-medium text-foreground">
                  Typography rules
                </p>
                <p className="mt-1 text-sm">
                  Use one type family per surface, keep body text at 14–16px,
                  and let line height grow with the measure.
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
                values: ["3xl items", "3xl joined group"],
              },
              {
                label: "Spacing",
                values: ["0", "1", "2"],
              },
              {
                label: "Orientation",
                values: ["Horizontal", "Vertical"],
              },
              {
                label: "Selection",
                values: ["Single", "Multiple"],
              },
              {
                label: "States",
                values: ["Off", "On", "Disabled", "Focus"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
