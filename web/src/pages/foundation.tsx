import { DisplayColors } from "@/components/display/colors"
import { DisplayCard } from "@/components/display/display-card"
import { DisplayElevation } from "@/components/display/elevation"
import { DisplayShape } from "@/components/display/shape"
import { DisplayTypography } from "@/components/display/typography"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { useDesignStore } from "@/store/use-design"
import { ChevronLeft } from "lucide-react"
import { Link, useParams } from "react-router"

export function Foundation() {
  const { id } = useParams<{ id: string }>()
  const getDesign = useDesignStore((state) => state.getDesign)
  const design = getDesign(id ?? "")

  if (!design) {
    return
  }

  const FOUNDATION_ITEMS = [
    {
      label: "Colors",
      description: "Color palette and color system.",
      href: `/designs/${id}/color-palette`,
      display: DisplayColors,
    },
    {
      label: "Typography",
      description: "Titles, headings, body text and more.",
      href: `/designs/${id}/typography`,
      display: DisplayTypography,
    },
    {
      label: "Elevation",
      description: "Shadows and depth in the design system.",
      href: `/designs/${id}/elevation`,
      display: DisplayElevation,
    },
    {
      label: "Shape",
      description: "Radius sizes and corner styles for components.",
      href: `/designs/${id}/shape`,
      display: DisplayShape,
    },
  ]

  return (
    <main className="space-y-15">
      <Button
        variant={"ghost"}
        render={
          <Link to={`/designs/${design.id}`}>
            <ChevronLeft />
            Back
          </Link>
        }
      />

      <section>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link to={`/designs/${design.id}`}>{design.name}</Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Foundation</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="text-[40px] font-medium">Foundation</h1>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {FOUNDATION_ITEMS.map((item) => (
          <Link to={item.href} key={item.label}>
            <DisplayCard className="bg-secondary!">
              <item.display />
            </DisplayCard>
            <div className="mt-4">
              <h2 className="text-xl font-medium">{item.label}</h2>
              <p className="line-clamp-1">{item.description}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  )
}
