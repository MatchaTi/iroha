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
import { CheckboxDoc } from "./component-docs/checkbox"
import { CollapsibleDoc } from "./component-docs/collapsible"
import { ComboboxDoc } from "./component-docs/combobox"
import { CommandDoc } from "./component-docs/command"
import { ContextMenuDoc } from "./component-docs/context-menu"
import { DialogDoc } from "./component-docs/dialog"
import { DrawerDoc } from "./component-docs/drawer"
import { DropdownMenuDoc } from "./component-docs/dropdown-menu"
import { EmptyDoc } from "./component-docs/empty"
import { FieldDoc } from "./component-docs/field"
import { HoverCardDoc } from "./component-docs/hover-card"
import { InputDoc } from "./component-docs/input"
import { InputGroupDoc } from "./component-docs/input-group"
import { InputOTPDoc } from "./component-docs/input-otp"
import { ItemDoc } from "./component-docs/item"
import { KbdDoc } from "./component-docs/kbd"
import { LabelDoc } from "./component-docs/label"
import { MenubarDoc } from "./component-docs/menubar"
import { NativeSelectDoc } from "./component-docs/native-select"
import { NavigationMenuDoc } from "./component-docs/navigation-menu"
import { PaginationDoc } from "./component-docs/pagination"
import { PopoverDoc } from "./component-docs/popover"
import { ProgressDoc } from "./component-docs/progress"
import { RadioGroupDoc } from "./component-docs/radio-group"
import { ResizableDoc } from "./component-docs/resizable"
import { ScrollAreaDoc } from "./component-docs/scroll-area"
import { SelectDoc } from "./component-docs/select"
import { SeparatorDoc } from "./component-docs/separator"
import { SheetDoc } from "./component-docs/sheet"
import { SidebarDoc } from "./component-docs/sidebar"
import { SkeletonDoc } from "./component-docs/skeleton"
import { SliderDoc } from "./component-docs/slider"
import { SpinnerDoc } from "./component-docs/spinner"
import { SwitchDoc } from "./component-docs/switch"
import { TableDoc } from "./component-docs/table"
import { TabsDoc } from "./component-docs/tabs"
import { TextareaDoc } from "./component-docs/textarea"
import { ToastDoc } from "./component-docs/toast"
import { ToggleDoc } from "./component-docs/toggle"
import { ToggleGroupDoc } from "./component-docs/toggle-group"
import { TooltipDoc } from "./component-docs/tooltip"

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
  checkbox: (design) => <CheckboxDoc design={design} />,
  collapsible: (design) => <CollapsibleDoc design={design} />,
  combobox: (design) => <ComboboxDoc design={design} />,
  command: (design) => <CommandDoc design={design} />,
  "context-menu": (design) => <ContextMenuDoc design={design} />,
  dialog: (design) => <DialogDoc design={design} />,
  drawer: (design) => <DrawerDoc design={design} />,
  "dropdown-menu": (design) => <DropdownMenuDoc design={design} />,
  empty: (design) => <EmptyDoc design={design} />,
  field: (design) => <FieldDoc design={design} />,
  "hover-card": (design) => <HoverCardDoc design={design} />,
  input: (design) => <InputDoc design={design} />,
  "input-group": (design) => <InputGroupDoc design={design} />,
  "input-otp": (design) => <InputOTPDoc design={design} />,
  item: (design) => <ItemDoc design={design} />,
  kbd: (design) => <KbdDoc design={design} />,
  label: (design) => <LabelDoc design={design} />,
  menubar: (design) => <MenubarDoc design={design} />,
  "native-select": (design) => <NativeSelectDoc design={design} />,
  "navigation-menu": (design) => <NavigationMenuDoc design={design} />,
  pagination: (design) => <PaginationDoc design={design} />,
  popover: (design) => <PopoverDoc design={design} />,
  progress: (design) => <ProgressDoc design={design} />,
  "radio-group": (design) => <RadioGroupDoc design={design} />,
  resizable: (design) => <ResizableDoc design={design} />,
  "scroll-area": (design) => <ScrollAreaDoc design={design} />,
  select: (design) => <SelectDoc design={design} />,
  separator: (design) => <SeparatorDoc design={design} />,
  sheet: (design) => <SheetDoc design={design} />,
  sidebar: (design) => <SidebarDoc design={design} />,
  skeleton: (design) => <SkeletonDoc design={design} />,
  slider: (design) => <SliderDoc design={design} />,
  spinner: (design) => <SpinnerDoc design={design} />,
  switch: (design) => <SwitchDoc design={design} />,
  table: (design) => <TableDoc design={design} />,
  tabs: (design) => <TabsDoc design={design} />,
  textarea: (design) => <TextareaDoc design={design} />,
  toast: (design) => <ToastDoc design={design} />,
  toggle: (design) => <ToggleDoc design={design} />,
  "toggle-group": (design) => <ToggleGroupDoc design={design} />,
  tooltip: (design) => <TooltipDoc design={design} />,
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
