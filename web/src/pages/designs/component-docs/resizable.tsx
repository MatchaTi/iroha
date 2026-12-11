import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { FileText, Layers, PanelLeft, Search } from "lucide-react"
import type { ReactNode } from "react"

function PanelLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full items-center justify-center p-3 text-center text-xs">
      {children}
    </div>
  )
}

export function ResizableDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Resizable"
      title="Resizable Panels"
      description="Resizable groups split space into panels the user can drag to resize."
      preview={
        <ResizablePanelGroup className="h-28 w-full rounded-xl border">
          <ResizablePanel defaultSize="50%">
            <PanelLabel>One</PanelLabel>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="50%">
            <PanelLabel>Two</PanelLabel>
          </ResizablePanel>
        </ResizablePanelGroup>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Horizontal">
                  <ResizablePanelGroup className="h-40 w-full rounded-2xl border">
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Left</PanelLabel>
                    </ResizablePanel>
                    <ResizableHandle />
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Right</PanelLabel>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </DocTile>
                <DocTile label="Vertical">
                  <ResizablePanelGroup
                    orientation="vertical"
                    className="h-40 w-full rounded-2xl border"
                  >
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Top</PanelLabel>
                    </ResizablePanel>
                    <ResizableHandle />
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Bottom</PanelLabel>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </DocTile>
                <DocTile label="With handle">
                  <ResizablePanelGroup className="h-40 w-full rounded-2xl border">
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>One</PanelLabel>
                    </ResizablePanel>
                    <ResizableHandle withHandle />
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Two</PanelLabel>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </DocTile>
                <DocTile label="Three panels">
                  <ResizablePanelGroup className="h-40 w-full rounded-2xl border">
                    <ResizablePanel defaultSize="25%">
                      <PanelLabel>Sidebar</PanelLabel>
                    </ResizablePanel>
                    <ResizableHandle />
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Canvas</PanelLabel>
                    </ResizablePanel>
                    <ResizableHandle />
                    <ResizablePanel defaultSize="25%">
                      <PanelLabel>Inspector</PanelLabel>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </DocTile>
                <DocTile label="Sidebar layout">
                  <ResizablePanelGroup className="h-40 w-full rounded-2xl border">
                    <ResizablePanel defaultSize="30%" minSize="20%">
                      <div className="h-full space-y-2 p-3">
                        <PanelLeft className="size-4" />
                        <p className="text-xs">Navigation</p>
                      </div>
                    </ResizablePanel>
                    <ResizableHandle />
                    <ResizablePanel defaultSize="70%">
                      <div className="h-full space-y-2 p-3">
                        <Search className="size-4" />
                        <p className="text-xs">Content</p>
                      </div>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </DocTile>
                <DocTile label="Editor layout">
                  <ResizablePanelGroup className="h-40 w-full rounded-2xl border">
                    <ResizablePanel defaultSize="20%">
                      <div className="h-full space-y-2 p-3">
                        <FileText className="size-4" />
                        <p className="text-xs">Files</p>
                      </div>
                    </ResizablePanel>
                    <ResizableHandle withHandle />
                    <ResizablePanel defaultSize="55%">
                      <div className="h-full space-y-2 p-3">
                        <Layers className="size-4" />
                        <p className="text-xs">Editor</p>
                      </div>
                    </ResizablePanel>
                    <ResizableHandle withHandle />
                    <ResizablePanel defaultSize="25%">
                      <div className="h-full space-y-2 p-3">
                        <Search className="size-4" />
                        <p className="text-xs">Preview</p>
                      </div>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <ResizablePanelGroup className="h-36 w-full rounded-2xl border">
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Left</PanelLabel>
                    </ResizablePanel>
                    <ResizableHandle />
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Right</PanelLabel>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </DocTile>
                <DocTile label="Dragging">
                  <ResizablePanelGroup className="h-36 w-full rounded-2xl border">
                    <ResizablePanel defaultSize="35%">
                      <PanelLabel>Narrow</PanelLabel>
                    </ResizablePanel>
                    <ResizableHandle className="bg-primary" withHandle />
                    <ResizablePanel defaultSize="65%">
                      <PanelLabel>Wide</PanelLabel>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </DocTile>
                <DocTile label="Disabled">
                  <ResizablePanelGroup
                    disabled
                    className="h-36 w-full rounded-2xl border opacity-70"
                  >
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Locked</PanelLabel>
                    </ResizablePanel>
                    <ResizableHandle />
                    <ResizablePanel defaultSize="50%">
                      <PanelLabel>Locked</PanelLabel>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-lg overflow-hidden rounded-3xl border bg-background shadow-lg">
              <ResizablePanelGroup className="h-64">
                <ResizablePanel defaultSize="28%" minSize="20%">
                  <div className="h-full space-y-3 p-3">
                    <div className="flex items-center gap-2">
                      <PanelLeft className="size-4" />
                      <p className="text-xs font-medium text-foreground">
                        Files
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      {["Q3 report.pdf", "Brand kit.zip", "Roadmap.fig"].map(
                        (file) => (
                          <div
                            key={file}
                            className="flex items-center gap-2 rounded-xl px-2 py-1.5"
                          >
                            <FileText className="size-3.5" />
                            <p className="truncate text-xs">{file}</p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize="72%">
                  <div className="space-y-3 p-4">
                    <p className="text-sm font-medium text-foreground">
                      Q3 report.pdf
                    </p>
                    <div className="space-y-2">
                      {Array.from({ length: 6 }).map((_, index) => (
                        <div
                          key={index}
                          className="h-3 rounded-full bg-muted"
                          style={{ width: `${90 - index * 8}%` }}
                        />
                      ))}
                    </div>
                    <p className="text-xs">
                      Drag the handle to give the document more room.
                    </p>
                  </div>
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Orientation",
                values: ["horizontal", "vertical"],
              },
              {
                label: "Sizing",
                values: ["defaultSize", "minSize", "maxSize"],
              },
              {
                label: "Handle",
                values: ["Line", "With grabber"],
              },
              {
                label: "States",
                values: ["Default", "Dragging", "Disabled"],
              },
              {
                label: "Tokens",
                values: ["bg-border", "focus-visible:ring-ring"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
