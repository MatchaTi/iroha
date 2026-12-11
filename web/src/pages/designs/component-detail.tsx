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
import { ButtonDoc } from "./component-docs/button"
import { ButtonGroupDoc } from "./component-docs/button-group"

const DOCS: Record<string, (design: Design) => React.ReactNode> = {
  accordion: (design) => <AccordionDoc design={design} />,
  alert: (design) => <AlertDoc design={design} />,
  "alert-dialog": (design) => <AlertDialogDoc design={design} />,
  button: (design) => <ButtonDoc design={design} />,
  "button-group": (design) => <ButtonGroupDoc design={design} />,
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
