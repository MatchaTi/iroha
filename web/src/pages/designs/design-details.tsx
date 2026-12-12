import { useDesignStore } from "@/store/use-design"
import { IrohaLogo } from "@/components/designs/iroha-logo"
import { ExportFigmaButton } from "@/components/designs/export-figma"
import { Link, useParams } from "react-router"
import { DisplayColors } from "@/components/display/colors"
import { DisplayCard } from "@/components/display/display-card"
import { DisplayTypography } from "@/components/display/typography"
import { DisplayElevation } from "@/components/display/elevation"
import { DisplayShape } from "@/components/display/shape"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Spinner } from "@/components/ui/spinner"

export function DesignDetails() {
  const { id } = useParams<{ id: string }>()
  const getDesign = useDesignStore((state) => state.getDesign)
  const design = getDesign(id ?? "")

  if (!design) {
    return
  }

  return (
    <main className="h-[calc(101dvh-10rem)] space-y-15">
      <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-4">
          <IrohaLogo className="size-16" />
          <div>
            <h1 className="text-[40px] font-medium">
              {design.name} Design System
            </h1>
            <p>{design.description}</p>
          </div>
        </div>
        <ExportFigmaButton designId={id ?? ""} />
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Link to={`/designs/${id}/foundation`}>
          <div className="flex aspect-square flex-col gap-6 rounded-4xl bg-secondary p-6 lg:p-15">
            <div className="grid flex-1 grid-cols-4 items-center justify-items-center gap-2">
              <DisplayCard>
                <DisplayColors />
              </DisplayCard>
              <DisplayCard>
                <DisplayTypography />
              </DisplayCard>
              <DisplayCard>
                <DisplayElevation />
              </DisplayCard>
              <DisplayCard>
                <DisplayShape />
              </DisplayCard>
            </div>
            <div>
              <h2 className="text-xl font-medium">Foundation</h2>
              <p>Color, Typography and more.</p>
            </div>
          </div>
        </Link>

        <Link to={`/designs/${id}/components`}>
          <div className="flex aspect-square flex-col rounded-4xl bg-secondary p-4 lg:p-15">
            <div className="grid flex-1 grid-cols-4 items-center justify-items-center gap-2">
              <DisplayCard>
                <Button size={"sm"}>Button</Button>
              </DisplayCard>
              <DisplayCard>
                <Switch />
              </DisplayCard>
              <DisplayCard>
                <Checkbox />
              </DisplayCard>
              <DisplayCard>
                <Spinner />
              </DisplayCard>
            </div>
            <div>
              <h2 className="text-xl font-medium">Components</h2>
              <p>Actions, menus, selections, input and more.</p>
            </div>
          </div>
        </Link>
      </section>
    </main>
  )
}
