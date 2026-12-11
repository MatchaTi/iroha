import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import type { Design } from "@/store/use-design"
import { Volume2 } from "lucide-react"

export function SliderDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Slider"
      title="Sliders"
      description="A slider lets the user pick a value from a range by dragging a thumb along a track."
      preview={<Slider defaultValue={[55]} className="w-56" />}
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Values">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Empty">
                  <Slider defaultValue={[0]} className="w-full" />
                </DocTile>
                <DocTile label="Half">
                  <Slider defaultValue={[50]} className="w-full" />
                </DocTile>
                <DocTile label="Full">
                  <Slider defaultValue={[100]} className="w-full" />
                </DocTile>
                <DocTile label="Range">
                  <Slider defaultValue={[25, 70]} className="w-full" />
                </DocTile>
                <DocTile label="With steps">
                  <Slider defaultValue={[40]} step={10} className="w-full" />
                </DocTile>
                <DocTile label="Disabled">
                  <Slider defaultValue={[60]} disabled className="w-full" />
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With value">
                  <div className="w-full space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">
                        Volume
                      </p>
                      <p className="text-sm">62%</p>
                    </div>
                    <Slider defaultValue={[62]} className="w-full" />
                  </div>
                </DocTile>
                <DocTile label="With bounds">
                  <div className="w-full space-y-3">
                    <Slider
                      defaultValue={[30]}
                      min={0}
                      max={60}
                      className="w-full"
                    />
                    <div className="flex items-center justify-between text-xs">
                      <span>0 min</span>
                      <span>60 min</span>
                    </div>
                  </div>
                </DocTile>
                <DocTile label="With icon">
                  <div className="flex w-full items-center gap-3">
                    <Volume2 className="size-4 shrink-0" />
                    <Slider defaultValue={[45]} className="w-full" />
                  </div>
                </DocTile>
                <DocTile label="With marks">
                  <div className="w-full space-y-3">
                    <Slider defaultValue={[50]} step={25} className="w-full" />
                    <div className="flex items-center justify-between text-xs">
                      <span>Low</span>
                      <span>Medium</span>
                      <span>High</span>
                    </div>
                  </div>
                </DocTile>
                <DocTile label="Range with labels">
                  <div className="w-full space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm">Price range</p>
                      <p className="text-xs">$25 – $70</p>
                    </div>
                    <Slider defaultValue={[25, 70]} className="w-full" />
                  </div>
                </DocTile>
                <DocTile label="Vertical">
                  <div className="flex h-40 items-end gap-6">
                    <Slider
                      orientation="vertical"
                      defaultValue={[40]}
                      className="h-full"
                    />
                    <Slider
                      orientation="vertical"
                      defaultValue={[70]}
                      className="h-full"
                    />
                    <Slider
                      orientation="vertical"
                      defaultValue={[55]}
                      disabled
                      className="h-full"
                    />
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
                <h3 className="font-medium">Playback</h3>
                <p className="text-sm">Tune the sound for this device.</p>
              </div>
              <div className="mt-5 space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">
                      Volume
                    </p>
                    <p className="text-sm">62%</p>
                  </div>
                  <Slider defaultValue={[62]} className="w-full" />
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">
                      Bass boost
                    </p>
                    <p className="text-sm">30%</p>
                  </div>
                  <Slider defaultValue={[30]} className="w-full" />
                </div>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">
                      Crossfade
                    </p>
                    <p className="text-sm">4 s</p>
                  </div>
                  <Slider
                    defaultValue={[20]}
                    min={0}
                    max={12}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Track height",
                values: ["8px"],
              },
              {
                label: "Thumb",
                values: ["24 × 16px", "Full radius"],
              },
              {
                label: "Values",
                values: ["Single", "Range", "Custom min/max", "Step"],
              },
              {
                label: "Orientation",
                values: ["Horizontal", "Vertical"],
              },
              {
                label: "States",
                values: ["Default", "Hover", "Focus", "Disabled"],
              },
              {
                label: "Tokens",
                values: ["bg-input/90", "bg-primary", "ring-ring"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
