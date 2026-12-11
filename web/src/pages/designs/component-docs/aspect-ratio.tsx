import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Play } from "lucide-react"

export function AspectRatioDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Aspect Ratio"
      title="Aspect Ratios"
      description="An aspect ratio keeps media at a consistent shape while it resizes."
      preview={
        <AspectRatio ratio={16 / 9} className="w-full rounded-xl bg-muted" />
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Ratios">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <DocTile label="1:1">
                  <AspectRatio
                    ratio={1}
                    className="w-full rounded-xl bg-muted"
                  />
                </DocTile>
                <DocTile label="4:3">
                  <AspectRatio
                    ratio={4 / 3}
                    className="w-full rounded-xl bg-muted"
                  />
                </DocTile>
                <DocTile label="3:2">
                  <AspectRatio
                    ratio={3 / 2}
                    className="w-full rounded-xl bg-muted"
                  />
                </DocTile>
                <DocTile label="16:9">
                  <AspectRatio
                    ratio={16 / 9}
                    className="w-full rounded-xl bg-muted"
                  />
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Content">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Empty">
                  <AspectRatio
                    ratio={16 / 9}
                    className="w-full rounded-xl bg-muted"
                  />
                </DocTile>
                <DocTile label="Media">
                  <AspectRatio
                    ratio={16 / 9}
                    className="w-full overflow-hidden rounded-xl bg-muted"
                  >
                    <div className="flex size-full items-center justify-center">
                      <Play className="size-6" />
                    </div>
                  </AspectRatio>
                </DocTile>
                <DocTile label="With overlay">
                  <AspectRatio
                    ratio={4 / 3}
                    className="w-full overflow-hidden rounded-xl bg-muted"
                  >
                    <div className="flex size-full items-end justify-between p-3">
                      <Badge>New</Badge>
                      <span className="text-xs">4:3</span>
                    </div>
                  </AspectRatio>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto grid w-full max-w-2xl gap-6 sm:grid-cols-2">
              <div className="overflow-hidden rounded-3xl bg-background shadow-lg">
                <AspectRatio ratio={16 / 9} className="bg-muted">
                  <div className="flex size-full items-center justify-center">
                    <Play className="size-8" />
                  </div>
                </AspectRatio>
                <div className="space-y-1 p-4">
                  <h3 className="font-medium">Product tour</h3>
                  <p className="text-sm">A three minute walkthrough.</p>
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl bg-background shadow-lg">
                <AspectRatio ratio={4 / 3} className="bg-muted" />
                <div className="space-y-1 p-4">
                  <h3 className="font-medium">Cover image</h3>
                  <p className="text-sm">Cropped to a 4:3 frame.</p>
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
                label: "Ratios",
                values: ["1:1", "4:3", "3:2", "16:9"],
              },
              {
                label: "Usage",
                values: ["Image", "Video", "Embed"],
              },
              {
                label: "Content",
                values: ["Empty", "Media", "With overlay"],
              },
              {
                label: "Radius",
                values: ["Inherited from the container"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
