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
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/ui/combobox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Check } from "lucide-react"

const FRUITS = ["Apple", "Banana", "Cherry", "Grape", "Mango"]

const GROUPS = [
  { label: "Fruits", items: ["Apple", "Banana", "Cherry"] },
  { label: "Vegetables", items: ["Carrot", "Potato", "Spinach"] },
]

const GROUP_ITEMS = GROUPS.flatMap((group) => group.items)

const PEOPLE = [
  { name: "Ada Lovelace", role: "Design lead" },
  { name: "Linus Nyman", role: "Frontend engineer" },
  { name: "Mika Kudo", role: "Product manager" },
]

export function ComboboxDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Combobox"
      title="Comboboxes"
      description="A combobox pairs a text input with a list so the user can search and select."
      preview={
        <Combobox items={FRUITS}>
          <ComboboxInput placeholder="Select a fruit..." className="w-full" />
          <ComboboxContent>
            <ComboboxEmpty>No fruit found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Combobox items={FRUITS}>
                    <ComboboxInput
                      placeholder="Select a fruit..."
                      className="w-full"
                    />
                    <ComboboxContent>
                      <ComboboxEmpty>No fruit found.</ComboboxEmpty>
                      <ComboboxList>
                        {(item: string) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </DocTile>
                <DocTile label="Selected">
                  <Combobox items={FRUITS} defaultValue="Apple">
                    <ComboboxInput className="w-full" />
                    <ComboboxContent>
                      <ComboboxEmpty>No fruit found.</ComboboxEmpty>
                      <ComboboxList>
                        {(item: string) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </DocTile>
                <DocTile label="With clear">
                  <Combobox items={FRUITS} defaultValue="Banana">
                    <ComboboxInput showClear className="w-full" />
                    <ComboboxContent>
                      <ComboboxEmpty>No fruit found.</ComboboxEmpty>
                      <ComboboxList>
                        {(item: string) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </DocTile>
                <DocTile label="Disabled">
                  <Combobox items={FRUITS} defaultValue="Cherry">
                    <ComboboxInput disabled className="w-full" />
                    <ComboboxContent>
                      <ComboboxList>
                        {(item: string) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Content">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With label">
                  <div className="w-full space-y-2">
                    <Label>Fruit</Label>
                    <Combobox items={FRUITS}>
                      <ComboboxInput
                        placeholder="Select..."
                        className="w-full"
                      />
                      <ComboboxContent>
                        <ComboboxEmpty>No fruit found.</ComboboxEmpty>
                        <ComboboxList>
                          {(item: string) => (
                            <ComboboxItem key={item} value={item}>
                              {item}
                            </ComboboxItem>
                          )}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                  </div>
                </DocTile>
                <DocTile label="Groups">
                  <Combobox items={GROUP_ITEMS}>
                    <ComboboxInput placeholder="Search..." className="w-full" />
                    <ComboboxContent>
                      <ComboboxEmpty>No results.</ComboboxEmpty>
                      <ComboboxList>
                        {GROUPS.map((group, index) => (
                          <div key={group.label}>
                            {index > 0 ? <ComboboxSeparator /> : null}
                            <ComboboxGroup items={group.items}>
                              <ComboboxLabel>{group.label}</ComboboxLabel>
                              {group.items.map((item) => (
                                <ComboboxItem key={item} value={item}>
                                  {item}
                                </ComboboxItem>
                              ))}
                            </ComboboxGroup>
                          </div>
                        ))}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </DocTile>
                <DocTile label="Empty">
                  <Combobox items={[]}>
                    <ComboboxInput placeholder="Search..." className="w-full" />
                    <ComboboxContent>
                      <ComboboxEmpty>No results found.</ComboboxEmpty>
                      <ComboboxList>
                        {(item: string) => (
                          <ComboboxItem key={item} value={item}>
                            {item}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open">
                  <DocOverlayPanel className="w-52 p-0">
                    <div className="m-1.5 mb-0 flex h-8 items-center rounded-xl border border-input/30 bg-input/50 px-3 text-sm">
                      Apple
                    </div>
                    <div className="p-1">
                      <div className="flex items-center gap-2.5 rounded-2xl bg-accent px-3 py-2 text-sm font-medium text-accent-foreground">
                        <span className="flex-1">Apple</span>
                        <Check className="size-4" />
                      </div>
                      {["Banana", "Cherry", "Grape", "Mango"].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 rounded-2xl px-3 py-2 text-sm font-medium text-foreground"
                        >
                          <span className="flex-1">{item}</span>
                        </div>
                      ))}
                    </div>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with groups">
                  <DocOverlayPanel className="w-52 p-0">
                    <div className="m-1.5 mb-0 flex h-8 items-center rounded-xl border border-input/30 bg-input/50 px-3 text-sm">
                      Search...
                    </div>
                    <div className="p-1">
                      <p className="px-3 py-2 text-xs">Fruits</p>
                      {["Apple", "Banana", "Cherry"].map((item) => (
                        <div
                          key={item}
                          className="rounded-2xl px-3 py-2 text-sm font-medium text-foreground"
                        >
                          {item}
                        </div>
                      ))}
                      <div className="my-1.5 h-px bg-border/50" />
                      <p className="px-3 py-2 text-xs">Vegetables</p>
                      {["Carrot", "Potato"].map((item) => (
                        <div
                          key={item}
                          className="rounded-2xl px-3 py-2 text-sm font-medium text-foreground"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open empty">
                  <DocOverlayPanel className="w-52 p-0">
                    <div className="m-1.5 mb-0 flex h-8 items-center rounded-xl border border-input/30 bg-input/50 px-3 text-sm">
                      xyz
                    </div>
                    <p className="px-4 py-8 text-center text-sm">
                      No results found.
                    </p>
                  </DocOverlayPanel>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-6 shadow-xl">
              <div className="space-y-1">
                <h3 className="font-medium">Assign task</h3>
                <p className="text-sm">
                  Search for a teammate to take this on.
                </p>
              </div>
              <Separator className="my-5" />
              <div className="space-y-2">
                <Label>Assignee</Label>
                <Combobox
                  items={PEOPLE.map((person) => person.name)}
                  defaultValue="Ada Lovelace"
                >
                  <ComboboxInput
                    placeholder="Search people..."
                    className="w-full"
                  />
                  <ComboboxContent>
                    <ComboboxEmpty>No teammate found.</ComboboxEmpty>
                    <ComboboxList>
                      {(item: string) => {
                        const person = PEOPLE.find(
                          (entry) => entry.name === item
                        )

                        return (
                          <ComboboxItem key={item} value={item}>
                            <div className="flex flex-col">
                              <span>{item}</span>
                              <span className="text-xs font-normal">
                                {person?.role}
                              </span>
                            </div>
                          </ComboboxItem>
                        )
                      }}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
                <p className="text-xs">
                  The assignee will be notified by email.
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
                label: "States",
                values: ["Default", "Selected", "With clear", "Disabled"],
              },
              {
                label: "Content",
                values: ["With label", "Groups", "Empty"],
              },
              {
                label: "Search",
                values: ["Filter as you type"],
              },
              {
                label: "Keyboard",
                values: ["Arrow keys", "Enter", "Escape"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
