import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import type { Design } from "@/store/use-design"

export function SkeletonDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Skeleton"
      title="Skeletons"
      description="A skeleton holds the shape of content while it loads."
      preview={
        <div className="w-44 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Primitives">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Text lines">
                  <div className="w-full space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </DocTile>
                <DocTile label="Avatar">
                  <div className="flex w-full items-center gap-3">
                    <Skeleton className="size-10 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3.5 w-2/3" />
                      <Skeleton className="h-3 w-1/3" />
                    </div>
                  </div>
                </DocTile>
                <DocTile label="Button">
                  <div className="w-full space-y-2">
                    <Skeleton className="h-9 w-full rounded-3xl" />
                    <Skeleton className="h-9 w-2/3 rounded-3xl" />
                  </div>
                </DocTile>
                <DocTile label="Media">
                  <div className="w-full space-y-3">
                    <Skeleton className="aspect-video w-full rounded-2xl" />
                    <Skeleton className="h-3.5 w-3/4" />
                  </div>
                </DocTile>
                <DocTile label="Badge">
                  <div className="flex w-full flex-wrap gap-2">
                    <Skeleton className="h-5 w-14 rounded-full" />
                    <Skeleton className="h-5 w-20 rounded-full" />
                    <Skeleton className="h-5 w-10 rounded-full" />
                  </div>
                </DocTile>
                <DocTile label="Chart">
                  <div className="flex h-28 w-full items-end gap-2">
                    {[40, 70, 55, 90, 62, 78, 48].map((height, index) => (
                      <Skeleton
                        key={index}
                        className="flex-1 rounded-xl"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Patterns">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Card">
                  <div className="w-full space-y-3 rounded-2xl border p-3">
                    <Skeleton className="aspect-video w-full rounded-xl" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-5/6" />
                  </div>
                </DocTile>
                <DocTile label="List">
                  <div className="w-full space-y-3">
                    {[1, 2, 3].map((row) => (
                      <div key={row} className="flex items-center gap-2.5">
                        <Skeleton className="size-8 rounded-full" />
                        <div className="flex-1 space-y-1.5">
                          <Skeleton className="h-3 w-1/2" />
                          <Skeleton className="h-2.5 w-1/3" />
                        </div>
                        <Skeleton className="h-7 w-14 rounded-2xl" />
                      </div>
                    ))}
                  </div>
                </DocTile>
                <DocTile label="Table">
                  <div className="w-full space-y-2">
                    <div className="flex gap-2">
                      <Skeleton className="h-3 w-1/4" />
                      <Skeleton className="h-3 w-1/4" />
                      <Skeleton className="h-3 w-1/4" />
                      <Skeleton className="h-3 flex-1" />
                    </div>
                    <Separator />
                    {[1, 2, 3, 4].map((row) => (
                      <div key={row} className="flex gap-2 py-1">
                        <Skeleton className="h-3 w-1/4" />
                        <Skeleton className="h-3 w-1/4" />
                        <Skeleton className="h-3 w-1/4" />
                        <Skeleton className="h-3 flex-1" />
                      </div>
                    ))}
                  </div>
                </DocTile>
                <DocTile label="Form">
                  <div className="w-full space-y-3">
                    <div className="space-y-1.5">
                      <Skeleton className="h-3 w-16" />
                      <Skeleton className="h-9 w-full rounded-3xl" />
                    </div>
                    <div className="space-y-1.5">
                      <Skeleton className="h-3 w-20" />
                      <Skeleton className="h-9 w-full rounded-3xl" />
                    </div>
                    <Skeleton className="h-9 w-24 rounded-3xl" />
                  </div>
                </DocTile>
                <DocTile label="Profile">
                  <div className="w-full space-y-3">
                    <div className="flex flex-col items-center gap-2">
                      <Skeleton className="size-14 rounded-full" />
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-5/6" />
                  </div>
                </DocTile>
                <DocTile label="Message">
                  <div className="w-full space-y-3">
                    <div className="flex gap-2">
                      <Skeleton className="size-7 rounded-full" />
                      <div className="flex-1 space-y-1.5">
                        <Skeleton className="h-3 w-1/3" />
                        <Skeleton className="h-3 w-full" />
                        <Skeleton className="h-3 w-2/3" />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <div className="w-2/3 space-y-1.5">
                        <Skeleton className="ml-auto h-3 w-1/3" />
                        <Skeleton className="h-3 w-full" />
                      </div>
                      <Skeleton className="size-7 rounded-full" />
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
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-5 shadow-lg">
              <div className="flex items-center gap-3">
                <Skeleton className="size-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3.5 w-1/3" />
                  <Skeleton className="h-3 w-1/5" />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
              </div>
              <Skeleton className="mt-4 aspect-video w-full rounded-2xl" />
              <div className="mt-4 flex items-center gap-2">
                <Skeleton className="h-8 w-20 rounded-3xl" />
                <Skeleton className="h-8 w-20 rounded-3xl" />
                <Skeleton className="ml-auto h-8 w-8 rounded-full" />
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Radius",
                values: ["2xl default", "full for avatars"],
              },
              {
                label: "Animation",
                values: ["animate-pulse"],
              },
              {
                label: "Color",
                values: ["bg-muted"],
              },
              {
                label: "Usage",
                values: ["Text", "Avatar", "Card", "Table", "Chart"],
              },
              {
                label: "Rule",
                values: ["Mirror the final layout"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
