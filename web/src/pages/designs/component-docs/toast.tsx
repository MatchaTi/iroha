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
import { toast } from "@/components/ui/toast"
import type { Design } from "@/store/use-design"
import {
  CircleCheck,
  Info,
  Loader2,
  OctagonX,
  TriangleAlert,
  X,
} from "lucide-react"

type ToastType =
  "default" | "success" | "info" | "warning" | "error" | "loading"

const TOAST_ICONS = {
  success: { icon: CircleCheck, className: "text-emerald-600" },
  info: { icon: Info, className: "text-sky-600" },
  warning: { icon: TriangleAlert, className: "text-amber-600" },
  error: { icon: OctagonX, className: "text-destructive" },
  loading: { icon: Loader2, className: "animate-spin" },
} as const

function ToastPanel({
  type = "default",
  title,
  description,
  action,
}: {
  type?: ToastType
  title: string
  description?: string
  action?: string
}) {
  const meta = type === "default" ? null : TOAST_ICONS[type]

  return (
    <div className="flex w-full items-start gap-3 rounded-2xl border bg-popover p-4 text-left text-popover-foreground shadow-lg">
      {meta ? (
        <meta.icon className={`mt-0.5 size-4 shrink-0 ${meta.className}`} />
      ) : null}
      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        {description ? <p className="text-sm">{description}</p> : null}
      </div>
      {action ? (
        <Button size="xs" variant="outline" className="shrink-0">
          {action}
        </Button>
      ) : null}
      <X className="mt-0.5 size-4 shrink-0" />
    </div>
  )
}

export function ToastDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Toast"
      title="Toasts"
      description="A toast briefly confirms an action or reports a result without blocking the page."
      preview={
        <div className="w-full">
          <ToastPanel type="success" title="Changes published" />
        </div>
      }
      previewClassName="h-40 w-full max-w-xs p-4"
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <ToastPanel
                    title="Draft saved"
                    description="All changes are stored locally."
                  />
                </DocTile>
                <DocTile label="Success">
                  <ToastPanel
                    type="success"
                    title="Changes published"
                    description="Your design is live."
                  />
                </DocTile>
                <DocTile label="Info">
                  <ToastPanel
                    type="info"
                    title="Update available"
                    description="Reload to get the latest."
                  />
                </DocTile>
                <DocTile label="Warning">
                  <ToastPanel
                    type="warning"
                    title="Storage almost full"
                    description="92% of your quota is used."
                  />
                </DocTile>
                <DocTile label="Error">
                  <ToastPanel
                    type="error"
                    title="Upload failed"
                    description="The file exceeds 50 MB."
                  />
                </DocTile>
                <DocTile label="Loading">
                  <ToastPanel
                    type="loading"
                    title="Exporting design"
                    description="This usually takes a moment."
                  />
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With action">
                  <ToastPanel
                    title="Message archived"
                    description="Moved out of your inbox."
                    action="Undo"
                  />
                </DocTile>
                <DocTile label="Title only">
                  <ToastPanel type="success" title="Copied to clipboard" />
                </DocTile>
                <DocTile label="Description">
                  <ToastPanel
                    type="info"
                    title="Sync paused"
                    description="Resume from the toolbar."
                  />
                </DocTile>
                <DocTile label="With action and type">
                  <ToastPanel
                    type="error"
                    title="Payment declined"
                    description="Try another card."
                    action="Retry"
                  />
                </DocTile>
                <DocTile label="Stacked">
                  <div className="w-full space-y-2">
                    <ToastPanel
                      type="success"
                      title="File uploaded"
                      description="Brand kit.zip"
                    />
                    <ToastPanel
                      type="info"
                      title="3 files remaining"
                      description="Queued for upload."
                    />
                  </div>
                </DocTile>
                <DocTile label="Long message">
                  <ToastPanel
                    type="warning"
                    title="Connection lost"
                    description="We will keep retrying in the background for the next few minutes."
                  />
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Triggers">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Success toast">
                  <Button
                    variant="outline"
                    onClick={() =>
                      toast.add({
                        type: "success",
                        title: "Changes published",
                        description: "Your design is live for the team.",
                      })
                    }
                  >
                    Publish
                  </Button>
                </DocTile>
                <DocTile label="Info toast">
                  <Button
                    variant="outline"
                    onClick={() =>
                      toast.add({
                        type: "info",
                        title: "Update available",
                        description: "Reload to get the latest version.",
                      })
                    }
                  >
                    Check updates
                  </Button>
                </DocTile>
                <DocTile label="Error toast">
                  <Button
                    variant="outline"
                    onClick={() =>
                      toast.add({
                        type: "error",
                        title: "Upload failed",
                        description: "The file exceeds 50 MB.",
                      })
                    }
                  >
                    Upload
                  </Button>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md space-y-4">
              <div className="rounded-3xl bg-background p-6 shadow-lg">
                <div className="space-y-1">
                  <h3 className="font-medium">Publish changes</h3>
                  <p className="text-sm">
                    Your team will see the new tokens immediately.
                  </p>
                </div>
                <div className="mt-5 flex justify-end gap-2">
                  <Button variant="outline">Cancel</Button>
                  <Button
                    onClick={() =>
                      toast.add({
                        type: "success",
                        title: "Changes published",
                        description: "Version 2.4 is now live.",
                        actionProps: { children: "View" },
                      })
                    }
                  >
                    Publish
                  </Button>
                </div>
              </div>
              <ToastPanel
                type="success"
                title="Changes published"
                description="Version 2.4 is now live."
                action="View"
              />
              <ToastPanel
                type="loading"
                title="Updating shared styles"
                description="Applying 32 tokens to the library."
              />
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Width",
                values: ["384px max", "Full width on mobile"],
              },
              {
                label: "Radius",
                values: ["2xl"],
              },
              {
                label: "Padding",
                values: ["16px"],
              },
              {
                label: "Position",
                values: ["Bottom right", "Bottom center on mobile"],
              },
              {
                label: "Types",
                values: ["Success", "Info", "Warning", "Error", "Loading"],
              },
              {
                label: "Behavior",
                values: ["Auto dismiss", "Swipe to dismiss", "Stacked"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
