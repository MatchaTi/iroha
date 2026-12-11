import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocOverlayPanel,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Copy, Link2, Share2, SlidersHorizontal } from "lucide-react"

export function PopoverDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Popover"
      title="Popovers"
      description="A popover floats a small panel of content next to the control that opened it."
      preview={
        <Popover>
          <PopoverTrigger
            render={
              <Button size="sm" variant="outline">
                Open popover
              </Button>
            }
          />
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Popover title</PopoverTitle>
              <PopoverDescription>
                A short description of the popover.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Basic">
                  <Popover>
                    <PopoverTrigger
                      render={<Button variant="outline">Open</Button>}
                    />
                    <PopoverContent>
                      <PopoverHeader>
                        <PopoverTitle>Popover title</PopoverTitle>
                        <PopoverDescription>
                          A short description of the popover.
                        </PopoverDescription>
                      </PopoverHeader>
                    </PopoverContent>
                  </Popover>
                </DocTile>
                <DocTile label="With actions">
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button variant="outline">
                          <SlidersHorizontal />
                          Filters
                        </Button>
                      }
                    />
                    <PopoverContent>
                      <PopoverHeader>
                        <PopoverTitle>Filter results</PopoverTitle>
                        <PopoverDescription>
                          Narrow the list to what matters.
                        </PopoverDescription>
                      </PopoverHeader>
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline">
                          Reset
                        </Button>
                        <Button size="sm">Apply</Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </DocTile>
                <DocTile label="With form">
                  <Popover>
                    <PopoverTrigger
                      render={<Button variant="outline">Rename</Button>}
                    />
                    <PopoverContent>
                      <PopoverHeader>
                        <PopoverTitle>Rename project</PopoverTitle>
                        <PopoverDescription>
                          Use a short, memorable name.
                        </PopoverDescription>
                      </PopoverHeader>
                      <div className="space-y-2">
                        <Label htmlFor="popover-name">Name</Label>
                        <Input id="popover-name" defaultValue="Iroha" />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline">
                          Cancel
                        </Button>
                        <Button size="sm">Save</Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </DocTile>
                <DocTile label="Share">
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button variant="outline">
                          <Share2 />
                          Share
                        </Button>
                      }
                    />
                    <PopoverContent>
                      <PopoverHeader>
                        <PopoverTitle>Share link</PopoverTitle>
                        <PopoverDescription>
                          Anyone with the link can view.
                        </PopoverDescription>
                      </PopoverHeader>
                      <div className="flex gap-2">
                        <Input defaultValue="iroha.app/p/42" />
                        <Button size="icon" variant="outline" aria-label="Copy">
                          <Copy />
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </DocTile>
                <DocTile label="Top placement">
                  <Popover>
                    <PopoverTrigger
                      render={<Button variant="outline">Above</Button>}
                    />
                    <PopoverContent side="top">
                      <PopoverHeader>
                        <PopoverTitle>Above the trigger</PopoverTitle>
                        <PopoverDescription>
                          Placement follows the available space.
                        </PopoverDescription>
                      </PopoverHeader>
                    </PopoverContent>
                  </Popover>
                </DocTile>
                <DocTile label="With link">
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button variant="link" size="sm">
                          What is this?
                        </Button>
                      }
                    />
                    <PopoverContent>
                      <PopoverHeader>
                        <PopoverTitle>Design tokens</PopoverTitle>
                        <PopoverDescription>
                          Colors, type and spacing shared across products.
                        </PopoverDescription>
                      </PopoverHeader>
                      <a
                        href="#"
                        className="flex items-center gap-2 text-sm font-medium text-foreground"
                      >
                        <Link2 className="size-4" />
                        Read the docs
                      </a>
                    </PopoverContent>
                  </Popover>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open basic">
                  <DocOverlayPanel className="w-60 p-4">
                    <p className="text-base font-medium text-foreground">
                      Popover title
                    </p>
                    <p className="mt-1 text-sm">
                      A short description of the popover.
                    </p>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with form">
                  <DocOverlayPanel className="w-60 p-4">
                    <p className="text-base font-medium text-foreground">
                      Rename project
                    </p>
                    <p className="mt-1 text-sm">Use a short, memorable name.</p>
                    <div className="mt-3 space-y-1.5">
                      <p className="text-xs">Name</p>
                      <div className="rounded-xl border bg-background px-3 py-2 text-sm">
                        Iroha
                      </div>
                    </div>
                    <div className="mt-3 flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        Cancel
                      </Button>
                      <Button size="sm">Save</Button>
                    </div>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open share">
                  <DocOverlayPanel className="w-60 p-4">
                    <p className="text-base font-medium text-foreground">
                      Share link
                    </p>
                    <p className="mt-1 text-sm">
                      Anyone with the link can view.
                    </p>
                    <div className="mt-3 flex gap-2">
                      <div className="flex h-9 flex-1 items-center rounded-3xl bg-input/50 px-3 text-sm">
                        iroha.app/p/42
                      </div>
                      <Button size="icon" variant="outline" aria-label="Copy">
                        <Copy />
                      </Button>
                    </div>
                    <p className="mt-2 text-xs">Link expires in 7 days.</p>
                  </DocOverlayPanel>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-3xl bg-background p-4 shadow-lg">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-foreground">
                    Project access
                  </p>
                  <p className="text-sm">3 people can edit this project.</p>
                </div>
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button size="sm" variant="outline">
                        Manage
                      </Button>
                    }
                  />
                  <PopoverContent>
                    <PopoverHeader>
                      <PopoverTitle>People with access</PopoverTitle>
                      <PopoverDescription>
                        Remove anyone who no longer needs it.
                      </PopoverDescription>
                    </PopoverHeader>

                    <div className="mt-3 space-y-2">
                      {[
                        { name: "Ada Lovelace", role: "Owner" },
                        { name: "Linus Nyman", role: "Editor" },
                        { name: "Mika Kudo", role: "Viewer" },
                      ].map((person) => (
                        <div
                          key={person.name}
                          className="flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {person.name}
                            </p>
                            <p className="text-xs">{person.role}</p>
                          </div>
                          <Button size="xs" variant="ghost">
                            Remove
                          </Button>
                        </div>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Width",
                values: ["288px", "Custom via className"],
              },
              {
                label: "Radius",
                values: ["3xl"],
              },
              {
                label: "Placement",
                values: ["Top", "Bottom", "Left", "Right", "Inline"],
              },
              {
                label: "Composition",
                values: ["Header", "Title", "Description", "Content"],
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
