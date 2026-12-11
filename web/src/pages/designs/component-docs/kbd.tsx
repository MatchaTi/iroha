import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Command, CornerDownLeft, Search } from "lucide-react"

export function KbdDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Kbd"
      title="Keyboard Keys"
      description="Kbd renders a key or shortcut, usually next to the action it triggers."
      preview={
        <div className="flex items-center gap-2">
          <span className="text-xs">Press</span>
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </div>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Keys">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Single key">
                  <Kbd>K</Kbd>
                </DocTile>
                <DocTile label="Modifier">
                  <Kbd>⌘</Kbd>
                </DocTile>
                <DocTile label="Enter">
                  <Kbd>
                    <CornerDownLeft />
                  </Kbd>
                </DocTile>
                <DocTile label="Escape">
                  <Kbd>Esc</Kbd>
                </DocTile>
                <DocTile label="Shift">
                  <Kbd>⇧</Kbd>
                </DocTile>
                <DocTile label="Arrow keys">
                  <KbdGroup>
                    <Kbd>↑</Kbd>
                    <Kbd>↓</Kbd>
                  </KbdGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Combinations">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Command + K">
                  <KbdGroup>
                    <Kbd>⌘</Kbd>
                    <Kbd>K</Kbd>
                  </KbdGroup>
                </DocTile>
                <DocTile label="Three keys">
                  <KbdGroup>
                    <Kbd>⌘</Kbd>
                    <Kbd>⇧</Kbd>
                    <Kbd>P</Kbd>
                  </KbdGroup>
                </DocTile>
                <DocTile label="Sequence">
                  <KbdGroup>
                    <Kbd>G</Kbd>
                    <span className="text-xs">then</span>
                    <Kbd>D</Kbd>
                  </KbdGroup>
                </DocTile>
                <DocTile label="In a button">
                  <Button variant="outline" className="gap-2">
                    <Search />
                    Search
                    <Kbd>⌘K</Kbd>
                  </Button>
                </DocTile>
                <DocTile label="Inline text">
                  <p className="text-sm">
                    Open the palette with <Kbd>⌘</Kbd> <Kbd>K</Kbd>
                  </p>
                </DocTile>
                <DocTile label="Icon key">
                  <KbdGroup>
                    <Kbd>
                      <Command />
                    </Kbd>
                    <Kbd>K</Kbd>
                  </KbdGroup>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md space-y-3">
              <div className="rounded-3xl bg-background p-4 shadow-lg">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Search className="size-4" />
                    <p className="text-sm font-medium text-foreground">
                      Quick search
                    </p>
                  </div>
                  <KbdGroup>
                    <Kbd>⌘</Kbd>
                    <Kbd>K</Kbd>
                  </KbdGroup>
                </div>
              </div>
              <div className="rounded-3xl bg-background p-4 shadow-lg">
                <p className="px-1 pb-2 text-xs">Shortcuts</p>
                <div className="divide-y">
                  {[
                    { label: "New project", keys: ["⌘", "N"] },
                    { label: "Open settings", keys: ["⌘", ","] },
                    { label: "Toggle sidebar", keys: ["⌘", "B"] },
                    { label: "Close tab", keys: ["⌘", "W"] },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <p className="text-sm text-foreground">{row.label}</p>
                      <KbdGroup>
                        {row.keys.map((key) => (
                          <Kbd key={key}>{key}</Kbd>
                        ))}
                      </KbdGroup>
                    </div>
                  ))}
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
                values: ["22px"],
              },
              {
                label: "Radius",
                values: ["lg"],
              },
              {
                label: "Content",
                values: ["Character", "Icon", "Modifier"],
              },
              {
                label: "Grouping",
                values: ["KbdGroup"],
              },
              {
                label: "Tokens",
                values: ["bg-muted", "text-muted-foreground"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
