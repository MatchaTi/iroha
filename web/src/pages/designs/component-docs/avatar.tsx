import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { User } from "lucide-react"

const IMAGE_SRC =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#6366f1"/></svg>'
  )

export function AvatarDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Avatar"
      title="Avatars"
      description="An avatar represents a person or entity with an image or initials."
      preview={
        <Avatar size="lg">
          <AvatarImage src={IMAGE_SRC} alt="Iroha" />
          <AvatarFallback>IR</AvatarFallback>
        </Avatar>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Sizes">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Small">
                  <Avatar size="sm">
                    <AvatarFallback>SM</AvatarFallback>
                  </Avatar>
                </DocTile>
                <DocTile label="Default">
                  <Avatar>
                    <AvatarFallback>DF</AvatarFallback>
                  </Avatar>
                </DocTile>
                <DocTile label="Large">
                  <Avatar size="lg">
                    <AvatarFallback>LG</AvatarFallback>
                  </Avatar>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Content">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Image">
                  <Avatar size="lg">
                    <AvatarImage src={IMAGE_SRC} alt="Iroha" />
                    <AvatarFallback>IR</AvatarFallback>
                  </Avatar>
                </DocTile>
                <DocTile label="Initials">
                  <Avatar size="lg">
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                </DocTile>
                <DocTile label="Icon">
                  <Avatar size="lg">
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  </Avatar>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With status">
                  <Avatar size="lg">
                    <AvatarFallback>AD</AvatarFallback>
                    <AvatarBadge className="bg-emerald-500" />
                  </Avatar>
                </DocTile>
                <DocTile label="Group">
                  <AvatarGroup>
                    <Avatar>
                      <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback>LN</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback>MK</AvatarFallback>
                    </Avatar>
                    <AvatarGroupCount>+4</AvatarGroupCount>
                  </AvatarGroup>
                </DocTile>
                <DocTile label="With label">
                  <div className="flex items-center gap-2">
                    <Avatar>
                      <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-foreground">
                        Ada Lovelace
                      </p>
                      <p className="text-xs">Product designer</p>
                    </div>
                  </div>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-lg rounded-3xl bg-background p-5 shadow-xl">
              <div className="flex items-start gap-3">
                <Avatar>
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground">
                      Ada Lovelace
                    </p>
                    <Badge variant="secondary">Author</Badge>
                  </div>
                  <p className="text-sm">
                    The new spacing scale feels much more consistent.
                  </p>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex items-start gap-3">
                <Avatar>
                  <AvatarFallback>LN</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    Linus Nyman
                  </p>
                  <p className="text-sm">
                    Agreed, it reads better at every size.
                  </p>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex items-center gap-2">
                <AvatarGroup>
                  <Avatar size="sm">
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                  <Avatar size="sm">
                    <AvatarFallback>LN</AvatarFallback>
                  </Avatar>
                  <Avatar size="sm">
                    <AvatarFallback>MK</AvatarFallback>
                  </Avatar>
                </AvatarGroup>
                <p className="text-xs">3 people in this thread</p>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Sizes",
                values: ["Small", "Default", "Large"],
              },
              {
                label: "Content",
                values: ["Image", "Initials", "Icon"],
              },
              {
                label: "Composition",
                values: ["Status badge", "Group", "With label"],
              },
              {
                label: "Shape",
                values: ["Circle"],
              },
              {
                label: "Fallback",
                values: ["Initials", "Icon", "Empty"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
