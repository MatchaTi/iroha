import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import type { Design } from "@/store/use-design"

export function FieldDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Field"
      title="Fields"
      description="A field pairs a label, control, and helper text into one accessible unit."
      preview={
        <Field className="w-full">
          <FieldLabel htmlFor="field-preview">Email</FieldLabel>
          <Input id="field-preview" placeholder="you@example.com" />
          <FieldDescription>We will never share it.</FieldDescription>
        </Field>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Orientations">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Vertical">
                  <Field className="w-full">
                    <FieldLabel htmlFor="field-email">Email</FieldLabel>
                    <Input id="field-email" placeholder="you@example.com" />
                    <FieldDescription>
                      Use your work email address.
                    </FieldDescription>
                  </Field>
                </DocTile>
                <DocTile label="Horizontal">
                  <Field orientation="horizontal" className="w-full">
                    <Switch id="field-notify" defaultChecked />
                    <FieldContent>
                      <FieldLabel htmlFor="field-notify">
                        Notifications
                      </FieldLabel>
                      <FieldDescription>
                        Get updates about your projects.
                      </FieldDescription>
                    </FieldContent>
                  </Field>
                </DocTile>
                <DocTile label="With textarea">
                  <Field className="w-full">
                    <FieldLabel htmlFor="field-bio">Bio</FieldLabel>
                    <Textarea
                      id="field-bio"
                      placeholder="Tell us about yourself"
                    />
                    <FieldDescription>Maximum 160 characters.</FieldDescription>
                  </Field>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Field className="w-full">
                    <FieldLabel htmlFor="field-default">Name</FieldLabel>
                    <Input id="field-default" placeholder="Ada Lovelace" />
                  </Field>
                </DocTile>
                <DocTile label="Error">
                  <Field data-invalid="true" className="w-full">
                    <FieldLabel htmlFor="field-error">Email</FieldLabel>
                    <Input
                      id="field-error"
                      aria-invalid
                      defaultValue="not-an-email"
                    />
                    <FieldError>Enter a valid email address.</FieldError>
                  </Field>
                </DocTile>
                <DocTile label="Disabled">
                  <Field
                    data-disabled="true"
                    data-invalid="false"
                    className="w-full"
                  >
                    <FieldLabel htmlFor="field-disabled">Workspace</FieldLabel>
                    <Input
                      id="field-disabled"
                      defaultValue="Iroha team"
                      disabled
                    />
                    <FieldDescription>Managed by your admin.</FieldDescription>
                  </Field>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2">
                <DocTile label="Field set">
                  <FieldSet className="w-full">
                    <FieldLegend>Profile</FieldLegend>
                    <FieldGroup>
                      <Field>
                        <FieldLabel htmlFor="set-name">Name</FieldLabel>
                        <Input id="set-name" placeholder="Ada Lovelace" />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="set-email">Email</FieldLabel>
                        <Input id="set-email" placeholder="you@example.com" />
                      </Field>
                    </FieldGroup>
                  </FieldSet>
                </DocTile>
                <DocTile label="With separator">
                  <FieldSet className="w-full">
                    <FieldLegend>Sign in</FieldLegend>
                    <FieldGroup>
                      <Field>
                        <FieldLabel htmlFor="sep-email">Email</FieldLabel>
                        <Input id="sep-email" placeholder="you@example.com" />
                      </Field>
                      <FieldSeparator>or</FieldSeparator>
                      <Field>
                        <FieldLabel htmlFor="sep-password">Password</FieldLabel>
                        <Input
                          id="sep-password"
                          type="password"
                          placeholder="••••••••"
                        />
                      </Field>
                    </FieldGroup>
                  </FieldSet>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-6 shadow-xl">
              <FieldSet>
                <FieldLegend>Account settings</FieldLegend>
                <FieldDescription>
                  Update your name and how we contact you.
                </FieldDescription>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="settings-name">Full name</FieldLabel>
                    <Input id="settings-name" defaultValue="Ada Lovelace" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="settings-email">Email</FieldLabel>
                    <Input
                      id="settings-email"
                      type="email"
                      defaultValue="ada@example.com"
                    />
                    <FieldDescription>
                      We will send a confirmation link.
                    </FieldDescription>
                  </Field>
                  <Field orientation="horizontal">
                    <Switch id="settings-updates" defaultChecked />
                    <FieldContent>
                      <FieldLabel htmlFor="settings-updates">
                        Product updates
                      </FieldLabel>
                      <FieldDescription>
                        Occasional news about new features.
                      </FieldDescription>
                    </FieldContent>
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Separator className="my-5" />
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm">
                  Cancel
                </Button>
                <Button size="sm">Save changes</Button>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Orientations",
                values: ["Vertical", "Horizontal", "Responsive"],
              },
              {
                label: "Anatomy",
                values: ["Field", "Label", "Control", "Description", "Error"],
              },
              {
                label: "State",
                values: ["Default", "Error", "Disabled"],
              },
              {
                label: "Composition",
                values: ["Field set", "Field group", "Separator"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
