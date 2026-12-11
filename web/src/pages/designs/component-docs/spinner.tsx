import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import type { Design } from "@/store/use-design"
import { Check, CloudUpload, RefreshCw } from "lucide-react"

export function SpinnerDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Spinner"
      title="Spinners"
      description="A spinner signals that a task is running and the interface is still working."
      preview={<Spinner className="size-8" />}
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Sizes">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Small">
                  <Spinner className="size-3.5" />
                </DocTile>
                <DocTile label="Default">
                  <Spinner />
                </DocTile>
                <DocTile label="Medium">
                  <Spinner className="size-6" />
                </DocTile>
                <DocTile label="Large">
                  <Spinner className="size-8" />
                </DocTile>
                <DocTile label="Extra large">
                  <Spinner className="size-12" />
                </DocTile>
                <DocTile label="With label">
                  <div className="flex items-center gap-2.5">
                    <Spinner />
                    <p className="text-sm font-medium text-foreground">
                      Loading
                    </p>
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Usage">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="In a button">
                  <Button disabled>
                    <Spinner />
                    Saving
                  </Button>
                </DocTile>
                <DocTile label="In a secondary button">
                  <Button variant="outline" disabled>
                    <Spinner />
                    Syncing
                  </Button>
                </DocTile>
                <DocTile label="Icon button">
                  <Button size="icon" variant="outline" aria-label="Refresh">
                    <Spinner />
                  </Button>
                </DocTile>
                <DocTile label="Inline">
                  <p className="flex items-center gap-2 text-sm">
                    <Spinner className="size-3.5" />
                    Checking for updates
                  </p>
                </DocTile>
                <DocTile label="Accent">
                  <Spinner className="size-6 text-primary" />
                </DocTile>
                <DocTile label="Block">
                  <div className="flex w-full flex-col items-center gap-3 rounded-2xl border py-6">
                    <Spinner className="size-6" />
                    <p className="text-xs">Loading workspace</p>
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
                <div className="flex size-10 items-center justify-center rounded-2xl bg-muted">
                  <CloudUpload className="size-5" />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-sm font-medium text-foreground">
                    Uploading assets
                  </p>
                  <p className="text-xs">12 of 18 files finished.</p>
                </div>
                <Spinner className="size-4" />
              </div>
              <Separator className="my-4" />
              <div className="space-y-3">
                {[
                  { name: "Brand kit.zip", done: true },
                  { name: "Q3 report.pdf", done: true },
                  { name: "Roadmap.fig", done: false },
                ].map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center justify-between gap-3"
                  >
                    <p className="truncate text-sm">{file.name}</p>
                    {file.done ? (
                      <span className="flex items-center gap-1.5 text-xs text-emerald-600">
                        <Check className="size-3.5" />
                        Done
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs">
                        <Spinner className="size-3" />
                        Uploading
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-xs">
                  <RefreshCw className="size-3.5" />
                  You can leave this page.
                </p>
                <Button size="sm" variant="outline">
                  Cancel
                </Button>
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
                values: ["16px default", "Custom via className"],
              },
              {
                label: "Animation",
                values: ["animate-spin", "Linear, infinite"],
              },
              {
                label: "Color",
                values: ["currentColor"],
              },
              {
                label: "Accessibility",
                values: ["role=status", "aria-label=Loading"],
              },
              {
                label: "Usage",
                values: ["Button", "Inline", "Block", "Icon"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
