import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocMenuItem,
  DocMenuLabel,
  DocMenuSeparator,
  DocOverlayPanel,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Apple, Cherry, Grape } from "lucide-react"

const FRUITS = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "grape", label: "Grape" },
]

export function SelectDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Select"
      title="Selects"
      description="A select lets the user pick one option from a list in a floating panel."
      preview={
        <Select defaultValue="apple">
          <SelectTrigger className="w-40">
            <SelectValue>Apple</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {FRUITS.map((fruit) => (
              <SelectItem key={fruit.value} value={fruit.value}>
                {fruit.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Select defaultValue="apple">
                    <SelectTrigger className="w-full">
                      <SelectValue>Apple</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {FRUITS.map((fruit) => (
                        <SelectItem key={fruit.value} value={fruit.value}>
                          {fruit.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </DocTile>
                <DocTile label="Placeholder">
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a fruit" />
                    </SelectTrigger>
                    <SelectContent>
                      {FRUITS.map((fruit) => (
                        <SelectItem key={fruit.value} value={fruit.value}>
                          {fruit.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </DocTile>
                <DocTile label="Small">
                  <Select defaultValue="banana">
                    <SelectTrigger size="sm" className="w-full">
                      <SelectValue>Banana</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {FRUITS.map((fruit) => (
                        <SelectItem key={fruit.value} value={fruit.value}>
                          {fruit.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </DocTile>
                <DocTile label="Disabled">
                  <Select defaultValue="cherry" disabled>
                    <SelectTrigger className="w-full">
                      <SelectValue>Cherry</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {FRUITS.map((fruit) => (
                        <SelectItem key={fruit.value} value={fruit.value}>
                          {fruit.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </DocTile>
                <DocTile label="Invalid">
                  <Select>
                    <SelectTrigger aria-invalid className="w-full">
                      <SelectValue placeholder="Select a fruit" />
                    </SelectTrigger>
                    <SelectContent>
                      {FRUITS.map((fruit) => (
                        <SelectItem key={fruit.value} value={fruit.value}>
                          {fruit.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </DocTile>
                <DocTile label="With label">
                  <div className="w-full space-y-2">
                    <Label htmlFor="select-fruit">Fruit</Label>
                    <Select defaultValue="apple">
                      <SelectTrigger id="select-fruit" className="w-full">
                        <SelectValue>Apple</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {FRUITS.map((fruit) => (
                          <SelectItem key={fruit.value} value={fruit.value}>
                            {fruit.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With groups">
                  <Select defaultValue="apple">
                    <SelectTrigger className="w-full">
                      <SelectValue>Apple</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Fruits</SelectLabel>
                        <SelectItem value="apple">Apple</SelectItem>
                        <SelectItem value="banana">Banana</SelectItem>
                        <SelectItem value="cherry">Cherry</SelectItem>
                      </SelectGroup>
                      <SelectSeparator />
                      <SelectGroup>
                        <SelectLabel>Vegetables</SelectLabel>
                        <SelectItem value="carrot">Carrot</SelectItem>
                        <SelectItem value="potato">Potato</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </DocTile>
                <DocTile label="With icons">
                  <Select defaultValue="apple">
                    <SelectTrigger className="w-full">
                      <SelectValue>
                        <Apple className="size-4" />
                        Apple
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apple">
                        <Apple className="size-4" />
                        Apple
                      </SelectItem>
                      <SelectItem value="cherry">
                        <Cherry className="size-4" />
                        Cherry
                      </SelectItem>
                      <SelectItem value="grape">
                        <Grape className="size-4" />
                        Grape
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </DocTile>
                <DocTile label="With description">
                  <Select defaultValue="weekly">
                    <SelectTrigger className="w-full">
                      <SelectValue>Weekly digest</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium text-foreground">
                            Daily digest
                          </p>
                          <p className="text-xs">Every morning at 9:00.</p>
                        </div>
                      </SelectItem>
                      <SelectItem value="weekly">
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium text-foreground">
                            Weekly digest
                          </p>
                          <p className="text-xs">Every Monday morning.</p>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Open state">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Open options">
                  <DocOverlayPanel className="w-44">
                    <DocMenuItem checked>Apple</DocMenuItem>
                    <DocMenuItem>Banana</DocMenuItem>
                    <DocMenuItem>Cherry</DocMenuItem>
                    <DocMenuItem>Grape</DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with groups">
                  <DocOverlayPanel className="w-44">
                    <DocMenuLabel>Fruits</DocMenuLabel>
                    <DocMenuItem checked>Apple</DocMenuItem>
                    <DocMenuItem>Banana</DocMenuItem>
                    <DocMenuSeparator />
                    <DocMenuLabel>Vegetables</DocMenuLabel>
                    <DocMenuItem>Carrot</DocMenuItem>
                    <DocMenuItem>Potato</DocMenuItem>
                  </DocOverlayPanel>
                </DocTile>
                <DocTile label="Open with icons">
                  <DocOverlayPanel className="w-44">
                    <DocMenuItem icon={Apple} checked>
                      Apple
                    </DocMenuItem>
                    <DocMenuItem icon={Cherry}>Cherry</DocMenuItem>
                    <DocMenuItem icon={Grape}>Grape</DocMenuItem>
                  </DocOverlayPanel>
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
                <h3 className="font-medium">Workspace settings</h3>
                <p className="text-sm">Defaults for new projects.</p>
              </div>
              <div className="mt-5 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="settings-currency">Currency</Label>
                  <Select defaultValue="usd">
                    <SelectTrigger id="settings-currency" className="w-full">
                      <SelectValue>USD — US Dollar</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usd">USD — US Dollar</SelectItem>
                      <SelectItem value="eur">EUR — Euro</SelectItem>
                      <SelectItem value="jpy">JPY — Japanese Yen</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="settings-week">Week starts on</Label>
                  <Select defaultValue="monday">
                    <SelectTrigger id="settings-week" className="w-full">
                      <SelectValue>Monday</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monday">Monday</SelectItem>
                      <SelectItem value="sunday">Sunday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Save</Button>
              </div>
              <div className="mt-6">
                <DocOverlayPanel className="w-full">
                  <DocMenuItem checked>USD — US Dollar</DocMenuItem>
                  <DocMenuItem>EUR — Euro</DocMenuItem>
                  <DocMenuItem>JPY — Japanese Yen</DocMenuItem>
                </DocOverlayPanel>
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
                values: ["36px", "32px (sm)"],
              },
              {
                label: "Radius",
                values: ["3xl trigger", "3xl panel"],
              },
              {
                label: "States",
                values: ["Default", "Placeholder", "Disabled", "Invalid"],
              },
              {
                label: "Composition",
                values: ["Group", "Label", "Separator", "Icon", "Description"],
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
