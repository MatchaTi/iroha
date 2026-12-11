import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"

export function InputDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Input"
      title="Inputs"
      description="An input collects a single line of text from the user."
      preview={<Input placeholder="Email" className="w-full max-w-xs" />}
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Input placeholder="Email" className="w-full" />
                </DocTile>
                <DocTile label="Filled">
                  <Input defaultValue="ada@example.com" className="w-full" />
                </DocTile>
                <DocTile label="Focus">
                  <Input
                    defaultValue="ada@example.com"
                    className="w-full border-ring ring-3 ring-ring/30"
                  />
                </DocTile>
                <DocTile label="Disabled">
                  <Input
                    defaultValue="ada@example.com"
                    disabled
                    className="w-full"
                  />
                </DocTile>
                <DocTile label="Invalid">
                  <Input defaultValue="ada@" aria-invalid className="w-full" />
                </DocTile>
                <DocTile label="Read only">
                  <Input
                    defaultValue="ada@example.com"
                    readOnly
                    className="w-full"
                  />
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Content">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With label">
                  <div className="w-full space-y-2">
                    <Label htmlFor="input-name">Name</Label>
                    <Input id="input-name" placeholder="Ada Lovelace" />
                  </div>
                </DocTile>
                <DocTile label="With hint">
                  <div className="w-full space-y-2">
                    <Label htmlFor="input-email">Email</Label>
                    <Input
                      id="input-email"
                      type="email"
                      placeholder="ada@example.com"
                    />
                    <p className="text-xs">
                      We only use this for account updates.
                    </p>
                  </div>
                </DocTile>
                <DocTile label="With error">
                  <div className="w-full space-y-2">
                    <Label htmlFor="input-error">Email</Label>
                    <Input id="input-error" defaultValue="ada@" aria-invalid />
                    <p className="text-xs text-destructive">
                      Enter a valid email address.
                    </p>
                  </div>
                </DocTile>
                <DocTile label="Search">
                  <Input
                    type="search"
                    placeholder="Search projects..."
                    className="w-full"
                  />
                </DocTile>
                <DocTile label="Password">
                  <Input
                    type="password"
                    defaultValue="correct horse"
                    className="w-full"
                  />
                </DocTile>
                <DocTile label="File">
                  <Input type="file" className="w-full pt-1.5" />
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
                <h3 className="font-medium">Account details</h3>
                <p className="text-sm">
                  Update the information on your profile.
                </p>
              </div>
              <div className="mt-5 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="account-name">Name</Label>
                  <Input id="account-name" defaultValue="Ada Lovelace" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="account-email">Email</Label>
                  <Input
                    id="account-email"
                    type="email"
                    defaultValue="ada@example.com"
                  />
                  <p className="text-xs">Used for sign in and receipts.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="account-role">Role</Label>
                  <Input id="account-role" placeholder="Design lead" />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Save changes</Button>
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
                values: ["Full"],
              },
              {
                label: "States",
                values: [
                  "Default",
                  "Focus",
                  "Disabled",
                  "Invalid",
                  "Read only",
                ],
              },
              {
                label: "Types",
                values: ["Text", "Email", "Password", "Search", "File"],
              },
              {
                label: "Tokens",
                values: ["bg-input/50", "border-ring", "text-foreground"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
