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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import type { Design } from "@/store/use-design"

export function DialogDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Dialog"
      title="Dialogs"
      description="A dialog focuses the user on a single task in a layer above the page."
      preview={
        <Dialog>
          <DialogTrigger render={<Button>Open dialog</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dialog title</DialogTitle>
              <DialogDescription>
                A short description of the dialog content.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button>Continue</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Basic">
                  <Dialog>
                    <DialogTrigger
                      render={<Button variant="outline">Basic</Button>}
                    />
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Dialog title</DialogTitle>
                        <DialogDescription>
                          A short description of the dialog content.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose
                          render={<Button variant="outline">Close</Button>}
                        />
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </DocTile>
                <DocTile label="Form">
                  <Dialog>
                    <DialogTrigger
                      render={<Button variant="outline">Form</Button>}
                    />
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create project</DialogTitle>
                        <DialogDescription>
                          Start with a name and a short summary.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Field>
                          <FieldLabel htmlFor="dialog-name">Name</FieldLabel>
                          <Input id="dialog-name" placeholder="My project" />
                          <FieldDescription>
                            Visible to everyone in the workspace.
                          </FieldDescription>
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="dialog-summary">
                            Summary
                          </FieldLabel>
                          <Textarea
                            id="dialog-summary"
                            placeholder="What is this for?"
                          />
                        </Field>
                      </div>
                      <DialogFooter>
                        <DialogClose
                          render={<Button variant="outline">Cancel</Button>}
                        />
                        <Button>Create</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </DocTile>
                <DocTile label="Destructive">
                  <Dialog>
                    <DialogTrigger
                      render={<Button variant="destructive">Delete</Button>}
                    />
                    <DialogContent showCloseButton={false}>
                      <DialogHeader>
                        <DialogTitle>Delete project?</DialogTitle>
                        <DialogDescription>
                          This permanently removes the project and its data.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose
                          render={<Button variant="outline">Cancel</Button>}
                        />
                        <Button variant="destructive">Delete</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With footer">
                  <Dialog>
                    <DialogTrigger
                      render={<Button variant="outline">With footer</Button>}
                    />
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Dialog title</DialogTitle>
                        <DialogDescription>
                          A short description of the dialog content.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose
                          render={<Button variant="outline">Cancel</Button>}
                        />
                        <Button>Save</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </DocTile>
                <DocTile label="Without close button">
                  <Dialog>
                    <DialogTrigger
                      render={<Button variant="outline">No close</Button>}
                    />
                    <DialogContent showCloseButton={false}>
                      <DialogHeader>
                        <DialogTitle>Dialog title</DialogTitle>
                        <DialogDescription>
                          Close using the footer action.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose
                          render={<Button variant="outline">Close</Button>}
                        />
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open">
                  <DocDialogPanel className="p-4">
                    <div className="space-y-1.5">
                      <p className="text-base font-medium text-foreground">
                        Dialog title
                      </p>
                      <p className="text-sm">
                        A short description of the dialog content.
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        Cancel
                      </Button>
                      <Button size="sm">Continue</Button>
                    </div>
                  </DocDialogPanel>
                </DocTile>
                <DocTile label="Open form">
                  <DocDialogPanel className="p-4">
                    <div className="space-y-1">
                      <p className="text-base font-medium text-foreground">
                        Create project
                      </p>
                      <p className="text-sm">
                        Start with a name and a short summary.
                      </p>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="space-y-1">
                        <p className="text-xs">Name</p>
                        <div className="rounded-xl border bg-background px-3 py-2 text-sm">
                          My project
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs">Summary</p>
                        <div className="h-12 rounded-xl border bg-background px-3 py-2 text-sm">
                          What is this for?
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        Cancel
                      </Button>
                      <Button size="sm">Create</Button>
                    </div>
                  </DocDialogPanel>
                </DocTile>
                <DocTile label="Open destructive">
                  <DocDialogPanel className="p-4">
                    <div className="space-y-1.5">
                      <p className="text-base font-medium text-foreground">
                        Delete project?
                      </p>
                      <p className="text-sm">
                        This permanently removes the project and its data.
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        Cancel
                      </Button>
                      <Button size="sm" variant="destructive">
                        Delete
                      </Button>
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
                  <h3 className="font-medium">Team members</h3>
                  <p className="text-sm">Invite people to this workspace.</p>
                </div>
                <Dialog>
                  <DialogTrigger render={<Button size="sm">Invite</Button>} />
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Invite teammate</DialogTitle>
                      <DialogDescription>
                        They will receive an email with a join link.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Field>
                        <FieldLabel htmlFor="invite-email">Email</FieldLabel>
                        <Input
                          id="invite-email"
                          type="email"
                          placeholder="you@example.com"
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="invite-message">
                          Message
                        </FieldLabel>
                        <Textarea
                          id="invite-message"
                          placeholder="Add a personal note (optional)"
                        />
                      </Field>
                    </div>
                    <DialogFooter>
                      <DialogClose
                        render={<Button variant="outline">Cancel</Button>}
                      />
                      <Button>Send invite</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
              <Separator className="my-5" />
              <div className="space-y-3">
                {["Ada Lovelace", "Linus Nyman", "Mika Kudo"].map((name) => (
                  <div key={name} className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">
                      {name}
                    </p>
                    <p className="text-xs">Member</p>
                  </div>
                ))}
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Types",
                values: ["Basic", "Form", "Destructive"],
              },
              {
                label: "Anatomy",
                values: [
                  "Overlay",
                  "Content",
                  "Header",
                  "Title",
                  "Description",
                  "Footer",
                ],
              },
              {
                label: "Close",
                values: ["With close button", "Without close button"],
              },
              {
                label: "State",
                values: ["Closed", "Open"],
              },
              {
                label: "Size",
                values: ["Default"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
