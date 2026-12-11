import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Field, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { TAILWIND_COLORS } from "@/constants/tailwind-colors"
import { TailwindIcon } from "@/components/shared/tailwind-icon"
import { toast } from "@/components/ui/toast"
import { cn } from "cn"
import { Undo2 } from "lucide-react"
import { useState } from "react"
import { useDesignStore, type ShadowConfig } from "@/store/use-design"
import { Link, useParams } from "react-router"
import { IrohaLogo } from "@/components/designs/iroha-logo"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { DisplayCard } from "@/components/display/display-card"
import { DisplayElevation } from "@/components/display/elevation"
import { Separator } from "@/components/ui/separator"

/** Normalize "#abc"-less forms, "#RRGGBB" or 8-digit hex to "#RRGGBB[AA]" */
function parseHex(input: string): string | null {
  const clean = input.trim().replace(/^#/, "")
  if (/^[0-9a-fA-F]{6}$/.test(clean) || /^[0-9a-fA-F]{8}$/.test(clean)) {
    return `#${clean.toUpperCase()}`
  }
  return null
}

/** Fallbacks for shadow parameters the user left untouched. */
const SHADOW_DEFAULTS = {
  color: "#000000",
  opacity: 0.1,
  x: 0,
  y: 4,
  blur: 6,
  spread: 0,
}

const SHADOW_PARAM_BOUNDS = {
  opacity: { min: 0, max: 1, step: 0.01 },
  x: { min: -24, max: 24, step: 1 },
  y: { min: 0, max: 24, step: 1 },
  blur: { min: 0, max: 40, step: 1 },
  spread: { min: -10, max: 20, step: 1 },
} as const

/** Elevation tiers — same factors used by `DesignThemeStyle`. */
const SHADOW_TIERS = [
  { utility: "shadow-sm", name: "sm", factor: 0.5 },
  { utility: "shadow-md", name: "md", factor: 1 },
  { utility: "shadow-lg", name: "lg", factor: 1.5 },
  { utility: "shadow-xl", name: "xl", factor: 2 },
]

export function ElevationPage() {
  const { id } = useParams<{ id: string }>()
  // Select the design object itself (not the getDesign action) so this
  // component re-renders whenever the shadow is updated.
  const design = useDesignStore((state) =>
    state.designs.find((d) => d.id === id)
  )
  const updateShadow = useDesignStore((state) => state.updateShadow)

  // Designs persisted while `shadow` was a plain number are ignored.
  const storedShadow = design?.shadow
  const shadow =
    storedShadow && typeof storedShadow === "object" ? storedShadow : null

  const setShadowParam = (patch: Partial<ShadowConfig>) => {
    if (!design) return
    updateShadow(design.id, {
      color: patch.color ?? shadow?.color ?? null,
      opacity: patch.opacity ?? shadow?.opacity ?? null,
      x: patch.x ?? shadow?.x ?? null,
      y: patch.y ?? shadow?.y ?? null,
      blur: patch.blur ?? shadow?.blur ?? null,
      spread: patch.spread ?? shadow?.spread ?? null,
    })
  }

  const resetShadow = () => {
    if (!design) return
    updateShadow(design.id, null)
    toast.add({
      title: "Shadow Reset",
      description: "Back to the theme default shadows",
      type: "success",
    })
  }

  // Local hex text so partially-typed values don't break the live shadow;
  // the store only receives parsed values.
  const [colorHex, setColorHex] = useState(() =>
    (shadow?.color ?? SHADOW_DEFAULTS.color).toUpperCase()
  )
  const parsedColor = parseHex(colorHex)

  const commitColor = (raw: string) => {
    setColorHex(raw)
    const parsed = parseHex(raw)
    if (parsed) setShadowParam({ color: parsed })
  }

  // <input type="color"> only accepts #RRGGBB; strip alpha / fall back to black
  const pickerValue = parsedColor ? parsedColor.slice(0, 7) : "#000000"

  const valueOf = (param: keyof typeof SHADOW_PARAM_BOUNDS) =>
    shadow?.[param] ?? SHADOW_DEFAULTS[param]

  const shadowLayer = (factor: number) => {
    const x = Math.round(valueOf("x") * factor)
    const y = Math.round(valueOf("y") * factor)
    const blur = Math.max(Math.round(valueOf("blur") * factor), 0)
    const spread = Math.round(valueOf("spread") * factor)
    return `${x}px ${y}px ${blur}px ${spread}px`
  }

  const params = [
    {
      param: "opacity",
      label: "Opacity",
      format: () => `${Math.round(valueOf("opacity") * 100)}%`,
    },
    { param: "x", label: "Offset X", format: () => `${valueOf("x")}px` },
    { param: "y", label: "Offset Y", format: () => `${valueOf("y")}px` },
    { param: "blur", label: "Blur", format: () => `${valueOf("blur")}px` },
    {
      param: "spread",
      label: "Spread",
      format: () => `${valueOf("spread")}px`,
    },
  ] as const

  return (
    <main className="space-y-15">
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <IrohaLogo className="size-16" />
          <h1 className="text-2xl font-medium">{design?.name} Design System</h1>
        </div>

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link to={`/designs/${design?.id}`}>{design?.name}</Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <Link to={`/designs/${design?.id}/foundation`}>Foundation</Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Elevation</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>

      <section className="space-y-20">
        <DisplayCard className="mx-auto aspect-square size-80! bg-secondary!">
          <DisplayElevation />
        </DisplayCard>
        <div className="space-y-2 text-center">
          <h1 className="text-[40px] font-medium">Elevation</h1>
          <p className="mx-auto max-w-[500px]">
            Elevation communicates depth and layering, guiding attention to the
            surfaces that sit above the page.
          </p>
        </div>
      </section>

      <Separator />

      <div className="space-y-6">
        <section className="space-y-6 border-b p-6">
          <div className="flex items-center justify-between">
            <FieldLabel>Shadow</FieldLabel>
            <Button
              variant="ghost"
              size="icon"
              title="Reset to theme default"
              disabled={shadow == null}
              onClick={resetShadow}
            >
              <Undo2 />
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Color — same editor pattern as the color palette modal */}
            <Field className="md:col-span-2 lg:col-span-3">
              <div className="flex items-center justify-between">
                <FieldLabel>Color</FieldLabel>
                <span className="font-mono text-xs text-muted-foreground uppercase">
                  {parsedColor ?? "—"}
                </span>
              </div>
              <ButtonGroup className="w-full items-center">
                <input
                  type="color"
                  value={pickerValue}
                  onChange={(e) => commitColor(e.target.value.toUpperCase())}
                  className="min-w-8"
                />
                <ButtonGroup className="w-full">
                  <InputGroup>
                    <InputGroupInput
                      value={colorHex}
                      onChange={(e) => commitColor(e.target.value)}
                      placeholder="#3388BB"
                    />
                  </InputGroup>
                </ButtonGroup>
                <ButtonGroup>
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button variant="outline" size="icon">
                          <TailwindIcon />
                        </Button>
                      }
                    />
                    <PopoverContent className="w-72">
                      <PopoverHeader>
                        <PopoverTitle>Tailwind Color</PopoverTitle>
                      </PopoverHeader>
                      <div className="max-h-64 overflow-y-auto">
                        {Object.entries(TAILWIND_COLORS).map(
                          ([name, shades]) => (
                            <div key={name} className="mb-2 last:mb-0">
                              <div className="mb-1 text-xs font-medium text-muted-foreground capitalize">
                                {name}
                              </div>
                              <div className="grid grid-cols-11 gap-1">
                                {shades.map((shade) => (
                                  <button
                                    key={shade.label}
                                    type="button"
                                    title={shade.label}
                                    onClick={() => commitColor(shade.value)}
                                    style={{ backgroundColor: shade.value }}
                                    className={cn(
                                      "aspect-square cursor-pointer rounded hover:scale-110",
                                      parsedColor?.toLowerCase() ===
                                        shade.value.toLowerCase() &&
                                        "ring-2 ring-ring ring-offset-2 ring-offset-popover"
                                    )}
                                  ></button>
                                ))}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </PopoverContent>
                  </Popover>
                </ButtonGroup>
              </ButtonGroup>
            </Field>

            {params.map(({ param, label, format }) => {
              const bounds = SHADOW_PARAM_BOUNDS[param]
              return (
                <Field key={param}>
                  <div className="flex items-center justify-between">
                    <FieldLabel>{label}</FieldLabel>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {format()}
                    </span>
                  </div>
                  <Slider
                    value={[valueOf(param)]}
                    min={bounds.min}
                    max={bounds.max}
                    step={bounds.step}
                    onValueChange={(next) => {
                      // Base UI passes a bare number when `multiple` is unset.
                      const v = Array.isArray(next)
                        ? (next[0] ?? SHADOW_DEFAULTS[param])
                        : next
                      setShadowParam({ [param]: v })
                    }}
                  />
                </Field>
              )
            })}
          </div>
        </section>

        <section className="space-y-6 p-6">
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {SHADOW_TIERS.map((tier) => (
              <div key={tier.utility} className="space-y-3">
                <div className="flex aspect-square w-full items-center justify-center">
                  <div
                    className={cn(
                      "aspect-square w-1/2 rounded-xl border bg-background",
                      tier.utility
                    )}
                  />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{tier.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {shadow ? shadowLayer(tier.factor) : "default"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
