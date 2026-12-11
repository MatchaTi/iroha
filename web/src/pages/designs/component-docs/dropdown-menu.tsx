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
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import {
  Copy,
  Download,
  LogOut,
  MoreHorizontal,
  Pencil,
  Settings,
  Share2,
  Trash2,
  User,
} from "lucide-react"

export function DropdownMenuDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Dropdown Menu"
      title="Dropdown Menus"
      description="A dropdown menu reveals a short list of actions from a trigger."
      preview={
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button size="icon" variant="outline" aria-label="Open menu">
                <MoreHorizontal />
              </Button>
            }
          />
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>My account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Basic">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<Button variant="outline">Open menu</Button>}
                    />
                    <DropdownMenuContent>
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>My account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Profile</DropdownMenuItem>
                        <DropdownMenuItem>Settings</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Log out</DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </DocTile>
                <DocTile label="With icons">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<Button variant="outline">Actions</Button>}
                    />
                    <DropdownMenuContent>
                      <DropdownMenuItem>
                        <User />
                        Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings />
                        Settings
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Share2 />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">
                        <LogOut />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </DocTile>
                <DocTile label="Shortcuts">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<Button variant="outline">Shortcuts</Button>}
                    />
                    <DropdownMenuContent>
                      <DropdownMenuItem>
                        <Copy />
                        Copy
                        <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Pencil />
                        Edit
                        <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Trash2 />
                        Delete
                        <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Selection">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Checkbox items">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<Button variant="outline">View</Button>}
                    />
                    <DropdownMenuContent>
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>Show</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuCheckboxItem defaultChecked>
                          Toolbar
                        </DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>
                          Grid
                        </DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem defaultChecked>
                          Ruler
                        </DropdownMenuCheckboxItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </DocTile>
                <DocTile label="Radio items">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<Button variant="outline">Density</Button>}
                    />
                    <DropdownMenuContent>
                      <DropdownMenuRadioGroup defaultValue="comfortable">
                        <DropdownMenuRadioItem value="compact">
                          Compact
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="comfortable">
                          Comfortable
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="spacious">
                          Spacious
                        </DropdownMenuRadioItem>
                      </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </DocTile>
                <DocTile label="Submenu">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<Button variant="outline">Share</Button>}
                    />
                    <DropdownMenuContent>
                      <DropdownMenuItem>Open</DropdownMenuItem>
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger>
                          <Share2 />
                          Share
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                          <DropdownMenuItem>Email</DropdownMenuItem>
                          <DropdownMenuItem>Copy link</DropdownMenuItem>
                          <DropdownMenuItem>Message</DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem disabled>Archive</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open">
                  <DocOverlayPanel className="w-52">
                    <DocMenuLabel>My account</DocMenuLabel>
                    <DocMenuSeparator />
                    <DocMenuItem icon={User}>Profile</DocMenuItem>
                    <DocMenuItem icon={Settings}>Settings</DocMenuItem>
                    <DocMenuSeparator />
                    <DocMenuItem icon={LogOut}>Log out</DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with shortcuts">
                  <DocOverlayPanel className="w-52">
                    <DocMenuItem icon={Copy} shortcut="⌘C">
                      Copy
                    </DocMenuItem>
                    <DocMenuItem icon={Download} shortcut="⌘S">
                      Download
                    </DocMenuItem>
                    <DocMenuItem icon={Pencil} shortcut="⌘R">
                      Rename
                    </DocMenuItem>
                    <DocMenuSeparator />
                    <DocMenuItem icon={Trash2} destructive>
                      Delete
                    </DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with selection">
                  <DocOverlayPanel className="w-52">
                    <DocMenuLabel>Show</DocMenuLabel>
                    <DocMenuSeparator />
                    <DocMenuItem checked>Toolbar</DocMenuItem>
                    <DocMenuItem>Grid</DocMenuItem>
                    <DocMenuItem checked>Ruler</DocMenuItem>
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
            <div className="mx-auto w-full max-w-lg space-y-2">
              {[
                { name: "brand-guidelines.pdf", size: "2.4 MB" },
                { name: "components.fig", size: "18.1 MB" },
              ].map((file) => (
                <div
                  key={file.name}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-background p-4 shadow-sm"
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-foreground">
                      {file.name}
                    </p>
                    <p className="text-xs">{file.size}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label="File actions"
                        >
                          <MoreHorizontal />
                        </Button>
                      }
                    />
                    <DropdownMenuContent align="end">
                      <DropdownMenuGroup>
                        <DropdownMenuLabel>File actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Download />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share2 />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Pencil />
                          Rename
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">
                        <Trash2 />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Composition",
                values: ["Basic", "With icons", "Shortcuts"],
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
                label: "Alignment",
                values: ["Start", "End"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
