import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { AtSign, Mail, Search, Send } from "lucide-react"

export function InputGroupDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Input Group"
      title="Input Groups"
      description="An input group attaches icons, buttons and text to an input field."
      preview={
        <InputGroup className="w-full max-w-xs">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search projects..." />
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Addons">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Leading icon">
                  <InputGroup className="w-full">
                    <InputGroupAddon>
                      <Search />
                    </InputGroupAddon>
                    <InputGroupInput placeholder="Search..." />
                  </InputGroup>
                </DocTile>
                <DocTile label="Trailing icon">
                  <InputGroup className="w-full">
                    <InputGroupInput placeholder="Search..." />
                    <InputGroupAddon align="inline-end">
                      <Search />
                    </InputGroupAddon>
                  </InputGroup>
                </DocTile>
                <DocTile label="Leading text">
                  <InputGroup className="w-full">
                    <InputGroupAddon>
                      <InputGroupText>
                        <AtSign />
                      </InputGroupText>
                    </InputGroupAddon>
                    <InputGroupInput placeholder="username" />
                  </InputGroup>
                </DocTile>
                <DocTile label="Trailing button">
                  <InputGroup className="w-full">
                    <InputGroupInput placeholder="Message..." />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton size="icon-xs" aria-label="Send">
                        <Send />
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </DocTile>
                <DocTile label="Both sides">
                  <InputGroup className="w-full">
                    <InputGroupAddon>
                      <Mail />
                    </InputGroupAddon>
                    <InputGroupInput placeholder="ada@example.com" />
                    <InputGroupAddon align="inline-end">
                      <Kbd>↵</Kbd>
                    </InputGroupAddon>
                  </InputGroup>
                </DocTile>
                <DocTile label="Shortcut">
                  <InputGroup className="w-full">
                    <InputGroupAddon>
                      <Search />
                    </InputGroupAddon>
                    <InputGroupInput placeholder="Search..." />
                    <InputGroupAddon align="inline-end">
                      <Kbd>⌘K</Kbd>
                    </InputGroupAddon>
                  </InputGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Block layout">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Block start">
                  <InputGroup className="w-full">
                    <InputGroupAddon align="block-start">
                      <Label htmlFor="group-email">Email</Label>
                    </InputGroupAddon>
                    <InputGroupInput
                      id="group-email"
                      placeholder="ada@example.com"
                    />
                  </InputGroup>
                </DocTile>
                <DocTile label="Block end">
                  <InputGroup className="w-full">
                    <InputGroupInput placeholder="ada@example.com" />
                    <InputGroupAddon align="block-end">
                      <InputGroupText className="text-xs">
                        We never share your email.
                      </InputGroupText>
                      <InputGroupButton
                        size="xs"
                        variant="outline"
                        className="ml-auto"
                      >
                        Verify
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </DocTile>
                <DocTile label="Textarea">
                  <InputGroup className="w-full">
                    <InputGroupTextarea placeholder="Write a message..." />
                    <InputGroupAddon align="block-end">
                      <InputGroupText className="text-xs">
                        Markdown supported
                      </InputGroupText>
                      <InputGroupButton size="xs" className="ml-auto">
                        Send
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Focus">
                  <InputGroup className="w-full border-ring ring-3 ring-ring/30">
                    <InputGroupAddon>
                      <Search />
                    </InputGroupAddon>
                    <InputGroupInput defaultValue="iroha" />
                  </InputGroup>
                </DocTile>
                <DocTile label="Disabled">
                  <InputGroup className="w-full opacity-50">
                    <InputGroupAddon>
                      <Search />
                    </InputGroupAddon>
                    <InputGroupInput placeholder="Search..." disabled />
                  </InputGroup>
                </DocTile>
                <DocTile label="Invalid">
                  <InputGroup className="w-full border-destructive ring-3 ring-destructive/20">
                    <InputGroupAddon>
                      <Mail />
                    </InputGroupAddon>
                    <InputGroupInput defaultValue="ada@" aria-invalid />
                  </InputGroup>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md space-y-4">
              <div className="rounded-3xl bg-background p-4 shadow-lg">
                <div className="space-y-2">
                  <Label htmlFor="invite-email">Invite teammate</Label>
                  <InputGroup>
                    <InputGroupAddon>
                      <Mail />
                    </InputGroupAddon>
                    <InputGroupInput
                      id="invite-email"
                      placeholder="teammate@example.com"
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton size="xs">Send</InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                  <p className="text-xs">They will get an email invitation.</p>
                </div>
              </div>
              <div className="rounded-3xl bg-background p-4 shadow-lg">
                <div className="space-y-2">
                  <Label htmlFor="composer">Message</Label>
                  <InputGroup>
                    <InputGroupTextarea
                      id="composer"
                      placeholder="Write a reply..."
                      className="min-h-20"
                    />
                    <InputGroupAddon align="block-end">
                      <InputGroupText className="text-xs">
                        Press ⌘↵ to send
                      </InputGroupText>
                      <InputGroupButton size="xs" className="ml-auto">
                        <Send />
                        Send
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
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
                label: "Height",
                values: ["36px", "Auto with block addons"],
              },
              {
                label: "Addon align",
                values: [
                  "inline-start",
                  "inline-end",
                  "block-start",
                  "block-end",
                ],
              },
              {
                label: "Addon content",
                values: ["Icon", "Text", "Button", "Kbd"],
              },
              {
                label: "States",
                values: ["Default", "Focus", "Disabled", "Invalid"],
              },
              {
                label: "Tokens",
                values: ["bg-input/50", "border-ring", "text-muted-foreground"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
