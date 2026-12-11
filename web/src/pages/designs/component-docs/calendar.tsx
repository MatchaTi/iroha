import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Clock } from "lucide-react"

const SELECTED = new Date(2026, 11, 11)
const RANGE_START = new Date(2026, 11, 8)
const RANGE_END = new Date(2026, 11, 12)

export function CalendarDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Calendar"
      title="Calendars"
      description="A calendar lets the user pick a date or a range of dates."
      preview={
        <div className="scale-90">
          <Calendar
            mode="single"
            selected={SELECTED}
            defaultMonth={SELECTED}
            showOutsideDays={false}
          />
        </div>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Selection Modes">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Single">
                  <div className="scale-90">
                    <Calendar
                      mode="single"
                      selected={SELECTED}
                      defaultMonth={SELECTED}
                      showOutsideDays={false}
                    />
                  </div>
                </DocTile>
                <DocTile label="Multiple">
                  <div className="scale-90">
                    <Calendar
                      mode="multiple"
                      selected={[RANGE_START, SELECTED]}
                      defaultMonth={SELECTED}
                      showOutsideDays={false}
                    />
                  </div>
                </DocTile>
                <DocTile label="Range">
                  <div className="scale-90">
                    <Calendar
                      mode="range"
                      selected={{ from: RANGE_START, to: RANGE_END }}
                      defaultMonth={SELECTED}
                      showOutsideDays={false}
                    />
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Caption">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Label">
                  <div className="scale-90">
                    <Calendar
                      mode="single"
                      selected={SELECTED}
                      defaultMonth={SELECTED}
                      showOutsideDays={false}
                    />
                  </div>
                </DocTile>
                <DocTile label="Dropdown">
                  <div className="scale-90">
                    <Calendar
                      mode="single"
                      selected={SELECTED}
                      defaultMonth={SELECTED}
                      captionLayout="dropdown"
                      startMonth={new Date(2026, 0, 1)}
                      endMonth={new Date(2027, 11, 31)}
                      showOutsideDays={false}
                    />
                  </div>
                </DocTile>
                <DocTile label="Outside days">
                  <div className="scale-90">
                    <Calendar
                      mode="single"
                      selected={SELECTED}
                      defaultMonth={SELECTED}
                      showOutsideDays
                    />
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Today">
                  <div className="scale-90">
                    <Calendar
                      mode="single"
                      defaultMonth={SELECTED}
                      showOutsideDays={false}
                    />
                  </div>
                </DocTile>
                <DocTile label="Selected">
                  <div className="scale-90">
                    <Calendar
                      mode="single"
                      selected={SELECTED}
                      defaultMonth={SELECTED}
                      showOutsideDays={false}
                    />
                  </div>
                </DocTile>
                <DocTile label="Disabled">
                  <div className="scale-90">
                    <Calendar
                      mode="single"
                      defaultMonth={SELECTED}
                      disabled={{ before: new Date(2026, 11, 6) }}
                      showOutsideDays={false}
                    />
                  </div>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-5 shadow-xl">
              <div className="space-y-1">
                <h3 className="font-medium">Book a session</h3>
                <p className="text-sm">Pick a date and an available time.</p>
              </div>
              <div className="mt-4 flex justify-center">
                <Calendar
                  mode="single"
                  selected={SELECTED}
                  defaultMonth={SELECTED}
                  showOutsideDays={false}
                  className="p-0"
                />
              </div>
              <Separator className="my-4" />
              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">
                  Available time
                </p>
                <div className="flex flex-wrap gap-2">
                  {["09:00", "11:30", "14:00", "16:30"].map((time, index) => (
                    <Button
                      key={time}
                      size="sm"
                      variant={index === 1 ? "default" : "outline"}
                    >
                      <Clock />
                      {time}
                    </Button>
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
                label: "Selection Modes",
                values: ["Single", "Multiple", "Range"],
              },
              {
                label: "Caption",
                values: ["Label", "Dropdown"],
              },
              {
                label: "Outside Days",
                values: ["True", "False"],
              },
              {
                label: "State",
                values: ["Selected", "Today", "Disabled"],
              },
              {
                label: "Navigation",
                values: ["Previous", "Next"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
