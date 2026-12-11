import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import {
  Bell,
  ChevronRight,
  Download,
  FileText,
  Music,
  Star,
} from "lucide-react"

export function ItemDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Item"
      title="Items"
      description="An item is a flexible row for lists, members and file collections."
      preview={
        <Item variant="outline" className="w-full max-w-xs">
          <ItemMedia variant="icon">
            <Bell />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Notifications</ItemTitle>
            <ItemDescription>Manage your alerts.</ItemDescription>
          </ItemContent>
        </Item>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Variants">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Item className="w-full">
                    <ItemMedia variant="icon">
                      <Bell />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Notifications</ItemTitle>
                      <ItemDescription>Manage your alerts.</ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
                <DocTile label="Outline">
                  <Item variant="outline" className="w-full">
                    <ItemMedia variant="icon">
                      <Bell />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Notifications</ItemTitle>
                      <ItemDescription>Manage your alerts.</ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
                <DocTile label="Muted">
                  <Item variant="muted" className="w-full">
                    <ItemMedia variant="icon">
                      <Bell />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Notifications</ItemTitle>
                      <ItemDescription>Manage your alerts.</ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Sizes">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Item variant="outline" className="w-full">
                    <ItemMedia variant="icon">
                      <FileText />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Q3 report.pdf</ItemTitle>
                      <ItemDescription>2.4 MB</ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
                <DocTile label="Small">
                  <Item variant="outline" size="sm" className="w-full">
                    <ItemMedia variant="icon">
                      <FileText />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Q3 report.pdf</ItemTitle>
                      <ItemDescription>2.4 MB</ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
                <DocTile label="Extra small">
                  <Item variant="outline" size="xs" className="w-full">
                    <ItemMedia variant="icon">
                      <FileText />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Q3 report.pdf</ItemTitle>
                      <ItemDescription>2.4 MB</ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Media">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Icon">
                  <Item variant="outline" className="w-full">
                    <ItemMedia variant="icon">
                      <Music />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Now playing</ItemTitle>
                      <ItemDescription>Ambient study mix</ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
                <DocTile label="Avatar">
                  <Item variant="outline" className="w-full">
                    <ItemMedia>
                      <Avatar>
                        <AvatarFallback>AL</AvatarFallback>
                      </Avatar>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Ada Lovelace</ItemTitle>
                      <ItemDescription>Design lead</ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
                <DocTile label="Image">
                  <Item variant="outline" className="w-full">
                    <ItemMedia variant="image">
                      <div className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-secondary text-xs">
                        IMG
                      </div>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Cover image</ItemTitle>
                      <ItemDescription>1600 × 900</ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Structure">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With actions">
                  <Item variant="outline" className="w-full">
                    <ItemMedia variant="icon">
                      <Download />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Update available</ItemTitle>
                      <ItemDescription>Version 2.4 is ready.</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Button size="sm">Update</Button>
                    </ItemActions>
                  </Item>
                </DocTile>
                <DocTile label="With header">
                  <Item variant="outline" className="w-full">
                    <ItemHeader>
                      <ItemTitle>Billing</ItemTitle>
                      <Badge variant="outline">Pro</Badge>
                    </ItemHeader>
                    <ItemContent>
                      <ItemDescription>
                        Your plan renews on the 1st.
                      </ItemDescription>
                    </ItemContent>
                  </Item>
                </DocTile>
                <DocTile label="With footer">
                  <Item variant="outline" className="w-full">
                    <ItemContent>
                      <ItemTitle>Design review</ItemTitle>
                      <ItemDescription>Thursday at 10:00</ItemDescription>
                    </ItemContent>
                    <ItemFooter>
                      <span className="text-xs">5 attendees</span>
                      <Button size="sm" variant="outline">
                        Join
                      </Button>
                    </ItemFooter>
                  </Item>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-4 shadow-lg">
              <div className="flex items-center justify-between px-1 pb-3">
                <h3 className="font-medium">Team members</h3>
                <Badge variant="secondary">4</Badge>
              </div>
              <ItemGroup>
                {[
                  { name: "Ada Lovelace", role: "Design lead", initials: "AL" },
                  {
                    name: "Linus Nyman",
                    role: "Frontend engineer",
                    initials: "LN",
                  },
                  {
                    name: "Mika Kudo",
                    role: "Product manager",
                    initials: "MK",
                  },
                ].map((member) => (
                  <Item key={member.name} variant="outline">
                    <ItemMedia>
                      <Avatar>
                        <AvatarFallback>{member.initials}</AvatarFallback>
                      </Avatar>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{member.name}</ItemTitle>
                      <ItemDescription>{member.role}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Button size="icon-sm" variant="ghost" aria-label="Star">
                        <Star />
                      </Button>
                    </ItemActions>
                  </Item>
                ))}
                <ItemSeparator />
                <Item variant="muted" size="sm">
                  <ItemMedia variant="icon">
                    <Bell />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>Invite more people</ItemTitle>
                    <ItemDescription>Your team can grow.</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <ChevronRight />
                  </ItemActions>
                </Item>
              </ItemGroup>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Variants",
                values: ["Default", "Outline", "Muted"],
              },
              {
                label: "Sizes",
                values: ["Default", "sm", "xs"],
              },
              {
                label: "Media",
                values: ["Icon", "Avatar", "Image"],
              },
              {
                label: "Slots",
                values: [
                  "Header",
                  "Content",
                  "Title",
                  "Description",
                  "Actions",
                  "Footer",
                ],
              },
              {
                label: "Tokens",
                values: ["rounded-2xl", "border-border", "bg-muted/50"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
