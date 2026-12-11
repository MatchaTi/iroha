import { ComponentDocLayout } from "@/components/designs/component-doc"
import { COMPONENT_PREVIEWS } from "@/components/display/component-previews"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { useDesignStore } from "@/store/use-design"
import type { Design } from "@/store/use-design"
import { Construction } from "lucide-react"
import { useParams } from "react-router"
import { AccordionDoc } from "./component-docs/accordion"
import { AlertDoc } from "./component-docs/alert"
import { AlertDialogDoc } from "./component-docs/alert-dialog"
import { AspectRatioDoc } from "./component-docs/aspect-ratio"
import { AvatarDoc } from "./component-docs/avatar"
import { BadgeDoc } from "./component-docs/badge"
import { BreadcrumbDoc } from "./component-docs/breadcrumb"
import { ButtonDoc } from "./component-docs/button"
import { ButtonGroupDoc } from "./component-docs/button-group"
import { CalendarDoc } from "./component-docs/calendar"
import { CardDoc } from "./component-docs/card"
import { CarouselDoc } from "./component-docs/carousel"
import { ChartDoc } from "./component-docs/chart"

const DOCS: Record<string, (design: Design) => React.ReactNode> = {
  accordion: (design) => <AccordionDoc design={design} />,
  alert: (design) => <AlertDoc design={design} />,
  "alert-dialog": (design) => <AlertDialogDoc design={design} />,
  "aspect-ratio": (design) => <AspectRatioDoc design={design} />,
  avatar: (design) => <AvatarDoc design={design} />,
  badge: (design) => <BadgeDoc design={design} />,
  breadcrumb: (design) => <BreadcrumbDoc design={design} />,
  button: (design) => <ButtonDoc design={design} />,
  "button-group": (design) => <ButtonGroupDoc design={design} />,
  calendar: (design) => <CalendarDoc design={design} />,
  card: (design) => <CardDoc design={design} />,
  carousel: (design) => <CarouselDoc design={design} />,
  chart: (design) => <ChartDoc design={design} />,
}

export function ComponentDetailPage() {
  const { id, slug } = useParams<{ id: string; slug: string }>()
  const getDesign = useDesignStore((state) => state.getDesign)
  const design = getDesign(id ?? "")

  if (!design) {
    return
  }

  const doc = slug ? DOCS[slug] : undefined

  if (doc) {
    return doc(design)
  }

  const item = COMPONENT_PREVIEWS.find((entry) => entry.slug === slug)

  if (!item) {
    return (
      <ComponentDocLayout
        designId={design.id}
        designName={design.name}
        breadcrumbLabel="Not found"
        title="Not found"
        description="This component does not exist in the design system."
        preview={<Construction />}
      >
        <p>Pick a component from the Components page.</p>
      </ComponentDocLayout>
    )
  }

  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel={item.label}
      title={item.label}
      description="Documentation for this component is coming soon."
      preview={item.preview}
    >
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Construction />
          </EmptyMedia>
          <EmptyTitle>Coming soon</EmptyTitle>
          <EmptyDescription>
            {item.label} documentation is not ready yet.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </ComponentDocLayout>
  )
}
