import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocOverlayPanel,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import {
  BookOpen,
  Boxes,
  Compass,
  Layers,
  LayoutGrid,
  Palette,
  Sparkles,
  Zap,
} from "lucide-react"

export function NavigationMenuDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Navigation Menu"
      title="Navigation Menus"
      description="A navigation menu exposes grouped links and rich panels from a top-level bar."
      preview={
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">Home</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">Docs</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">Pricing</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Links">
                  <NavigationMenu>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuLink href="#">Home</NavigationMenuLink>
                      </NavigationMenuItem>
                      <NavigationMenuItem>
                        <NavigationMenuLink href="#">Docs</NavigationMenuLink>
                      </NavigationMenuItem>
                      <NavigationMenuItem>
                        <NavigationMenuLink href="#">
                          Pricing
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                </DocTile>
                <DocTile label="Active link">
                  <NavigationMenu>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuLink href="#" className="bg-muted/50">
                          Home
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                      <NavigationMenuItem>
                        <NavigationMenuLink href="#">Docs</NavigationMenuLink>
                      </NavigationMenuItem>
                      <NavigationMenuItem>
                        <NavigationMenuLink href="#">
                          Pricing
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                </DocTile>
                <DocTile label="With trigger">
                  <NavigationMenu>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="grid w-56 gap-1 p-1">
                            <NavigationMenuLink href="#">
                              <Boxes />
                              Components
                            </NavigationMenuLink>
                            <NavigationMenuLink href="#">
                              <Palette />
                              Tokens
                            </NavigationMenuLink>
                            <NavigationMenuLink href="#">
                              <Layers />
                              Templates
                            </NavigationMenuLink>
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                </DocTile>
                <DocTile label="With descriptions">
                  <NavigationMenu>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="w-64 space-y-1 p-1">
                            <NavigationMenuLink href="#">
                              <BookOpen />
                              <div className="space-y-0.5">
                                <p className="text-sm font-medium text-foreground">
                                  Guides
                                </p>
                                <p className="text-xs">Step by step setup.</p>
                              </div>
                            </NavigationMenuLink>
                            <NavigationMenuLink href="#">
                              <Compass />
                              <div className="space-y-0.5">
                                <p className="text-sm font-medium text-foreground">
                                  Examples
                                </p>
                                <p className="text-xs">
                                  Real product patterns.
                                </p>
                              </div>
                            </NavigationMenuLink>
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                </DocTile>
                <DocTile label="Two columns">
                  <NavigationMenu>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>Product</NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="grid w-72 grid-cols-2 gap-1 p-1">
                            {[
                              "Components",
                              "Tokens",
                              "Patterns",
                              "Templates",
                            ].map((item) => (
                              <NavigationMenuLink key={item} href="#">
                                <LayoutGrid />
                                {item}
                              </NavigationMenuLink>
                            ))}
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                </DocTile>
                <DocTile label="Featured">
                  <NavigationMenu>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>
                          What&apos;s new
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="w-64 space-y-2 p-3">
                            <div className="flex items-center gap-2">
                              <Sparkles className="size-4" />
                              <p className="text-sm font-medium text-foreground">
                                Design tokens v2
                              </p>
                            </div>
                            <p className="text-xs">
                              Dark mode, radius and elevation are now exported.
                            </p>
                            <NavigationMenuLink href="#">
                              <Zap />
                              Read the release notes
                            </NavigationMenuLink>
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open links">
                  <DocOverlayPanel className="w-52">
                    <div className="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium text-foreground">
                      <Boxes className="size-4" />
                      Components
                    </div>
                    <div className="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium text-foreground">
                      <Palette className="size-4" />
                      Tokens
                    </div>
                    <div className="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium text-foreground">
                      <Layers className="size-4" />
                      Templates
                    </div>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with descriptions">
                  <DocOverlayPanel className="w-60">
                    <div className="space-y-2 rounded-2xl px-3 py-2">
                      <div className="flex items-center gap-2">
                        <BookOpen className="size-4" />
                        <p className="text-sm font-medium text-foreground">
                          Guides
                        </p>
                      </div>
                      <p className="text-xs">Step by step setup.</p>
                    </div>
                    <div className="space-y-2 rounded-2xl px-3 py-2">
                      <div className="flex items-center gap-2">
                        <Compass className="size-4" />
                        <p className="text-sm font-medium text-foreground">
                          Examples
                        </p>
                      </div>
                      <p className="text-xs">Real product patterns.</p>
                    </div>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open featured">
                  <DocOverlayPanel className="w-60 p-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="size-4" />
                      <p className="text-sm font-medium text-foreground">
                        Design tokens v2
                      </p>
                    </div>
                    <p className="mt-1.5 text-xs">
                      Dark mode, radius and elevation are now exported to Figma.
                    </p>
                    <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-foreground">
                      <Zap className="size-3.5" />
                      Read the release notes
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
            <div className="mx-auto w-full max-w-lg overflow-hidden rounded-3xl bg-background shadow-lg">
              <div className="flex items-center justify-between gap-4 border-b p-3">
                <p className="px-1 text-sm font-medium text-foreground">
                  Iroha
                </p>
                <NavigationMenu>
                  <NavigationMenuList>
                    <NavigationMenuItem>
                      <NavigationMenuTrigger>Product</NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="w-56 space-y-1 p-1">
                          <NavigationMenuLink href="#">
                            <Boxes />
                            Components
                          </NavigationMenuLink>
                          <NavigationMenuLink href="#">
                            <Palette />
                            Tokens
                          </NavigationMenuLink>
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                      <NavigationMenuLink href="#">Docs</NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                      <NavigationMenuLink href="#">Pricing</NavigationMenuLink>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
              </div>
              <div className="space-y-2 p-4">
                <p className="text-xs">
                  Panels open below the bar and swap content as the user moves.
                </p>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Trigger",
                values: ["Text", "Chevron indicator"],
              },
              {
                label: "Content",
                values: ["Links", "Descriptions", "Columns", "Featured"],
              },
              {
                label: "Alignment",
                values: ["start", "center", "end"],
              },
              {
                label: "State",
                values: ["Closed", "Open"],
              },
              {
                label: "Tokens",
                values: ["rounded-3xl", "bg-popover", "shadow-lg"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
