import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocMenuItem,
  DocMenuLabel,
  DocMenuSeparator,
  DocOverlayPanel,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import {
  Copy,
  Download,
  FilePlus,
  FolderOpen,
  Redo2,
  Save,
  Share2,
  Undo2,
} from "lucide-react"

export function MenubarDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Menubar"
      title="Menubars"
      description="A menubar groups application menus into a persistent row of triggers."
      preview={
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New</MenubarItem>
              <MenubarItem>Open</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Save</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Undo</MenubarItem>
              <MenubarItem>Redo</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Zoom in</MenubarItem>
              <MenubarItem>Zoom out</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Basic">
                  <Menubar>
                    <MenubarMenu>
                      <MenubarTrigger>File</MenubarTrigger>
                      <MenubarContent>
                        <MenubarItem>New</MenubarItem>
                        <MenubarItem>Open</MenubarItem>
                      </MenubarContent>
                    </MenubarMenu>
                    <MenubarMenu>
                      <MenubarTrigger>Edit</MenubarTrigger>
                      <MenubarContent>
                        <MenubarItem>Undo</MenubarItem>
                        <MenubarItem>Redo</MenubarItem>
                      </MenubarContent>
                    </MenubarMenu>
                    <MenubarMenu>
                      <MenubarTrigger>View</MenubarTrigger>
                      <MenubarContent>
                        <MenubarItem>Zoom in</MenubarItem>
                        <MenubarItem>Zoom out</MenubarItem>
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                </DocTile>
                <DocTile label="With shortcuts">
                  <Menubar>
                    <MenubarMenu>
                      <MenubarTrigger>File</MenubarTrigger>
                      <MenubarContent>
                        <MenubarItem>
                          New
                          <MenubarShortcut>⌘N</MenubarShortcut>
                        </MenubarItem>
                        <MenubarItem>
                          Open
                          <MenubarShortcut>⌘O</MenubarShortcut>
                        </MenubarItem>
                        <MenubarSeparator />
                        <MenubarItem>
                          Save
                          <MenubarShortcut>⌘S</MenubarShortcut>
                        </MenubarItem>
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                </DocTile>
                <DocTile label="With label">
                  <Menubar>
                    <MenubarMenu>
                      <MenubarTrigger>File</MenubarTrigger>
                      <MenubarContent>
                        <MenubarGroup>
                          <MenubarLabel>Recent</MenubarLabel>
                          <MenubarItem>Q3 report</MenubarItem>
                          <MenubarItem>Brand kit</MenubarItem>
                        </MenubarGroup>
                        <MenubarSeparator />
                        <MenubarItem>Clear recent</MenubarItem>
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                </DocTile>
                <DocTile label="With checkbox items">
                  <Menubar>
                    <MenubarMenu>
                      <MenubarTrigger>View</MenubarTrigger>
                      <MenubarContent>
                        <MenubarGroup>
                          <MenubarCheckboxItem defaultChecked>
                            Show sidebar
                          </MenubarCheckboxItem>
                          <MenubarCheckboxItem defaultChecked>
                            Show toolbar
                          </MenubarCheckboxItem>
                          <MenubarCheckboxItem>Show grid</MenubarCheckboxItem>
                        </MenubarGroup>
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                </DocTile>
                <DocTile label="With radio items">
                  <Menubar>
                    <MenubarMenu>
                      <MenubarTrigger>Text</MenubarTrigger>
                      <MenubarContent>
                        <MenubarRadioGroup defaultValue="medium">
                          <MenubarRadioItem value="small">
                            Small
                          </MenubarRadioItem>
                          <MenubarRadioItem value="medium">
                            Medium
                          </MenubarRadioItem>
                          <MenubarRadioItem value="large">
                            Large
                          </MenubarRadioItem>
                        </MenubarRadioGroup>
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                </DocTile>
                <DocTile label="With submenu">
                  <Menubar>
                    <MenubarMenu>
                      <MenubarTrigger>Share</MenubarTrigger>
                      <MenubarContent>
                        <MenubarItem>Copy link</MenubarItem>
                        <MenubarSub>
                          <MenubarSubTrigger>Send to</MenubarSubTrigger>
                          <MenubarSubContent>
                            <MenubarItem>Email</MenubarItem>
                            <MenubarItem>Slack</MenubarItem>
                          </MenubarSubContent>
                        </MenubarSub>
                      </MenubarContent>
                    </MenubarMenu>
                  </Menubar>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open file menu">
                  <DocOverlayPanel className="w-52">
                    <DocMenuItem icon={FilePlus} shortcut="⌘N">
                      New
                    </DocMenuItem>
                    <DocMenuItem icon={FolderOpen} shortcut="⌘O">
                      Open
                    </DocMenuItem>
                    <DocMenuSeparator />
                    <DocMenuItem icon={Save} shortcut="⌘S">
                      Save
                    </DocMenuItem>
                    <DocMenuItem icon={Download}>Export</DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open edit menu">
                  <DocOverlayPanel className="w-52">
                    <DocMenuItem icon={Undo2} shortcut="⌘Z">
                      Undo
                    </DocMenuItem>
                    <DocMenuItem icon={Redo2} shortcut="⇧⌘Z">
                      Redo
                    </DocMenuItem>
                    <DocMenuSeparator />
                    <DocMenuItem icon={Copy} shortcut="⌘C">
                      Copy
                    </DocMenuItem>
                    <DocMenuItem icon={Share2} shortcut="⌘V">
                      Paste
                    </DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open view menu">
                  <DocOverlayPanel className="w-52">
                    <DocMenuLabel>Panels</DocMenuLabel>
                    <DocMenuSeparator />
                    <DocMenuItem checked>Sidebar</DocMenuItem>
                    <DocMenuItem checked>Toolbar</DocMenuItem>
                    <DocMenuItem>Grid</DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-background shadow-lg">
              <div className="border-b p-2">
                <Menubar className="w-full border-0">
                  <MenubarMenu>
                    <MenubarTrigger>File</MenubarTrigger>
                    <MenubarContent>
                      <MenubarItem>New</MenubarItem>
                      <MenubarItem>Open</MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                  <MenubarMenu>
                    <MenubarTrigger>Edit</MenubarTrigger>
                    <MenubarContent>
                      <MenubarItem>Undo</MenubarItem>
                      <MenubarItem>Redo</MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                  <MenubarMenu>
                    <MenubarTrigger>View</MenubarTrigger>
                    <MenubarContent>
                      <MenubarItem>Zoom in</MenubarItem>
                      <MenubarItem>Zoom out</MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                  <MenubarMenu>
                    <MenubarTrigger>Help</MenubarTrigger>
                    <MenubarContent>
                      <MenubarItem>Documentation</MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                </Menubar>
              </div>
              <div className="space-y-3 p-4">
                <DocOverlayPanel className="w-52">
                  <DocMenuItem icon={FilePlus} shortcut="⌘N">
                    New
                  </DocMenuItem>
                  <DocMenuItem icon={FolderOpen} shortcut="⌘O">
                    Open
                  </DocMenuItem>
                  <DocMenuSeparator />
                  <DocMenuItem icon={Save} shortcut="⌘S">
                    Save
                  </DocMenuItem>
                </DocOverlayPanel>
                <p className="text-xs">
                  The file menu stays open while the user picks an action.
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
                values: ["36px"],
              },
              {
                label: "Radius",
                values: ["3xl for the bar", "2xl for triggers"],
              },
              {
                label: "Items",
                values: ["Item", "Checkbox", "Radio", "Submenu"],
              },
              {
                label: "Additions",
                values: ["Label", "Shortcut", "Separator"],
              },
              {
                label: "State",
                values: ["Closed", "Open"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
