import {
  ComponentDocLayout,
  DocDialogPanel,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Trash2 } from "lucide-react"

export function AlertDialogDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Alert Dialog"
      title="Alert Dialogs"
      description="An alert dialog interrupts the user to confirm a critical action."
      preview={
        <AlertDialog>
          <AlertDialogTrigger render={<Button>Delete</Button>} />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={<Button variant="outline">Show alert</Button>}
                    />
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Save changes?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Your edits will be visible to everyone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction>Save</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </DocTile>
                <DocTile label="Destructive">
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={
                        <Button variant="destructive">
                          <Trash2 />
                          Delete
                        </Button>
                      }
                    />
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogMedia className="bg-destructive/10 text-destructive">
                          <Trash2 />
                        </AlertDialogMedia>
                        <AlertDialogTitle>Delete project?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This permanently removes the project and its data.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction variant="destructive">
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With media">
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={<Button variant="outline">With media</Button>}
                    />
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogMedia>
                          <Trash2 />
                        </AlertDialogMedia>
                        <AlertDialogTitle>Remove item?</AlertDialogTitle>
                        <AlertDialogDescription>
                          You can restore it from the archive.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction>Remove</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </DocTile>
                <DocTile label="Text only">
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={<Button variant="outline">Text only</Button>}
                    />
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Continue?</AlertDialogTitle>
                        <AlertDialogDescription>
                          No media, just a title and description.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction>Continue</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </DocTile>
                <DocTile label="Compact size">
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={<Button variant="outline">Compact</Button>}
                    />
                    <AlertDialogContent size="sm">
                      <AlertDialogHeader>
                        <AlertDialogTitle>Discard draft?</AlertDialogTitle>
                        <AlertDialogDescription>
                          The draft will not be saved.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Keep</AlertDialogCancel>
                        <AlertDialogAction>Discard</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open">
                  <DocDialogPanel className="p-4">
                    <div className="space-y-1.5 text-center">
                      <p className="text-base font-medium text-foreground">
                        Save changes?
                      </p>
                      <p className="text-sm">
                        Your edits will be visible to everyone.
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        Cancel
                      </Button>
                      <Button size="sm">Save</Button>
                    </div>
                  </DocDialogPanel>
                </DocTile>
                <DocTile label="Open destructive">
                  <DocDialogPanel className="p-4">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                        <Trash2 className="size-5" />
                      </div>
                      <p className="text-base font-medium text-foreground">
                        Delete project?
                      </p>
                      <p className="text-sm">
                        This permanently removes the project.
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
            <div className="mx-auto w-full max-w-lg rounded-3xl bg-background p-6 shadow-xl">
              <div className="space-y-1">
                <h3 className="font-medium">Danger zone</h3>
                <p className="text-sm">Irreversible actions live here.</p>
              </div>
              <Separator className="my-5" />
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    Delete workspace
                  </p>
                  <p className="text-sm">
                    Remove the workspace and every project inside it.
                  </p>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger
                    render={
                      <Button variant="destructive" size="sm">
                        Delete
                      </Button>
                    }
                  />
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogMedia className="bg-destructive/10 text-destructive">
                        <Trash2 />
                      </AlertDialogMedia>
                      <AlertDialogTitle>
                        Delete this workspace?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        All projects, files, and members will be removed. This
                        cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction variant="destructive">
                        Delete workspace
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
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
                values: ["Default", "Destructive"],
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
                label: "Actions",
                values: ["Cancel + Confirm", "Confirm only"],
              },
              {
                label: "Media",
                values: ["True", "False"],
              },
              {
                label: "Size",
                values: ["Default", "Small"],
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
