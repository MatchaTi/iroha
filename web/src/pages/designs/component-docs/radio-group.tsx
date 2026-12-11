import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Bell, Mail, MessageSquare } from "lucide-react"

const OPTIONS = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "spacious", label: "Spacious" },
]

export function RadioGroupDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Radio Group"
      title="Radio Groups"
      description="A radio group lets the user choose exactly one option from a short list."
      preview={
        <RadioGroup defaultValue="comfortable" className="w-full max-w-xs">
          {OPTIONS.map((option) => (
            <div key={option.value} className="flex items-center gap-2">
              <RadioGroupItem
                value={option.value}
                id={`preview-${option.value}`}
              />
              <Label htmlFor={`preview-${option.value}`}>{option.label}</Label>
            </div>
          ))}
        </RadioGroup>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <RadioGroup className="w-full">
                    {OPTIONS.map((option) => (
                      <div
                        key={option.value}
                        className="flex items-center gap-2"
                      >
                        <RadioGroupItem
                          value={option.value}
                          id={`default-${option.value}`}
                        />
                        <Label htmlFor={`default-${option.value}`}>
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </DocTile>
                <DocTile label="Selected">
                  <RadioGroup defaultValue="comfortable" className="w-full">
                    {OPTIONS.map((option) => (
                      <div
                        key={option.value}
                        className="flex items-center gap-2"
                      >
                        <RadioGroupItem
                          value={option.value}
                          id={`selected-${option.value}`}
                        />
                        <Label htmlFor={`selected-${option.value}`}>
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </DocTile>
                <DocTile label="With descriptions">
                  <RadioGroup defaultValue="standard" className="w-full">
                    {[
                      {
                        value: "standard",
                        label: "Standard",
                        description: "Delivered within a few minutes.",
                      },
                      {
                        value: "express",
                        label: "Express",
                        description: "Priority handling, faster turnaround.",
                      },
                    ].map((option) => (
                      <div key={option.value} className="flex gap-2.5">
                        <RadioGroupItem
                          value={option.value}
                          id={`desc-${option.value}`}
                          className="mt-0.5"
                        />
                        <div className="space-y-0.5">
                          <Label htmlFor={`desc-${option.value}`}>
                            {option.label}
                          </Label>
                          <p className="text-xs">{option.description}</p>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                </DocTile>
                <DocTile label="Horizontal">
                  <RadioGroup
                    defaultValue="comfortable"
                    className="flex w-full flex-wrap gap-4"
                  >
                    {OPTIONS.map((option) => (
                      <div
                        key={option.value}
                        className="flex items-center gap-2"
                      >
                        <RadioGroupItem
                          value={option.value}
                          id={`horizontal-${option.value}`}
                        />
                        <Label htmlFor={`horizontal-${option.value}`}>
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </DocTile>
                <DocTile label="With icons">
                  <RadioGroup defaultValue="email" className="w-full">
                    {[
                      { value: "email", label: "Email", icon: Mail },
                      { value: "push", label: "Push", icon: Bell },
                      { value: "sms", label: "SMS", icon: MessageSquare },
                    ].map((option) => (
                      <div
                        key={option.value}
                        className="flex items-center gap-2"
                      >
                        <RadioGroupItem
                          value={option.value}
                          id={`icon-${option.value}`}
                        />
                        <Label htmlFor={`icon-${option.value}`}>
                          <option.icon className="size-3.5" />
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </DocTile>
                <DocTile label="Card options">
                  <RadioGroup defaultValue="team" className="w-full">
                    {[
                      { value: "private", label: "Private" },
                      { value: "team", label: "Team" },
                    ].map((option) => (
                      <Label
                        key={option.value}
                        htmlFor={`card-${option.value}`}
                        className="justify-between rounded-2xl border px-3 py-2.5"
                      >
                        <span>{option.label}</span>
                        <RadioGroupItem
                          value={option.value}
                          id={`card-${option.value}`}
                        />
                      </Label>
                    ))}
                  </RadioGroup>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Disabled">
                  <RadioGroup defaultValue="team" disabled className="w-full">
                    {[
                      { value: "private", label: "Private" },
                      { value: "team", label: "Team" },
                      { value: "public", label: "Public" },
                    ].map((option) => (
                      <div
                        key={option.value}
                        className="flex items-center gap-2"
                      >
                        <RadioGroupItem
                          value={option.value}
                          id={`disabled-${option.value}`}
                        />
                        <Label htmlFor={`disabled-${option.value}`}>
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </DocTile>
                <DocTile label="Invalid">
                  <div className="w-full space-y-2">
                    <RadioGroup className="w-full">
                      {["Standard", "Express"].map((option) => (
                        <div key={option} className="flex items-center gap-2">
                          <RadioGroupItem
                            value={option.toLowerCase()}
                            id={`invalid-${option}`}
                            aria-invalid
                          />
                          <Label
                            htmlFor={`invalid-${option}`}
                            className="text-destructive"
                          >
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                    <p className="text-xs text-destructive">
                      Choose a delivery speed.
                    </p>
                  </div>
                </DocTile>
                <DocTile label="Required">
                  <div className="w-full space-y-2">
                    <div className="flex items-center gap-1">
                      <Label>Plan</Label>
                      <span className="text-destructive">*</span>
                    </div>
                    <RadioGroup className="w-full">
                      {["Monthly", "Yearly"].map((option) => (
                        <div key={option} className="flex items-center gap-2">
                          <RadioGroupItem
                            value={option.toLowerCase()}
                            id={`required-${option}`}
                          />
                          <Label htmlFor={`required-${option}`}>{option}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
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
                <h3 className="font-medium">Notifications</h3>
                <p className="text-sm">Pick how we should reach you.</p>
              </div>
              <RadioGroup defaultValue="email" className="mt-4 w-full">
                {[
                  {
                    value: "email",
                    label: "Email",
                    description: "A daily digest at 9:00.",
                    icon: Mail,
                  },
                  {
                    value: "push",
                    label: "Push",
                    description: "Instant alerts on this device.",
                    icon: Bell,
                  },
                  {
                    value: "sms",
                    label: "SMS",
                    description: "Only for urgent mentions.",
                    icon: MessageSquare,
                  },
                ].map((option) => (
                  <Label
                    key={option.value}
                    htmlFor={`notify-${option.value}`}
                    className="items-start justify-between gap-3 rounded-2xl border px-3 py-2.5"
                  >
                    <span className="flex gap-2.5">
                      <option.icon className="mt-0.5 size-4" />
                      <span className="space-y-0.5">
                        <span className="block text-sm font-medium text-foreground">
                          {option.label}
                        </span>
                        <span className="block text-xs">
                          {option.description}
                        </span>
                      </span>
                    </span>
                    <RadioGroupItem
                      value={option.value}
                      id={`notify-${option.value}`}
                      className="mt-0.5"
                    />
                  </Label>
                ))}
              </RadioGroup>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Save</Button>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Item size",
                values: ["16 × 16px"],
              },
              {
                label: "Radius",
                values: ["Full"],
              },
              {
                label: "Layout",
                values: ["Vertical", "Horizontal"],
              },
              {
                label: "States",
                values: ["Default", "Checked", "Disabled", "Invalid"],
              },
              {
                label: "Tokens",
                values: ["bg-input/90", "bg-primary", "border-ring"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
