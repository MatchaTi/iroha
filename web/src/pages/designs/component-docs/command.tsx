import * as React from "react"
import {
  ComponentDocLayout,
  DocDialogPanel,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Calendar, Settings, Smile, User } from "lucide-react"

function CommandDialogDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        Open palette
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>
              <Calendar />
              Calendar
            </CommandItem>
            <CommandItem>
              <Smile />
              Search emoji
            </CommandItem>
            <CommandItem>
              <User />
              Profile
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem>
              <Settings />
              Settings
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}

export function CommandDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Command"
      title="Commands"
      description="A command menu gives keyboard-first access to actions and search."
      preview={
        <Command className="h-auto! w-full border p-2">
          <CommandInput placeholder="Type a command..." />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandItem>Calendar</CommandItem>
            <CommandItem>Search</CommandItem>
            <CommandItem>Settings</CommandItem>
          </CommandList>
        </Command>
      }
      previewClassName="h-56 w-64 p-4 lg:h-64 lg:w-72"
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Anatomy">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Input + items">
                  <Command className="h-auto! w-full border p-2">
                    <CommandInput placeholder="Search..." />
                    <CommandList>
                      <CommandEmpty>No results.</CommandEmpty>
                      <CommandItem>Calendar</CommandItem>
                      <CommandItem>Search</CommandItem>
                      <CommandItem>Settings</CommandItem>
                    </CommandList>
                  </Command>
                </DocTile>
                <DocTile label="Groups">
                  <Command className="h-auto! w-full border p-2">
                    <CommandInput placeholder="Search..." />
                    <CommandList>
                      <CommandEmpty>No results.</CommandEmpty>
                      <CommandGroup heading="Pages">
                        <CommandItem>Home</CommandItem>
                        <CommandItem>Projects</CommandItem>
                      </CommandGroup>
                      <CommandSeparator />
                      <CommandGroup heading="Account">
                        <CommandItem>Profile</CommandItem>
                        <CommandItem>Sign out</CommandItem>
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </DocTile>
                <DocTile label="Shortcuts">
                  <Command className="h-auto! w-full border p-2">
                    <CommandInput placeholder="Search..." />
                    <CommandList>
                      <CommandItem>
                        Settings
                        <CommandShortcut>⌘S</CommandShortcut>
                      </CommandItem>
                      <CommandItem>
                        New project
                        <CommandShortcut>⌘N</CommandShortcut>
                      </CommandItem>
                      <CommandItem>
                        Search
                        <CommandShortcut>⌘K</CommandShortcut>
                      </CommandItem>
                    </CommandList>
                  </Command>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Empty">
                  <Command className="h-auto! w-full border p-2">
                    <CommandInput placeholder="Search..." />
                    <CommandList>
                      <CommandEmpty>No results found.</CommandEmpty>
                    </CommandList>
                  </Command>
                </DocTile>
                <DocTile label="Dialog">
                  <DocDialogPanel className="rounded-4xl p-2">
                    <Command className="h-auto! p-2">
                      <CommandInput placeholder="Type a command..." />
                      <CommandList>
                        <CommandGroup heading="Suggestions">
                          <CommandItem>
                            <Calendar />
                            Calendar
                          </CommandItem>
                          <CommandItem>
                            <Smile />
                            Search emoji
                          </CommandItem>
                          <CommandItem>
                            <User />
                            Profile
                          </CommandItem>
                        </CommandGroup>
                        <CommandSeparator />
                        <CommandGroup heading="Settings">
                          <CommandItem>
                            <Settings />
                            Settings
                            <CommandShortcut>⌘S</CommandShortcut>
                          </CommandItem>
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </DocDialogPanel>
                </DocTile>
                <DocTile label="Dialog trigger">
                  <CommandDialogDemo />
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-2 shadow-xl">
              <Command className="p-2">
                <CommandInput placeholder="Type a command or search..." />
                <CommandList>
                  <CommandEmpty>No results found.</CommandEmpty>
                  <CommandGroup heading="Suggestions">
                    <CommandItem>
                      <Calendar />
                      Calendar
                    </CommandItem>
                    <CommandItem>
                      <Smile />
                      Search emoji
                    </CommandItem>
                    <CommandItem>
                      <User />
                      Profile
                    </CommandItem>
                  </CommandGroup>
                  <CommandSeparator />
                  <CommandGroup heading="Settings">
                    <CommandItem>
                      <Settings />
                      Settings
                      <CommandShortcut>⌘S</CommandShortcut>
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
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
                  "Input",
                  "List",
                  "Group",
                  "Item",
                  "Separator",
                  "Empty",
                ],
              },
              {
                label: "Composition",
                values: ["Inline", "Dialog"],
              },
              {
                label: "Shortcut",
                values: ["True", "False"],
              },
              {
                label: "State",
                values: ["Rest", "Selected", "Empty"],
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
