import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocMenuLabel,
  DocMenuItem,
  DocMenuSeparator,
  DocOverlayPanel,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import {
  Copy,
  Download,
  FileText,
  Folder,
  Pencil,
  Share2,
  Trash2,
} from "lucide-react"

export function ContextMenuDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Context Menu"
      title="Context Menus"
      description="A context menu exposes actions for a specific item on right click."
      preview={
        <ContextMenu>
          <ContextMenuTrigger className="grid h-24 w-full place-items-center rounded-xl border border-dashed">
            <p className="text-xs">Right click here</p>
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Back</ContextMenuItem>
            <ContextMenuItem>Reload</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem>Inspect</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Basic">
                  <ContextMenu>
                    <ContextMenuTrigger className="grid h-24 w-full place-items-center rounded-xl border border-dashed">
                      <p className="text-xs">Right click here</p>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuItem>
                        <Pencil />
                        Rename
                      </ContextMenuItem>
                      <ContextMenuItem>
                        <Copy />
                        Duplicate
                      </ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                </DocTile>
                <DocTile label="Shortcuts">
                  <ContextMenu>
                    <ContextMenuTrigger className="grid h-24 w-full place-items-center rounded-xl border border-dashed">
                      <p className="text-xs">Right click here</p>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuItem>
                        <Copy />
                        Copy
                        <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                      </ContextMenuItem>
                      <ContextMenuItem>
                        <Pencil />
                        Edit
                        <ContextMenuShortcut>⌘E</ContextMenuShortcut>
                      </ContextMenuItem>
                      <ContextMenuSeparator />
                      <ContextMenuItem variant="destructive">
                        <Trash2 />
                        Delete
                        <ContextMenuShortcut>⌫</ContextMenuShortcut>
                      </ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                </DocTile>
                <DocTile label="With label">
                  <ContextMenu>
                    <ContextMenuTrigger className="grid h-24 w-full place-items-center rounded-xl border border-dashed">
                      <p className="text-xs">Right click here</p>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuGroup>
                        <ContextMenuLabel>File actions</ContextMenuLabel>
                        <ContextMenuSeparator />
                        <ContextMenuItem>
                          <Download />
                          Download
                        </ContextMenuItem>
                        <ContextMenuItem>
                          <Share2 />
                          Share
                        </ContextMenuItem>
                      </ContextMenuGroup>
                    </ContextMenuContent>
                  </ContextMenu>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Selection">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Checkbox items">
                  <ContextMenu>
                    <ContextMenuTrigger className="grid h-24 w-full place-items-center rounded-xl border border-dashed">
                      <p className="text-xs">Right click here</p>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuCheckboxItem defaultChecked>
                        Show toolbar
                      </ContextMenuCheckboxItem>
                      <ContextMenuCheckboxItem>
                        Show grid
                      </ContextMenuCheckboxItem>
                      <ContextMenuCheckboxItem defaultChecked>
                        Show ruler
                      </ContextMenuCheckboxItem>
                    </ContextMenuContent>
                  </ContextMenu>
                </DocTile>
                <DocTile label="Radio items">
                  <ContextMenu>
                    <ContextMenuTrigger className="grid h-24 w-full place-items-center rounded-xl border border-dashed">
                      <p className="text-xs">Right click here</p>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuRadioGroup defaultValue="comfortable">
                        <ContextMenuRadioItem value="compact">
                          Compact
                        </ContextMenuRadioItem>
                        <ContextMenuRadioItem value="comfortable">
                          Comfortable
                        </ContextMenuRadioItem>
                        <ContextMenuRadioItem value="spacious">
                          Spacious
                        </ContextMenuRadioItem>
                      </ContextMenuRadioGroup>
                    </ContextMenuContent>
                  </ContextMenu>
                </DocTile>
                <DocTile label="Submenu">
                  <ContextMenu>
                    <ContextMenuTrigger className="grid h-24 w-full place-items-center rounded-xl border border-dashed">
                      <p className="text-xs">Right click here</p>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuItem>Open</ContextMenuItem>
                      <ContextMenuSub>
                        <ContextMenuSubTrigger>
                          <Share2 />
                          Share
                        </ContextMenuSubTrigger>
                        <ContextMenuSubContent>
                          <ContextMenuItem>Email</ContextMenuItem>
                          <ContextMenuItem>Copy link</ContextMenuItem>
                          <ContextMenuItem>Message</ContextMenuItem>
                        </ContextMenuSubContent>
                      </ContextMenuSub>
                      <ContextMenuSeparator />
                      <ContextMenuItem disabled>Archive</ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open">
                  <DocOverlayPanel className="w-52">
                    <DocMenuItem icon={Folder}>Open</DocMenuItem>
                    <DocMenuItem icon={Pencil}>Rename</DocMenuItem>
                    <DocMenuItem icon={Share2}>Share</DocMenuItem>
                    <DocMenuSeparator />
                    <DocMenuItem icon={Copy}>Copy link</DocMenuItem>
                    <DocMenuItem icon={Trash2} destructive>
                      Delete
                    </DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with label">
                  <DocOverlayPanel className="w-52">
                    <DocMenuLabel>Q3 report.pdf</DocMenuLabel>
                    <DocMenuSeparator />
                    <DocMenuItem icon={FileText}>Open</DocMenuItem>
                    <DocMenuItem icon={Download}>Download</DocMenuItem>
                    <DocMenuItem icon={Share2}>Share</DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with selection">
                  <DocOverlayPanel className="w-52">
                    <DocMenuItem checked>Show toolbar</DocMenuItem>
                    <DocMenuItem>Show grid</DocMenuItem>
                    <DocMenuItem checked>Show ruler</DocMenuItem>
                    <DocMenuSeparator />
                    <DocMenuItem checked>Comfortable</DocMenuItem>
                    <DocMenuItem>Compact</DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md space-y-2">
              {[
                {
                  name: "brand-guidelines.pdf",
                  size: "2.4 MB",
                  icon: FileText,
                },
                { name: "components.fig", size: "18.1 MB", icon: Folder },
              ].map((file) => {
                const Icon = file.icon

                return (
                  <ContextMenu key={file.name}>
                    <ContextMenuTrigger className="flex w-full items-center gap-3 rounded-2xl bg-background p-4 text-left shadow-sm">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-muted">
                        <Icon className="size-5" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-foreground">
                          {file.name}
                        </p>
                        <p className="text-xs">{file.size}</p>
                      </div>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuGroup>
                        <ContextMenuLabel>{file.name}</ContextMenuLabel>
                        <ContextMenuSeparator />
                        <ContextMenuItem>
                          <Download />
                          Download
                        </ContextMenuItem>
                        <ContextMenuItem>
                          <Share2 />
                          Share
                        </ContextMenuItem>
                        <ContextMenuItem>
                          <Pencil />
                          Rename
                        </ContextMenuItem>
                      </ContextMenuGroup>
                      <ContextMenuSeparator />
                      <ContextMenuItem variant="destructive">
                        <Trash2 />
                        Delete
                      </ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                )
              })}
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Composition",
                values: ["Basic", "Shortcuts", "With label"],
              },
              {
                label: "Selection",
                values: ["Checkbox items", "Radio items"],
              },
              {
                label: "Nested",
                values: ["Submenu"],
              },
              {
                label: "State",
                values: ["Default", "Disabled", "Destructive"],
              },
              {
                label: "Trigger",
                values: ["Right click", "Long press"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
