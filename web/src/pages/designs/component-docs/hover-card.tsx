import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocOverlayPanel,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { CalendarDays, MapPin, Sparkles } from "lucide-react"

function ProfilePreview() {
  return (
    <div className="flex items-start gap-3">
      <Avatar size="lg">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">Ada Lovelace</p>
        <p className="text-sm">@ada</p>
        <p className="text-sm">
          Designing the tools that help teams ship calmer products.
        </p>
      </div>
    </div>
  )
}

export function HoverCardDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Hover Card"
      title="Hover Cards"
      description="A hover card reveals a short preview when the pointer rests on a trigger."
      preview={
        <HoverCard>
          <HoverCardTrigger
            render={
              <Button variant="link" size="sm">
                Hover me
              </Button>
            }
          />
          <HoverCardContent>
            <ProfilePreview />
          </HoverCardContent>
        </HoverCard>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Trigger">
                  <HoverCard>
                    <HoverCardTrigger
                      render={
                        <Button variant="link" size="sm">
                          Hover me
                        </Button>
                      }
                    />
                    <HoverCardContent>
                      <ProfilePreview />
                    </HoverCardContent>
                  </HoverCard>
                </DocTile>
                <DocTile label="With avatar">
                  <HoverCard>
                    <HoverCardTrigger
                      render={<Button variant="outline">@ada</Button>}
                    />
                    <HoverCardContent>
                      <ProfilePreview />
                    </HoverCardContent>
                  </HoverCard>
                </DocTile>
                <DocTile label="Rich content">
                  <HoverCard>
                    <HoverCardTrigger
                      render={
                        <Button variant="link" size="sm">
                          Iroha
                        </Button>
                      }
                    />
                    <HoverCardContent>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">
                          Iroha Design System
                        </p>
                        <p className="text-sm">
                          Tokens, primitives and patterns for product teams.
                        </p>
                        <div className="flex items-center gap-2 text-xs">
                          <Sparkles className="size-3.5" />
                          <span>12k stars</span>
                        </div>
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open profile">
                  <DocOverlayPanel className="w-60 p-4">
                    <ProfilePreview />
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with actions">
                  <DocOverlayPanel className="w-60 p-4">
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarFallback>LN</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          Linus Nyman
                        </p>
                        <p className="text-sm">@linus</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm">
                      Frontend engineer working on the editor.
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm">Follow</Button>
                      <Button size="sm" variant="outline">
                        Message
                      </Button>
                    </div>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open metadata">
                  <DocOverlayPanel className="w-60 p-4">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        Design review
                      </p>
                      <p className="text-sm">
                        Weekly sync for the design team.
                      </p>
                    </div>
                    <div className="mt-3 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="size-3.5" />
                        <span>Every Thursday</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="size-3.5" />
                        <span>Studio room</span>
                      </div>
                    </div>
                  </DocOverlayPanel>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md space-y-3">
              <div className="flex items-center justify-between gap-4 rounded-3xl bg-background p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>AL</AvatarFallback>
                  </Avatar>
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-foreground">
                      Ada Lovelace
                    </p>
                    <p className="text-sm">Design lead</p>
                  </div>
                </div>
                <HoverCard>
                  <HoverCardTrigger
                    render={
                      <Button size="sm" variant="outline">
                        Preview
                      </Button>
                    }
                  />
                  <HoverCardContent>
                    <ProfilePreview />
                  </HoverCardContent>
                </HoverCard>
              </div>
              <DocOverlayPanel className="mx-auto w-72 p-4">
                <ProfilePreview />
              </DocOverlayPanel>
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
                label: "Placement",
                values: ["Top", "Bottom", "Left", "Right"],
              },
              {
                label: "Content",
                values: ["Profile", "Metadata", "Rich content"],
              },
              {
                label: "Trigger",
                values: ["Pointer hover", "Focus"],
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
