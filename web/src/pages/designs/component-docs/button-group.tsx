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
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Paperclip,
  Send,
  Underline,
} from "lucide-react"

export function ButtonGroupDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Button Group"
      title="Button Groups"
      description="A button group joins related actions into a single, compact control."
      preview={
        <ButtonGroup>
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </ButtonGroup>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Orientations">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Horizontal">
                  <ButtonGroup>
                    <Button variant="outline">Left</Button>
                    <Button variant="outline">Middle</Button>
                    <Button variant="outline">Right</Button>
                  </ButtonGroup>
                </DocTile>
                <DocTile label="Vertical">
                  <ButtonGroup orientation="vertical">
                    <Button variant="outline">Top</Button>
                    <Button variant="outline">Middle</Button>
                    <Button variant="outline">Bottom</Button>
                  </ButtonGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <ButtonGroup>
                    <Button>Left</Button>
                    <Button>Right</Button>
                  </ButtonGroup>
                </DocTile>
                <DocTile label="Secondary">
                  <ButtonGroup>
                    <Button variant="secondary">Left</Button>
                    <Button variant="secondary">Right</Button>
                  </ButtonGroup>
                </DocTile>
                <DocTile label="Outline">
                  <ButtonGroup>
                    <Button variant="outline">Left</Button>
                    <Button variant="outline">Right</Button>
                  </ButtonGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Label Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Text">
                  <ButtonGroup>
                    <Button variant="outline">One</Button>
                    <Button variant="outline">Two</Button>
                  </ButtonGroup>
                </DocTile>
                <DocTile label="Icon + text">
                  <ButtonGroup>
                    <Button variant="outline">
                      <Paperclip />
                      Attach
                    </Button>
                    <Button variant="outline">
                      <Send />
                      Send
                    </Button>
                  </ButtonGroup>
                </DocTile>
                <DocTile label="Icon">
                  <ButtonGroup>
                    <Button variant="outline" size="icon" aria-label="Bold">
                      <Bold />
                    </Button>
                    <Button variant="outline" size="icon" aria-label="Italic">
                      <Italic />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Underline"
                    >
                      <Underline />
                    </Button>
                  </ButtonGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With separator">
                  <ButtonGroup>
                    <Button variant="outline">Copy</Button>
                    <ButtonGroupSeparator />
                    <Button variant="outline">Paste</Button>
                  </ButtonGroup>
                </DocTile>
                <DocTile label="With text">
                  <ButtonGroup>
                    <ButtonGroupText>https://</ButtonGroupText>
                    <Button variant="outline">Copy</Button>
                  </ButtonGroup>
                </DocTile>
                <DocTile label="Split action">
                  <ButtonGroup>
                    <Button>Save</Button>
                    <Button variant="outline" size="icon" aria-label="More">
                      <Send />
                    </Button>
                  </ButtonGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Interactions">
              <div className="space-y-4">
                <p className="text-sm font-medium">States</p>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <DocTile label="Rest">
                    <ButtonGroup>
                      <Button variant="outline">Left</Button>
                      <Button variant="outline">Right</Button>
                    </ButtonGroup>
                  </DocTile>
                  <DocTile label="Disabled">
                    <ButtonGroup>
                      <Button variant="outline" disabled>
                        Left
                      </Button>
                      <Button variant="outline" disabled>
                        Right
                      </Button>
                    </ButtonGroup>
                  </DocTile>
                </div>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-background shadow-xl">
              <div className="flex items-center justify-between border-b p-4">
                <div className="space-y-1">
                  <h3 className="font-medium">Compose message</h3>
                  <p className="text-xs">Draft saved just now</p>
                </div>
                <Button size="sm">
                  <Send />
                  Send
                </Button>
              </div>
              <div className="space-y-4 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <ButtonGroup>
                    <Button variant="outline" size="icon" aria-label="Bold">
                      <Bold />
                    </Button>
                    <Button variant="outline" size="icon" aria-label="Italic">
                      <Italic />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Underline"
                    >
                      <Underline />
                    </Button>
                  </ButtonGroup>
                  <ButtonGroup>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Align left"
                    >
                      <AlignLeft />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Align center"
                    >
                      <AlignCenter />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Align right"
                    >
                      <AlignRight />
                    </Button>
                  </ButtonGroup>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Attach file"
                  >
                    <Paperclip />
                  </Button>
                </div>
                <div className="h-32 rounded-2xl bg-muted/40" />
                <div className="flex justify-end">
                  <ButtonGroup>
                    <Button variant="ghost">Discard</Button>
                    <Button>Send message</Button>
                  </ButtonGroup>
                </div>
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
                values: ["Horizontal", "Vertical"],
              },
              {
                label: "Variants",
                values: ["Primary", "Secondary", "Outline"],
              },
              {
                label: "Composition",
                values: [
                  "Text buttons",
                  "Icon buttons",
                  "With separator",
                  "With text",
                  "Split action",
                ],
              },
              {
                label: "State",
                values: ["Rest", "Disabled"],
              },
              {
                label: "Label Type",
                values: ["Text", "Icon + Text", "Icon"],
              },
              {
                label: "Corners",
                values: ["Shared radius between adjacent buttons"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
