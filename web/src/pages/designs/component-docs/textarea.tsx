import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import type { Design } from "@/store/use-design"
import { Paperclip, Smile } from "lucide-react"

export function TextareaDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Textarea"
      title="Textareas"
      description="A textarea collects multi-line text and grows with the content the user writes."
      preview={
        <Textarea
          placeholder="Share your feedback..."
          className="w-full max-w-xs"
        />
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Textarea
                    placeholder="Write a message..."
                    className="w-full"
                  />
                </DocTile>
                <DocTile label="Filled">
                  <Textarea
                    defaultValue="Looks good to me. Ship it on Friday."
                    className="w-full"
                  />
                </DocTile>
                <DocTile label="Focus">
                  <Textarea
                    defaultValue="Looks good to me."
                    className="w-full border-ring ring-3 ring-ring/30"
                  />
                </DocTile>
                <DocTile label="Disabled">
                  <Textarea
                    defaultValue="This field is locked."
                    disabled
                    className="w-full"
                  />
                </DocTile>
                <DocTile label="Invalid">
                  <Textarea
                    placeholder="Add a comment"
                    aria-invalid
                    className="w-full"
                  />
                </DocTile>
                <DocTile label="Read only">
                  <Textarea
                    defaultValue="Approved by the design team."
                    readOnly
                    className="w-full"
                  />
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With label">
                  <div className="w-full space-y-2">
                    <Label htmlFor="textarea-note">Note</Label>
                    <Textarea id="textarea-note" placeholder="What changed?" />
                  </div>
                </DocTile>
                <DocTile label="With hint">
                  <div className="w-full space-y-2">
                    <Label htmlFor="textarea-bio">Bio</Label>
                    <Textarea
                      id="textarea-bio"
                      placeholder="Tell us about yourself"
                    />
                    <p className="text-xs">Short and friendly works best.</p>
                  </div>
                </DocTile>
                <DocTile label="With count">
                  <div className="w-full space-y-2">
                    <Label htmlFor="textarea-count">Summary</Label>
                    <Textarea
                      id="textarea-count"
                      defaultValue="Design tokens keep every surface in sync."
                    />
                    <p className="text-right text-xs">42 / 200</p>
                  </div>
                </DocTile>
                <DocTile label="Required">
                  <div className="w-full space-y-2">
                    <div className="flex items-center gap-1">
                      <Label htmlFor="textarea-required">Reason</Label>
                      <span className="text-destructive">*</span>
                    </div>
                    <Textarea
                      id="textarea-required"
                      placeholder="Explain the request"
                    />
                  </div>
                </DocTile>
                <DocTile label="With error">
                  <div className="w-full space-y-2">
                    <Label htmlFor="textarea-error">Comment</Label>
                    <Textarea
                      id="textarea-error"
                      placeholder="Add a comment"
                      aria-invalid
                    />
                    <p className="text-xs text-destructive">
                      A comment is required.
                    </p>
                  </div>
                </DocTile>
                <DocTile label="Long content">
                  <Textarea
                    defaultValue="Iroha keeps color, type and spacing aligned across every product surface. Longer values grow the field instead of adding an inner scrollbar, so the whole message stays in view while the user writes."
                    className="w-full"
                  />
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
                <h3 className="font-medium">Send feedback</h3>
                <p className="text-sm">Tell us how the new editor feels.</p>
              </div>
              <div className="mt-4 space-y-2">
                <Label htmlFor="feedback-message">Message</Label>
                <Textarea
                  id="feedback-message"
                  defaultValue="The new spacing scale is a big improvement. Dragging panels feels smooth, and the type hierarchy is much clearer on small screens."
                  className="min-h-28"
                />
              </div>
              <div className="mt-3 flex items-center gap-1">
                <Button size="icon-sm" variant="ghost" aria-label="Attach file">
                  <Paperclip />
                </Button>
                <Button size="icon-sm" variant="ghost" aria-label="Add emoji">
                  <Smile />
                </Button>
                <p className="ml-auto text-xs">0 / 500</p>
              </div>
              <Separator className="my-4" />
              <div className="flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Send</Button>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Min height",
                values: ["64px"],
              },
              {
                label: "Radius",
                values: ["2xl"],
              },
              {
                label: "Padding",
                values: ["12px"],
              },
              {
                label: "Sizing",
                values: ["field-sizing-content", "Auto grow"],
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
                label: "Tokens",
                values: ["bg-input/50", "border-ring", "text-destructive"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
