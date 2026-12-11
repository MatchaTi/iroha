import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Slider } from "@/components/ui/slider"
import { toast } from "@/components/ui/toast"
import { cn } from "cn"
import { Undo2 } from "lucide-react"
import { useDesignStore } from "@/store/use-design"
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
import { DisplayShape } from "@/components/display/shape"
import { Separator } from "@/components/ui/separator"

/** Radius slider bounds — step 1px (1rem = 16px). Theme default: 0.625rem. */
const RADIUS_MIN = 0
const RADIUS_MAX = 2
const RADIUS_STEP = 0.0625
const RADIUS_DEFAULT = 0.625

const RADIUS_PRESETS = [
  { name: "Square", value: 0 },
  { name: "Subtle", value: 0.25 },
  { name: "Default", value: 0.625 },
  { name: "Rounded", value: 1 },
  { name: "Large", value: 1.5 },
  { name: "Extra", value: 2 },
]

/**
 * Corner tiers exposed by `index.css`: each `rounded-*` utility derives from
 * `--radius`, so the design radius scales them proportionally.
 */
const RADIUS_TIERS = [
  { utility: "rounded-sm", name: "sm", factor: 0.6 },
  { utility: "rounded-md", name: "md", factor: 0.8 },
  { utility: "rounded-lg", name: "lg", factor: 1 },
  { utility: "rounded-xl", name: "xl", factor: 1.4 },
  { utility: "rounded-2xl", name: "2xl", factor: 1.8 },
  { utility: "rounded-3xl", name: "3xl", factor: 2.2 },
  { utility: "rounded-4xl", name: "4xl", factor: 2.6 },
]

export function ShapePage() {
  const { id } = useParams<{ id: string }>()
  // Select the design object itself (not the getDesign action) so this
  // component re-renders whenever the radius is updated.
  const design = useDesignStore((state) =>
    state.designs.find((d) => d.id === id)
  )
  const updateRadius = useDesignStore((state) => state.updateRadius)

  const radius = design?.radius ?? null
  const effectiveRadius = radius ?? RADIUS_DEFAULT

  const setRadius = (value: number | null, announce = false) => {
    if (!design) return
    updateRadius(design.id, value)
    if (announce) {
      toast.add({
        title: value == null ? "Radius Reset" : "Radius Applied",
        description:
          value == null
            ? "Back to the theme default radius"
            : `${value}rem applied to the whole website`,
        type: "success",
      })
    }
  }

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
              <BreadcrumbPage>Shape</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>

      <section className="space-y-20">
        <DisplayCard className="mx-auto aspect-square size-80! bg-secondary!">
          <DisplayShape />
        </DisplayCard>
        <div className="space-y-2 text-center">
          <h1 className="text-[40px] font-medium">Shape</h1>
          <p className="mx-auto max-w-[500px]">
            Consistent corner radii soften the interface, group related
            elements, and give every surface a recognizable silhouette.
          </p>
        </div>
      </section>

      <Separator />

      <div className="space-y-6">
        <section className="space-y-6 border-b p-6">
          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel>Corner Radius</FieldLabel>
              <span className="font-mono text-xs text-muted-foreground uppercase">
                {effectiveRadius}rem · {Math.round(effectiveRadius * 16)}px
              </span>
            </div>
            <Slider
              value={[effectiveRadius]}
              min={RADIUS_MIN}
              max={RADIUS_MAX}
              step={RADIUS_STEP}
              onValueChange={(value) => {
                // Base UI passes a bare number when `multiple` is unset.
                const next = Array.isArray(value)
                  ? (value[0] ?? RADIUS_DEFAULT)
                  : value
                setRadius(next)
              }}
            />
          </Field>

          {/* Presets, each chip rendered with the radius it represents */}
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {RADIUS_PRESETS.map((preset) => {
              const isActive = radius != null && radius === preset.value
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => setRadius(preset.value, true)}
                  className={cn(
                    "group flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border p-2 transition-colors hover:bg-muted",
                    isActive && "border-ring ring-2 ring-ring"
                  )}
                >
                  <span
                    className="size-7 border border-foreground/25 bg-muted transition-colors group-hover:bg-accent"
                    style={{ borderRadius: `${preset.value}rem` }}
                  />
                  <span className="text-xs">{preset.name}</span>
                </button>
              )
            })}
            <Button
              variant="ghost"
              size="sm"
              className="justify-start"
              disabled={radius == null}
              onClick={() => setRadius(null, true)}
            >
              <Undo2 /> Reset
            </Button>
          </div>
        </section>

        <section className="space-y-6 p-6">
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {RADIUS_TIERS.map((tier) => (
              <div key={tier.utility} className="space-y-3">
                <div
                  className={cn(
                    "aspect-square w-full border bg-secondary",
                    tier.utility
                  )}
                />
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{tier.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {Math.round(effectiveRadius * 16 * tier.factor)}px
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
