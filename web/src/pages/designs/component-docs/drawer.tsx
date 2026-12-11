import {
  ComponentDocLayout,
  DocDialogPanel,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"

const DIRECTIONS = [
  { label: "Bottom", direction: "down" as const },
  { label: "Top", direction: "up" as const },
  { label: "Left", direction: "left" as const },
  { label: "Right", direction: "right" as const },
]

export function DrawerDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Drawer"
      title="Drawers"
      description="A drawer slides a panel in from an edge, usually on smaller screens."
      preview={
        <Drawer>
          <DrawerTrigger render={<Button>Open drawer</Button>} />
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Drawer title</DrawerTitle>
              <DrawerDescription>
                A short description of the drawer content.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline">Close</Button>} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Direction">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {DIRECTIONS.map((item) => (
                  <DocTile key={item.label} label={item.label}>
                    <Drawer swipeDirection={item.direction}>
                      <DrawerTrigger
                        render={<Button variant="outline">{item.label}</Button>}
                      />
                      <DrawerContent>
                        <DrawerHeader>
                          <DrawerTitle>{item.label} drawer</DrawerTitle>
                          <DrawerDescription>
                            Slides in from the {item.label.toLowerCase()}.
                          </DrawerDescription>
                        </DrawerHeader>
                        <DrawerFooter>
                          <DrawerClose
                            render={<Button variant="outline">Close</Button>}
                          />
                        </DrawerFooter>
                      </DrawerContent>
                    </Drawer>
                  </DocTile>
                ))}
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With handle">
                  <Drawer showSwipeHandle>
                    <DrawerTrigger
                      render={<Button variant="outline">With handle</Button>}
                    />
                    <DrawerContent>
                      <DrawerHeader>
                        <DrawerTitle>Drawer title</DrawerTitle>
                        <DrawerDescription>
                          Drag the handle to dismiss.
                        </DrawerDescription>
                      </DrawerHeader>
                      <DrawerFooter>
                        <DrawerClose
                          render={<Button variant="outline">Close</Button>}
                        />
                      </DrawerFooter>
                    </DrawerContent>
                  </Drawer>
                </DocTile>
                <DocTile label="With footer">
                  <Drawer>
                    <DrawerTrigger
                      render={<Button variant="outline">With footer</Button>}
                    />
                    <DrawerContent>
                      <DrawerHeader>
                        <DrawerTitle>Drawer title</DrawerTitle>
                        <DrawerDescription>
                          Confirm or dismiss the action.
                        </DrawerDescription>
                      </DrawerHeader>
                      <DrawerFooter>
                        <Button>Save changes</Button>
                        <DrawerClose
                          render={<Button variant="outline">Cancel</Button>}
                        />
                      </DrawerFooter>
                    </DrawerContent>
                  </Drawer>
                </DocTile>
                <DocTile label="Form">
                  <Drawer>
                    <DrawerTrigger
                      render={<Button variant="outline">Form</Button>}
                    />
                    <DrawerContent>
                      <DrawerHeader>
                        <DrawerTitle>Edit profile</DrawerTitle>
                        <DrawerDescription>
                          Update your public information.
                        </DrawerDescription>
                      </DrawerHeader>
                      <div className="space-y-4 p-4 pt-0">
                        <Field>
                          <FieldLabel htmlFor="drawer-name">Name</FieldLabel>
                          <Input id="drawer-name" placeholder="Ada Lovelace" />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="drawer-role">Role</FieldLabel>
                          <Input id="drawer-role" placeholder="Design lead" />
                        </Field>
                      </div>
                      <DrawerFooter>
                        <Button>Save</Button>
                        <DrawerClose
                          render={<Button variant="outline">Cancel</Button>}
                        />
                      </DrawerFooter>
                    </DrawerContent>
                  </Drawer>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open">
                  <DocDialogPanel className="rounded-4xl border border-popover p-4">
                    <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-muted" />
                    <div className="space-y-1.5">
                      <p className="text-base font-medium text-foreground">
                        Drawer title
                      </p>
                      <p className="text-sm">
                        A short description of the drawer content.
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <Button size="sm" variant="outline">
                        Close
                      </Button>
                    </div>
                  </DocDialogPanel>
                </DocTile>
                <DocTile label="Open with footer">
                  <DocDialogPanel className="rounded-4xl border border-popover p-4">
                    <div className="space-y-1.5">
                      <p className="text-base font-medium text-foreground">
                        Drawer title
                      </p>
                      <p className="text-sm">Confirm or dismiss the action.</p>
                    </div>
                    <div className="mt-4 flex flex-col gap-2">
                      <Button size="sm">Save changes</Button>
                      <Button size="sm" variant="outline">
                        Cancel
                      </Button>
                    </div>
                  </DocDialogPanel>
                </DocTile>
                <DocTile label="Open form">
                  <DocDialogPanel className="rounded-4xl border border-popover p-4">
                    <div className="space-y-1">
                      <p className="text-base font-medium text-foreground">
                        Edit profile
                      </p>
                      <p className="text-sm">Update your public information.</p>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="space-y-1">
                        <p className="text-xs">Name</p>
                        <div className="rounded-xl border bg-background px-3 py-2 text-sm">
                          Ada Lovelace
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs">Role</p>
                        <div className="rounded-xl border bg-background px-3 py-2 text-sm">
                          Design lead
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        Cancel
                      </Button>
                      <Button size="sm">Save</Button>
                    </div>
                  </DocDialogPanel>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-6 shadow-xl">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-medium">Profile</h3>
                  <p className="text-sm">Keep your details up to date.</p>
                </div>
                <Drawer>
                  <DrawerTrigger render={<Button size="sm">Edit</Button>} />
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>Edit profile</DrawerTitle>
                      <DrawerDescription>
                        Changes are visible to your team.
                      </DrawerDescription>
                    </DrawerHeader>
                    <div className="space-y-4 p-4 pt-0">
                      <Field>
                        <FieldLabel htmlFor="profile-name">Name</FieldLabel>
                        <Input id="profile-name" defaultValue="Ada Lovelace" />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="profile-email">Email</FieldLabel>
                        <Input
                          id="profile-email"
                          type="email"
                          defaultValue="ada@example.com"
                        />
                      </Field>
                    </div>
                    <DrawerFooter>
                      <Button>Save changes</Button>
                      <DrawerClose
                        render={<Button variant="outline">Cancel</Button>}
                      />
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              </div>
              <Separator className="my-5" />
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">
                  Ada Lovelace
                </p>
                <p className="text-sm">ada@example.com</p>
                <p className="text-sm">Design lead</p>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Direction",
                values: ["Bottom", "Top", "Left", "Right"],
              },
              {
                label: "Composition",
                values: ["With handle", "With footer", "Form"],
              },
              {
                label: "Anatomy",
                values: ["Header", "Title", "Description", "Footer"],
              },
              {
                label: "State",
                values: ["Closed", "Open"],
              },
              {
                label: "Gesture",
                values: ["Swipe to dismiss"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
