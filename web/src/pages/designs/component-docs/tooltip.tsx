import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { Design } from "@/store/use-design"
import { Bold, Info, Settings, Share2, Trash2 } from "lucide-react"
import type { ReactNode } from "react"

function TooltipBubble({
  children,
  side = "top",
}: {
  children: ReactNode
  side?: "top" | "bottom" | "left" | "right"
}) {
  const arrow =
    side === "top"
      ? "top-full left-1/2 -translate-x-1/2 -translate-y-[5px]"
      : side === "bottom"
        ? "bottom-full left-1/2 -translate-x-1/2 translate-y-[5px]"
        : side === "left"
          ? "left-full top-1/2 -translate-x-[5px] -translate-y-1/2"
          : "right-full top-1/2 translate-x-[5px] -translate-y-1/2"

  return (
    <span
      data-slot="tooltip-content"
      className="relative inline-flex w-fit max-w-xs items-center gap-1.5 rounded-xl bg-foreground px-3 py-1.5 text-xs text-background shadow-md"
    >
      {children}
      <span
        className={`absolute size-2.5 rotate-45 rounded-[2px] bg-foreground ${arrow}`}
      />
    </span>
  )
}

function TriggerMock({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-7 items-center justify-center rounded-xl border px-2.5 text-xs font-medium text-foreground">
      {children}
    </span>
  )
}

export function TooltipDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Tooltip"
      title="Tooltips"
      description="A tooltip shows a short label for a control when the user hovers or focuses it."
      preview={
        <Tooltip>
          <TooltipTrigger
            render={
              <Button size="sm" variant="outline">
                Hover me
              </Button>
            }
          />
          <TooltipContent>Tooltip content</TooltipContent>
        </Tooltip>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Basic">
                  <div className="flex flex-col items-center gap-2.5">
                    <TooltipBubble>Tooltip content</TooltipBubble>
                    <TriggerMock>Hover me</TriggerMock>
                  </div>
                </DocTile>
                <DocTile label="With shortcut">
                  <div className="flex flex-col items-center gap-2.5">
                    <TooltipBubble>
                      Search
                      <KbdGroup>
                        <Kbd>⌘</Kbd>
                        <Kbd>K</Kbd>
                      </KbdGroup>
                    </TooltipBubble>
                    <TriggerMock>Search</TriggerMock>
                  </div>
                </DocTile>
                <DocTile label="With icon">
                  <div className="flex flex-col items-center gap-2.5">
                    <TooltipBubble>
                      <Info className="size-3.5" />
                      Saved to drafts
                    </TooltipBubble>
                    <TriggerMock>Drafts</TriggerMock>
                  </div>
                </DocTile>
                <DocTile label="Long text">
                  <div className="flex flex-col items-center gap-2.5">
                    <TooltipBubble>
                      Exports include every component, color token and text
                      style in the file.
                    </TooltipBubble>
                    <TriggerMock>Export</TriggerMock>
                  </div>
                </DocTile>
                <DocTile label="Below">
                  <div className="flex flex-col items-center gap-2.5">
                    <TriggerMock>Settings</TriggerMock>
                    <TooltipBubble side="bottom">Open settings</TooltipBubble>
                  </div>
                </DocTile>
                <DocTile label="Side">
                  <div className="flex items-center gap-2.5">
                    <TriggerMock>Share</TriggerMock>
                    <TooltipBubble side="right">Share with team</TooltipBubble>
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Triggers">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Button">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button size="sm" variant="outline">
                          Hover me
                        </Button>
                      }
                    />
                    <TooltipContent>Tooltip content</TooltipContent>
                  </Tooltip>
                </DocTile>
                <DocTile label="Icon button">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          size="icon"
                          variant="outline"
                          aria-label="Settings"
                        >
                          <Settings />
                        </Button>
                      }
                    />
                    <TooltipContent>Open settings</TooltipContent>
                  </Tooltip>
                </DocTile>
                <DocTile label="Destructive">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label="Delete"
                          className="text-destructive"
                        >
                          <Trash2 />
                        </Button>
                      }
                    />
                    <TooltipContent>Delete project</TooltipContent>
                  </Tooltip>
                </DocTile>
                <DocTile label="With shortcut">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button size="sm" variant="outline">
                          Search
                        </Button>
                      }
                    />
                    <TooltipContent>
                      Search
                      <KbdGroup>
                        <Kbd>⌘</Kbd>
                        <Kbd>K</Kbd>
                      </KbdGroup>
                    </TooltipContent>
                  </Tooltip>
                </DocTile>
                <DocTile label="Inline link">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <button className="text-sm font-medium text-foreground underline underline-offset-4">
                          Design tokens
                        </button>
                      }
                    />
                    <TooltipContent>
                      Shared colors, type and spacing
                    </TooltipContent>
                  </Tooltip>
                </DocTile>
                <DocTile label="Below placement">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button size="sm" variant="outline">
                          Below
                        </Button>
                      }
                    />
                    <TooltipContent side="bottom">
                      Placement follows space
                    </TooltipContent>
                  </Tooltip>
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
                <h3 className="font-medium">Document toolbar</h3>
                <p className="text-sm">Hover an icon to see its label.</p>
              </div>
              <div className="mt-5 flex items-center justify-center gap-2 rounded-2xl border p-4">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button variant="outline" size="icon" aria-label="Bold">
                        <Bold />
                      </Button>
                    }
                  />
                  <TooltipContent>Bold</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button variant="outline" size="icon" aria-label="Share">
                        <Share2 />
                      </Button>
                    }
                  />
                  <TooltipContent>Share with your team</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label="Settings"
                      >
                        <Settings />
                      </Button>
                    }
                  />
                  <TooltipContent>Settings</TooltipContent>
                </Tooltip>
              </div>
              <div className="mt-6 flex flex-col items-center gap-3">
                <TooltipBubble>
                  Bold
                  <KbdGroup>
                    <Kbd>⌘</Kbd>
                    <Kbd>B</Kbd>
                  </KbdGroup>
                </TooltipBubble>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" aria-label="Bold">
                    <Bold />
                  </Button>
                  <Button variant="outline" size="icon" aria-label="Share">
                    <Share2 />
                  </Button>
                  <Button variant="outline" size="icon" aria-label="Settings">
                    <Settings />
                  </Button>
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
                label: "Radius",
                values: ["xl"],
              },
              {
                label: "Padding",
                values: ["6px 12px"],
              },
              {
                label: "Text",
                values: ["12px", "Background color"],
              },
              {
                label: "Max width",
                values: ["320px"],
              },
              {
                label: "Placement",
                values: ["Top", "Right", "Bottom", "Left"],
              },
              {
                label: "Behavior",
                values: ["Hover", "Focus", "Delayed open"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
