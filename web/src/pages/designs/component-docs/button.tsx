import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { ArrowRight, Plus } from "lucide-react"

export function ButtonDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Button"
      title="Buttons"
      description="A button is an interactive element that triggers an action."
      preview={<Button>Button</Button>}
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Sizes">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Large">
                  <Button size="lg">Button</Button>
                </DocTile>
                <DocTile label="Medium">
                  <Button>Button</Button>
                </DocTile>
                <DocTile label="Small">
                  <Button size="sm">Button</Button>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Primary">
                  <Button>Button</Button>
                </DocTile>
                <DocTile label="Secondary">
                  <Button variant="secondary">Button</Button>
                </DocTile>
                <DocTile label="Outline">
                  <Button variant="outline">Button</Button>
                </DocTile>
                <DocTile label="Ghost">
                  <Button variant="ghost">Button</Button>
                </DocTile>
                <DocTile label="Destructive">
                  <Button variant="destructive">Button</Button>
                </DocTile>
                <DocTile label="Link">
                  <Button variant="link">Button</Button>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Label Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <DocTile label="Text">
                  <Button>Button</Button>
                </DocTile>
                <DocTile label="Left icon + text">
                  <Button>
                    <Plus />
                    Button
                  </Button>
                </DocTile>
                <DocTile label="Right icon + text">
                  <Button>
                    Button
                    <ArrowRight />
                  </Button>
                </DocTile>
                <DocTile label="Icon">
                  <Button size="icon" aria-label="Add">
                    <Plus />
                  </Button>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Interactions">
              <div className="space-y-4">
                <p className="text-sm font-medium">States</p>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <DocTile label="Active">
                    <Button>Button</Button>
                  </DocTile>
                  <DocTile label="Hover">
                    <Button className="bg-primary/80">Button</Button>
                  </DocTile>
                  <DocTile label="Disabled">
                    <Button disabled>Button</Button>
                  </DocTile>
                </div>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-sm rounded-[2rem] bg-background p-4 shadow-xl">
              <div className="flex items-center justify-between px-2 pb-3">
                <p className="text-xs">9:41</p>
                <p className="text-xs">•••</p>
              </div>
              <div className="space-y-6 rounded-3xl bg-muted/40 p-5">
                <div className="space-y-2 text-center">
                  <h3 className="text-2xl font-medium">Title</h3>
                  <p className="text-sm">
                    A short description of what happens next.
                  </p>
                </div>
                <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-background text-2xl">
                  ✦
                </div>
                <div className="space-y-1 text-center">
                  <p className="font-medium">You're ready to go</p>
                  <p className="text-xs">Tap the button below to continue.</p>
                </div>
                <Button className="w-full">Get started</Button>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <DocSection
          title="On surfaces"
          description="The same button adapts to the surface it sits on."
        >
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex aspect-square items-center justify-center rounded-3xl bg-primary">
              <Button variant="secondary">Button</Button>
            </div>
            <div className="flex aspect-square items-center justify-center rounded-3xl bg-secondary">
              <Button>Button</Button>
            </div>
            <div className="flex aspect-square items-center justify-center rounded-3xl bg-muted">
              <Button variant="outline">Button</Button>
            </div>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Sizes",
                values: ["Large", "Medium", "Small", "Icon"],
              },
              {
                label: "Variants",
                values: [
                  "Primary",
                  "Secondary",
                  "Outline",
                  "Ghost",
                  "Destructive",
                  "Link",
                ],
              },
              {
                label: "State",
                values: ["Rest", "Hover", "Disabled"],
              },
              {
                label: "Label Type",
                values: [
                  "Text",
                  "Left icon + Text",
                  "Right icon + Text",
                  "Icon",
                ],
              },
              {
                label: "Text Value",
                values: ["Button (default text)"],
              },
              {
                label: "Icon",
                values: ["True", "False"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
