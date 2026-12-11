import { DisplayCard } from "@/components/display/display-card"
import { COMPONENT_PREVIEWS } from "@/components/display/component-previews"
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

export function ComponentsPage() {
  const { id } = useParams<{ id: string }>()
  const getDesign = useDesignStore((state) => state.getDesign)
  const design = getDesign(id ?? "")

  if (!design) {
    return
  }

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
              <BreadcrumbPage>Components</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="text-[40px] font-medium">Components</h1>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {COMPONENT_PREVIEWS.map((item) => (
          <Link
            key={item.slug}
            to={`/designs/${design.id}/components/${item.slug}`}
          >
            <DisplayCard className="overflow-hidden bg-secondary!">
              <div className="pointer-events-none flex w-full items-center justify-center px-6">
                {item.preview}
              </div>
            </DisplayCard>
            <h2 className="mt-4 text-xl font-medium">{item.label}</h2>
          </Link>
        ))}
      </section>
    </main>
  )
}
