import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
} from "recharts"

const DATA = [
  { month: "Jan", value: 32 },
  { month: "Feb", value: 54 },
  { month: "Mar", value: 41 },
  { month: "Apr", value: 68 },
]

const SINGLE_CONFIG = {
  value: { label: "Value", color: "var(--chart-1)" },
} satisfies ChartConfig

const MULTI_DATA = [
  { month: "Jan", desktop: 42, mobile: 28 },
  { month: "Feb", desktop: 55, mobile: 34 },
  { month: "Mar", desktop: 48, mobile: 39 },
  { month: "Apr", desktop: 64, mobile: 46 },
]

const MULTI_CONFIG = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig

const PIE_DATA = [
  { name: "Chrome", value: 52 },
  { name: "Safari", value: 30 },
  { name: "Firefox", value: 18 },
]

const PIE_CONFIG = {
  chrome: { label: "Chrome", color: "var(--chart-1)" },
  safari: { label: "Safari", color: "var(--chart-2)" },
  firefox: { label: "Firefox", color: "var(--chart-3)" },
} satisfies ChartConfig

const PIE_COLORS = [
  "var(--color-chrome)",
  "var(--color-safari)",
  "var(--color-firefox)",
]

export function ChartDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Chart"
      title="Charts"
      description="A chart turns numeric data into a visual pattern that is easier to compare."
      preview={
        <ChartContainer config={SINGLE_CONFIG} className="h-full w-full">
          <BarChart data={DATA}>
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={4}
            />
            <Bar dataKey="value" fill="var(--color-value)" radius={4} />
          </BarChart>
        </ChartContainer>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <DocTile label="Bar">
                  <ChartContainer
                    config={SINGLE_CONFIG}
                    className="h-24 w-full"
                  >
                    <BarChart data={DATA}>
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
                      />
                    </BarChart>
                  </ChartContainer>
                </DocTile>
                <DocTile label="Line">
                  <ChartContainer
                    config={SINGLE_CONFIG}
                    className="h-24 w-full"
                  >
                    <LineChart data={DATA}>
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={4}
                      />
                      <Line
                        dataKey="value"
                        type="monotone"
                        stroke="var(--color-value)"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ChartContainer>
                </DocTile>
                <DocTile label="Area">
                  <ChartContainer
                    config={SINGLE_CONFIG}
                    className="h-24 w-full"
                  >
                    <AreaChart data={DATA}>
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={4}
                      />
                      <Area
                        dataKey="value"
                        type="monotone"
                        fill="var(--color-value)"
                        fillOpacity={0.2}
                        stroke="var(--color-value)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ChartContainer>
                </DocTile>
                <DocTile label="Pie">
                  <ChartContainer config={PIE_CONFIG} className="h-24 w-full">
                    <PieChart>
                      <Pie
                        data={PIE_DATA}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={16}
                        outerRadius={36}
                        strokeWidth={0}
                      >
                        {PIE_DATA.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={PIE_COLORS[index % PIE_COLORS.length]}
                          />
                        ))}
                      </Pie>
                    </PieChart>
                  </ChartContainer>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Features">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Tooltip">
                  <ChartContainer
                    config={SINGLE_CONFIG}
                    className="h-24 w-full"
                  >
                    <BarChart data={DATA}>
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={4}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar
                        dataKey="value"
                        fill="var(--color-value)"
                        radius={4}
                      />
                    </BarChart>
                  </ChartContainer>
                </DocTile>
                <DocTile label="Legend">
                  <ChartContainer config={MULTI_CONFIG} className="h-24 w-full">
                    <BarChart data={MULTI_DATA}>
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={4}
                      />
                      <ChartLegend content={<ChartLegendContent />} />
                      <Bar
                        dataKey="desktop"
                        fill="var(--color-desktop)"
                        radius={4}
                      />
                      <Bar
                        dataKey="mobile"
                        fill="var(--color-mobile)"
                        radius={4}
                      />
                    </BarChart>
                  </ChartContainer>
                </DocTile>
                <DocTile label="Grid">
                  <ChartContainer
                    config={SINGLE_CONFIG}
                    className="h-24 w-full"
                  >
                    <BarChart data={DATA}>
                      <CartesianGrid vertical={false} />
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
                      />
                    </BarChart>
                  </ChartContainer>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-xl rounded-3xl bg-background p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-medium">Sessions</h3>
                  <p className="text-sm">Desktop vs mobile over four months.</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-medium text-foreground">1,284</p>
                  <p className="text-xs">+12.4% this quarter</p>
                </div>
              </div>
              <ChartContainer
                config={MULTI_CONFIG}
                className="mt-6 h-56 w-full"
              >
                <AreaChart data={MULTI_DATA}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Area
                    dataKey="desktop"
                    type="monotone"
                    fill="var(--color-desktop)"
                    fillOpacity={0.2}
                    stroke="var(--color-desktop)"
                    strokeWidth={2}
                  />
                  <Area
                    dataKey="mobile"
                    type="monotone"
                    fill="var(--color-mobile)"
                    fillOpacity={0.2}
                    stroke="var(--color-mobile)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Types",
                values: ["Bar", "Line", "Area", "Pie"],
              },
              {
                label: "Features",
                values: ["Tooltip", "Legend", "Grid"],
              },
              {
                label: "Series",
                values: ["Single", "Multiple"],
              },
              {
                label: "Color",
                values: ["Chart tokens (--chart-1 … --chart-5)"],
              },
              {
                label: "State",
                values: ["Rest", "Hover"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
