import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { Check, FileText, LoaderCircle } from "lucide-react"

export function ProgressDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Progress"
      title="Progress"
      description="Progress shows how much of a task is complete."
      preview={<Progress value={62} className="w-full max-w-xs" />}
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Values">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Empty">
                  <Progress value={0} className="w-full" />
                </DocTile>
                <DocTile label="Quarter">
                  <Progress value={25} className="w-full" />
                </DocTile>
                <DocTile label="Half">
                  <Progress value={50} className="w-full" />
                </DocTile>
                <DocTile label="Almost done">
                  <Progress value={90} className="w-full" />
                </DocTile>
                <DocTile label="Complete">
                  <Progress value={100} className="w-full" />
                </DocTile>
                <DocTile label="Custom track">
                  <Progress value={62} className="w-full">
                    <div className="flex w-full items-center justify-between">
                      <p className="text-xs">Uploading</p>
                      <p className="text-xs">62%</p>
                    </div>
                  </Progress>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="With label">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Label and value">
                  <Progress value={62} className="w-full">
                    <ProgressLabel>Uploading</ProgressLabel>
                    <ProgressValue />
                  </Progress>
                </DocTile>
                <DocTile label="Steps">
                  <Progress value={60} className="w-full">
                    <div className="flex w-full items-center justify-between">
                      <ProgressLabel>Setup</ProgressLabel>
                      <p className="text-sm">3 of 5 steps</p>
                    </div>
                  </Progress>
                </DocTile>
                <DocTile label="File name">
                  <Progress value={45} className="w-full">
                    <div className="flex w-full items-center justify-between gap-2">
                      <p className="truncate text-xs">Q3 report.pdf</p>
                      <p className="text-xs">45%</p>
                    </div>
                  </Progress>
                </DocTile>
                <DocTile label="Success">
                  <Progress value={100} className="w-full">
                    <div className="flex w-full items-center gap-2">
                      <Check className="size-3.5 text-emerald-600" />
                      <p className="text-sm font-medium text-foreground">
                        Upload complete
                      </p>
                    </div>
                  </Progress>
                </DocTile>
                <DocTile label="In progress">
                  <Progress value={30} className="w-full">
                    <div className="flex w-full items-center gap-2">
                      <LoaderCircle className="size-3.5 animate-spin" />
                      <p className="text-sm font-medium text-foreground">
                        Processing
                      </p>
                    </div>
                  </Progress>
                </DocTile>
                <DocTile label="Queue">
                  <Progress value={75} className="w-full">
                    <div className="flex w-full items-center justify-between gap-2">
                      <p className="text-xs">3 tasks remaining</p>
                      <p className="text-xs">75%</p>
                    </div>
                  </Progress>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-5 shadow-lg">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h3 className="font-medium">Uploads</h3>
                  <p className="text-sm">3 files in this batch.</p>
                </div>
                <p className="text-sm">1 of 3 done</p>
              </div>
              <div className="mt-5 space-y-4">
                {[
                  { name: "Brand kit.zip", size: "18.1 MB", value: 100 },
                  { name: "Q3 report.pdf", size: "2.4 MB", value: 62 },
                  { name: "Roadmap.fig", size: "6.7 MB", value: 25 },
                ].map((file) => (
                  <div key={file.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <FileText className="size-4 shrink-0" />
                        <p className="truncate text-sm font-medium text-foreground">
                          {file.name}
                        </p>
                      </div>
                      <p className="text-xs">{file.value}%</p>
                    </div>
                    <Progress value={file.value} className="w-full">
                      <p className="text-xs">{file.size}</p>
                    </Progress>
                  </div>
                ))}
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Track height",
                values: ["12px"],
              },
              {
                label: "Radius",
                values: ["Full"],
              },
              {
                label: "Values",
                values: ["0–100", "Custom range via min/max"],
              },
              {
                label: "Composition",
                values: ["Label", "Value", "Track", "Indicator"],
              },
              {
                label: "Tokens",
                values: ["bg-muted", "bg-primary"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
