import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  AlignLeft,
  AlignRight,
  Bell,
  Bold,
  ChevronDown,
  ChevronRight,
  Info,
  Italic,
  MoreHorizontal,
  Plus,
  Search,
} from "lucide-react"
import { Bar, BarChart, XAxis } from "recharts"

export type ComponentPreview = {
  label: string
  slug: string
  preview: React.ReactNode
}

const CHART_DATA = [
  { month: "Jan", value: 32 },
  { month: "Feb", value: 54 },
  { month: "Mar", value: 41 },
  { month: "Apr", value: 68 },
]

const CHART_CONFIG = {
  value: { label: "Value", color: "var(--chart-1)" },
} satisfies ChartConfig

/** One compact live preview per shadcn component, shown on the selection page. */
export const COMPONENT_PREVIEWS: ComponentPreview[] = [
  {
    label: "Accordion",
    slug: "accordion",
    preview: (
      <Accordion defaultValue={["item-1"]} className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger className="p-3 text-xs">
            Is it accessible?
          </AccordionTrigger>
          <AccordionContent className="text-xs">
            Yes. It adheres to the WAI-ARIA pattern.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="p-3 text-xs">
            Is it styled?
          </AccordionTrigger>
          <AccordionContent className="text-xs">
            Yes. It comes with default styles.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    label: "Alert",
    slug: "alert",
    preview: (
      <Alert className="w-full">
        <Info />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components here.</AlertDescription>
      </Alert>
    ),
  },
  {
    label: "Alert Dialog",
    slug: "alert-dialog",
    preview: (
      <AlertDialog>
        <AlertDialogTrigger render={<Button size="sm">Delete</Button>} />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
  {
    label: "Aspect Ratio",
    slug: "aspect-ratio",
    preview: (
      <AspectRatio
        ratio={16 / 9}
        className="w-full max-w-44 rounded-xl bg-muted"
      />
    ),
  },
  {
    label: "Avatar",
    slug: "avatar",
    preview: (
      <Avatar className="size-14">
        <AvatarFallback>IR</AvatarFallback>
      </Avatar>
    ),
  },
  {
    label: "Badge",
    slug: "badge",
    preview: (
      <div className="flex flex-wrap justify-center gap-2">
        <Badge>Badge</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
      </div>
    ),
  },
  {
    label: "Breadcrumb",
    slug: "breadcrumb",
    preview: (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Components</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
  },
  {
    label: "Button",
    slug: "button",
    preview: (
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm">Button</Button>
        <Button size="sm" variant="outline">
          Outline
        </Button>
      </div>
    ),
  },
  {
    label: "Button Group",
    slug: "button-group",
    preview: (
      <ButtonGroup>
        <Button size="sm" variant="outline">
          Left
        </Button>
        <Button size="sm" variant="outline">
          Right
        </Button>
      </ButtonGroup>
    ),
  },
  {
    label: "Calendar",
    slug: "calendar",
    preview: (
      <div className="scale-[0.62]">
        <Calendar
          mode="single"
          selected={new Date(2026, 5, 12)}
          defaultMonth={new Date(2026, 5, 1)}
          showOutsideDays={false}
        />
      </div>
    ),
  },
  {
    label: "Card",
    slug: "card",
    preview: (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-sm">Card Title</CardTitle>
          <CardDescription className="text-xs">
            Card description
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-xs">Content goes here.</p>
        </CardContent>
      </Card>
    ),
  },
  {
    label: "Carousel",
    slug: "carousel",
    preview: (
      <Carousel className="w-full max-w-40">
        <CarouselContent>
          {[1, 2, 3].map((index) => (
            <CarouselItem key={index}>
              <div className="flex h-24 items-center justify-center rounded-xl bg-muted text-sm">
                {index}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="size-6" />
        <CarouselNext className="size-6" />
      </Carousel>
    ),
  },
  {
    label: "Chart",
    slug: "chart",
    preview: (
      <ChartContainer config={CHART_CONFIG} className="h-28 w-full">
        <BarChart data={CHART_DATA}>
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={4}
          />
          <Bar
            dataKey="value"
            fill="var(--color-value)"
            radius={4}
            barSize={14}
          />
        </BarChart>
      </ChartContainer>
    ),
  },
  {
    label: "Checkbox",
    slug: "checkbox",
    preview: (
      <div className="flex items-center gap-2">
        <Checkbox id="preview-checkbox" defaultChecked />
        <Label htmlFor="preview-checkbox">Accept terms</Label>
      </div>
    ),
  },
  {
    label: "Collapsible",
    slug: "collapsible",
    preview: (
      <Collapsible className="w-full">
        <CollapsibleTrigger
          render={
            <Button
              size="sm"
              variant="outline"
              className="w-full justify-between"
            >
              Toggle <ChevronDown />
            </Button>
          }
        />
        <CollapsibleContent className="pt-2">
          <p className="text-xs">Hidden content revealed on click.</p>
        </CollapsibleContent>
      </Collapsible>
    ),
  },
  {
    label: "Combobox",
    slug: "combobox",
    preview: (
      <Combobox items={["Apple", "Banana", "Cherry", "Grape"]}>
        <ComboboxInput placeholder="Select a fruit..." className="w-full" />
        <ComboboxContent>
          <ComboboxEmpty>No fruit found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    ),
  },
  {
    label: "Command",
    slug: "command",
    preview: (
      <Command className="w-full">
        <CommandInput placeholder="Type a command..." />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>Calendar</CommandItem>
            <CommandItem>Search</CommandItem>
            <CommandItem>Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    label: "Context Menu",
    slug: "context-menu",
    preview: (
      <ContextMenu>
        <ContextMenuTrigger className="grid h-24 w-full place-items-center rounded-xl border border-dashed">
          <p className="text-xs">Right click here</p>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Back</ContextMenuItem>
          <ContextMenuItem>Reload</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem>Inspect</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  },
  {
    label: "Dialog",
    slug: "dialog",
    preview: (
      <Dialog>
        <DialogTrigger render={<Button size="sm">Open Dialog</Button>} />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dialog title</DialogTitle>
            <DialogDescription>
              A short description of the dialog content.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    ),
  },
  {
    label: "Drawer",
    slug: "drawer",
    preview: (
      <Drawer>
        <DrawerTrigger render={<Button size="sm">Open Drawer</Button>} />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Drawer title</DrawerTitle>
            <DrawerDescription>
              A short description of the drawer content.
            </DrawerDescription>
          </DrawerHeader>
        </DrawerContent>
      </Drawer>
    ),
  },
  {
    label: "Dropdown Menu",
    slug: "dropdown-menu",
    preview: (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button size="icon" variant="outline" aria-label="Open menu">
              <MoreHorizontal />
            </Button>
          }
        />
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
  {
    label: "Empty",
    slug: "empty",
    preview: (
      <Empty className="w-full border p-4">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Plus />
          </EmptyMedia>
          <EmptyTitle className="text-sm">No projects</EmptyTitle>
        </EmptyHeader>
      </Empty>
    ),
  },
  {
    label: "Field",
    slug: "field",
    preview: (
      <Field className="w-full">
        <FieldLabel>Email</FieldLabel>
        <Input placeholder="you@example.com" />
        <FieldDescription>We'll never share it.</FieldDescription>
      </Field>
    ),
  },
  {
    label: "Hover Card",
    slug: "hover-card",
    preview: (
      <HoverCard>
        <HoverCardTrigger
          render={
            <Button variant="link" size="sm">
              Hover me
            </Button>
          }
        />
        <HoverCardContent>
          <p className="text-sm font-medium">Iroha Design System</p>
          <p className="text-xs">Tokens, components and more.</p>
        </HoverCardContent>
      </HoverCard>
    ),
  },
  {
    label: "Input",
    slug: "input",
    preview: <Input placeholder="Email" className="w-full" />,
  },
  {
    label: "Input Group",
    slug: "input-group",
    preview: (
      <InputGroup className="w-full">
        <InputGroupInput placeholder="Search..." />
        <InputGroupAddon align="inline-end">
          <Search />
        </InputGroupAddon>
      </InputGroup>
    ),
  },
  {
    label: "Input OTP",
    slug: "input-otp",
    preview: (
      <InputOTP maxLength={4}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    ),
  },
  {
    label: "Item",
    slug: "item",
    preview: (
      <Item variant="outline" className="w-full">
        <ItemMedia variant="icon">
          <Bell />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Notifications</ItemTitle>
          <ItemDescription>Manage your alerts.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <ChevronRight />
        </ItemActions>
      </Item>
    ),
  },
  {
    label: "Kbd",
    slug: "kbd",
    preview: (
      <div className="flex items-center gap-1.5">
        <p className="text-xs">Press</p>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </div>
    ),
  },
  {
    label: "Label",
    slug: "label",
    preview: (
      <div className="flex items-center gap-2">
        <Checkbox id="preview-label" defaultChecked />
        <Label htmlFor="preview-label">Accept terms</Label>
      </div>
    ),
  },
  {
    label: "Menubar",
    slug: "menubar",
    preview: (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New</MenubarItem>
            <MenubarItem>Open</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Save</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Undo</MenubarItem>
            <MenubarItem>Redo</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
  },
  {
    label: "Native Select",
    slug: "native-select",
    preview: (
      <NativeSelect defaultValue="active" className="w-32">
        <NativeSelectOption value="active">Active</NativeSelectOption>
        <NativeSelectOption value="paused">Paused</NativeSelectOption>
        <NativeSelectOption value="archived">Archived</NativeSelectOption>
      </NativeSelect>
    ),
  },
  {
    label: "Navigation Menu",
    slug: "navigation-menu",
    preview: (
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="#">Home</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#">Docs</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
  },
  {
    label: "Pagination",
    slug: "pagination",
    preview: (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    ),
  },
  {
    label: "Popover",
    slug: "popover",
    preview: (
      <Popover>
        <PopoverTrigger
          render={
            <Button size="sm" variant="outline">
              Open Popover
            </Button>
          }
        />
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Popover title</PopoverTitle>
            <PopoverDescription>
              A short description of the popover.
            </PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    ),
  },
  {
    label: "Progress",
    slug: "progress",
    preview: <Progress value={62} className="w-full" />,
  },
  {
    label: "Radio Group",
    slug: "radio-group",
    preview: (
      <RadioGroup defaultValue="comfortable" className="grid gap-2">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="default" id="radio-default" />
          <Label htmlFor="radio-default">Default</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="comfortable" id="radio-comfortable" />
          <Label htmlFor="radio-comfortable">Comfortable</Label>
        </div>
      </RadioGroup>
    ),
  },
  {
    label: "Resizable",
    slug: "resizable",
    preview: (
      <ResizablePanelGroup className="h-28 w-full rounded-xl border">
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center text-xs">
            One
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50}>
          <div className="flex h-full items-center justify-center text-xs">
            Two
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    ),
  },
  {
    label: "Scroll Area",
    slug: "scroll-area",
    preview: (
      <ScrollArea className="h-28 w-full rounded-xl border">
        <div className="space-y-1.5 p-2">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="rounded-md bg-muted px-2 py-1 text-xs">
              Item {index + 1}
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    label: "Select",
    slug: "select",
    preview: (
      <Select defaultValue="apple">
        <SelectTrigger className="w-36">
          <SelectValue>Apple</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="orange">Orange</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
  {
    label: "Separator",
    slug: "separator",
    preview: (
      <div className="w-40 space-y-2">
        <p className="text-xs">Above</p>
        <Separator />
        <p className="text-xs">Below</p>
      </div>
    ),
  },
  {
    label: "Sheet",
    slug: "sheet",
    preview: (
      <Sheet>
        <SheetTrigger render={<Button size="sm">Open Sheet</Button>} />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Sheet title</SheetTitle>
            <SheetDescription>
              A short description of the sheet content.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    ),
  },
  {
    label: "Sidebar",
    slug: "sidebar",
    preview: (
      <div className="flex h-36 w-44 overflow-hidden rounded-2xl border bg-sidebar text-sidebar-foreground shadow-sm">
        <div className="flex w-28 flex-col gap-1 p-2">
          <div className="flex items-center gap-2 px-1 pb-1">
            <div className="flex size-6 items-center justify-center rounded-lg bg-primary text-[10px] font-medium text-primary-foreground">
              I
            </div>
            <p className="text-xs font-medium text-sidebar-foreground">Iroha</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-sidebar-accent px-2 py-1 text-[10px] font-medium text-sidebar-accent-foreground">
            <Search className="size-3" />
            Search
          </div>
          <div className="flex items-center gap-2 px-2 py-1 text-[10px]">
            <Bell className="size-3" />
            Activity
          </div>
          <div className="mt-auto flex items-center gap-2 px-2 py-1 text-[10px]">
            <div className="flex size-4 items-center justify-center rounded-full bg-muted text-[8px]">
              AL
            </div>
            Ada
          </div>
        </div>
        <div className="flex-1 space-y-1.5 border-l bg-background p-2">
          <div className="h-2 w-3/4 rounded-full bg-muted" />
          <div className="h-2 w-1/2 rounded-full bg-muted" />
          <div className="mt-2 h-10 rounded-lg bg-muted" />
        </div>
      </div>
    ),
  },
  {
    label: "Skeleton",
    slug: "skeleton",
    preview: (
      <div className="w-40 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    ),
  },
  {
    label: "Slider",
    slug: "slider",
    preview: <Slider defaultValue={[55]} className="w-36" />,
  },
  {
    label: "Spinner",
    slug: "spinner",
    preview: <Spinner className="size-8" />,
  },
  {
    label: "Switch",
    slug: "switch",
    preview: <Switch defaultChecked />,
  },
  {
    label: "Table",
    slug: "table",
    preview: (
      <Table className="text-xs">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Ada</TableCell>
            <TableCell>Active</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Linus</TableCell>
            <TableCell>Paused</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
  },
  {
    label: "Tabs",
    slug: "tabs",
    preview: (
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="px-1 text-xs">Overview panel</p>
        </TabsContent>
        <TabsContent value="activity">
          <p className="px-1 text-xs">Activity panel</p>
        </TabsContent>
      </Tabs>
    ),
  },
  {
    label: "Textarea",
    slug: "textarea",
    preview: <Textarea placeholder="Write a message..." className="w-full" />,
  },
  {
    label: "Toast",
    slug: "toast",
    preview: (
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          toast.add({
            title: "Toast preview",
            description: "This toast is part of the component gallery.",
            type: "success",
          })
        }
      >
        Show Toast
      </Button>
    ),
  },
  {
    label: "Toggle",
    slug: "toggle",
    preview: (
      <Toggle defaultPressed aria-label="Toggle bold">
        <Bold />
      </Toggle>
    ),
  },
  {
    label: "Toggle Group",
    slug: "toggle-group",
    preview: (
      <ToggleGroup defaultValue={["left"]} spacing={1}>
        <ToggleGroupItem value="left" aria-label="Align left">
          <AlignLeft />
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Align right">
          <AlignRight />
        </ToggleGroupItem>
        <ToggleGroupItem value="bold" aria-label="Bold">
          <Bold />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <Italic />
        </ToggleGroupItem>
      </ToggleGroup>
    ),
  },
  {
    label: "Tooltip",
    slug: "tooltip",
    preview: (
      <Tooltip>
        <TooltipTrigger
          render={
            <Button size="sm" variant="outline">
              Hover me
            </Button>
          }
        />
        <TooltipContent>
          <p>Tooltip content</p>
        </TooltipContent>
      </Tooltip>
    ),
  },
]
