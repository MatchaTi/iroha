import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import {
  Coffee,
  Image as ImageIcon,
  MoreHorizontal,
  ShoppingBag,
} from "lucide-react"

const PRODUCTS = [
  {
    name: "Everyday Tote",
    category: "Canvas · Natural",
    price: "$48.00",
    oldPrice: "$60.00",
    badge: "New",
    badgeVariant: "success" as const,
    icon: ShoppingBag,
  },
  {
    name: "Ceramic Mug",
    category: "Stoneware · Sand",
    price: "$24.00",
    oldPrice: "$32.00",
    badge: "-25%",
    badgeVariant: "warning" as const,
    icon: Coffee,
  },
]

export function CardDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Card"
      title="Cards"
      description="A card groups related content and actions in a single surface."
      preview={
        <Card className="w-full gap-0 py-0 pb-6">
          <AspectRatio ratio={16 / 10} className="bg-muted" />
          <CardHeader className="pt-3">
            <CardTitle className="text-sm">Everyday Tote</CardTitle>
            <CardDescription className="text-xs">Canvas</CardDescription>
            <CardAction>
              <p className="text-sm font-medium text-foreground">$48</p>
            </CardAction>
          </CardHeader>
        </Card>
      }
      previewClassName="h-64 w-64 p-4 lg:h-72 lg:w-72"
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Anatomy">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Header + content">
                  <Card className="w-full">
                    <CardHeader>
                      <CardTitle>Card title</CardTitle>
                      <CardDescription>Supporting description.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">Card content.</p>
                    </CardContent>
                  </Card>
                </DocTile>
                <DocTile label="With footer">
                  <Card className="w-full">
                    <CardHeader>
                      <CardTitle>Card title</CardTitle>
                      <CardDescription>Supporting description.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">Card content.</p>
                    </CardContent>
                    <CardFooter>
                      <Button size="sm" className="w-full">
                        Continue
                      </Button>
                    </CardFooter>
                  </Card>
                </DocTile>
                <DocTile label="With action">
                  <Card className="w-full">
                    <CardHeader>
                      <CardTitle>Card title</CardTitle>
                      <CardDescription>Supporting description.</CardDescription>
                      <CardAction>
                        <Button size="icon" variant="ghost" aria-label="More">
                          <MoreHorizontal />
                        </Button>
                      </CardAction>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">Card content.</p>
                    </CardContent>
                  </Card>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Sizes">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Card className="w-full">
                    <CardHeader>
                      <CardTitle>Default card</CardTitle>
                      <CardDescription>Standard spacing.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">Card content.</p>
                    </CardContent>
                  </Card>
                </DocTile>
                <DocTile label="Small">
                  <Card size="sm" className="w-full">
                    <CardHeader>
                      <CardTitle>Small card</CardTitle>
                      <CardDescription>Compact spacing.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">Card content.</p>
                    </CardContent>
                  </Card>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With media">
                  <Card className="w-full gap-0 py-0 pb-6">
                    <AspectRatio ratio={16 / 9} className="bg-muted">
                      <div className="flex size-full items-center justify-center">
                        <ImageIcon className="size-5" />
                      </div>
                    </AspectRatio>
                    <CardHeader className="pt-4">
                      <CardTitle>Card title</CardTitle>
                      <CardDescription>Supporting description.</CardDescription>
                    </CardHeader>
                  </Card>
                </DocTile>
                <DocTile label="With badge">
                  <Card className="w-full">
                    <CardHeader>
                      <CardTitle>Card title</CardTitle>
                      <CardDescription>Supporting description.</CardDescription>
                      <CardAction>
                        <Badge variant="success">Active</Badge>
                      </CardAction>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">Card content.</p>
                    </CardContent>
                  </Card>
                </DocTile>
                <DocTile label="Interactive">
                  <Card className="w-full cursor-pointer transition-colors hover:bg-muted/40">
                    <CardHeader>
                      <CardTitle>Card title</CardTitle>
                      <CardDescription>Supporting description.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">Hover to highlight the card.</p>
                    </CardContent>
                  </Card>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto grid w-full max-w-xl gap-6 sm:grid-cols-2">
              {PRODUCTS.map((product) => {
                const Icon = product.icon

                return (
                  <Card key={product.name} className="gap-0 py-0 pb-6">
                    <div className="relative">
                      <AspectRatio ratio={1} className="bg-muted">
                        <div className="flex size-full items-center justify-center">
                          <Icon className="size-10" />
                        </div>
                      </AspectRatio>
                      <div className="absolute top-3 left-3">
                        <Badge variant={product.badgeVariant}>
                          {product.badge}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader className="pt-4">
                      <CardTitle>{product.name}</CardTitle>
                      <CardDescription>{product.category}</CardDescription>
                      <CardAction>
                        <div className="text-right">
                          <p className="font-medium text-foreground">
                            {product.price}
                          </p>
                          <p className="text-xs line-through">
                            {product.oldPrice}
                          </p>
                        </div>
                      </CardAction>
                    </CardHeader>
                  </Card>
                )
              })}
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Anatomy",
                values: [
                  "Header",
                  "Title",
                  "Description",
                  "Action",
                  "Content",
                  "Footer",
                ],
              },
              {
                label: "Sizes",
                values: ["Default", "Small"],
              },
              {
                label: "Composition",
                values: ["Media", "Badge", "Interactive", "Footer action"],
              },
              {
                label: "State",
                values: ["Rest", "Hover"],
              },
              {
                label: "Surface",
                values: ["Card background", "Rounded", "Shadow", "Ring"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
