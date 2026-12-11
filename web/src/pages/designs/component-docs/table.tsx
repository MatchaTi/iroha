import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Design } from "@/store/use-design"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"

const MEMBERS = [
  { name: "Ada Lovelace", email: "ada@iroha.app", role: "Owner" },
  { name: "Linus Nyman", email: "linus@iroha.app", role: "Editor" },
  { name: "Mika Kudo", email: "mika@iroha.app", role: "Viewer" },
]

export function TableDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Table"
      title="Tables"
      description="A table presents rows of data in columns so it can be scanned and compared."
      preview={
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
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Structure">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Basic">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Role</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MEMBERS.slice(0, 3).map((member) => (
                        <TableRow key={member.name}>
                          <TableCell>{member.name}</TableCell>
                          <TableCell>{member.role}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </DocTile>
                <DocTile label="With caption">
                  <Table className="text-xs">
                    <TableCaption>A list of team members.</TableCaption>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Role</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MEMBERS.slice(0, 2).map((member) => (
                        <TableRow key={member.name}>
                          <TableCell>{member.name}</TableCell>
                          <TableCell>{member.role}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </DocTile>
                <DocTile label="With footer">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead className="text-right">Price</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Design seat</TableCell>
                        <TableCell className="text-right">$12</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Storage</TableCell>
                        <TableCell className="text-right">$4</TableCell>
                      </TableRow>
                    </TableBody>
                    <TableFooter>
                      <TableRow>
                        <TableCell>Total</TableCell>
                        <TableCell className="text-right">$16</TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </DocTile>
                <DocTile label="Compact">
                  <Table className="text-xs [&_td]:p-2 [&_th]:h-8 [&_th]:p-2">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Key</TableHead>
                        <TableHead>Value</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        ["Radius", "1rem"],
                        ["Spacing", "4px"],
                        ["Font", "Inter"],
                        ["Shadow", "Soft"],
                      ].map(([key, value]) => (
                        <TableRow key={key}>
                          <TableCell>{key}</TableCell>
                          <TableCell>{value}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </DocTile>
                <DocTile label="Numeric columns">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Plan</TableHead>
                        <TableHead className="text-right">Seats</TableHead>
                        <TableHead className="text-right">Cost</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Starter</TableCell>
                        <TableCell className="text-right">3</TableCell>
                        <TableCell className="text-right">$0</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Pro</TableCell>
                        <TableCell className="text-right">10</TableCell>
                        <TableCell className="text-right">$24</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Team</TableCell>
                        <TableCell className="text-right">25</TableCell>
                        <TableCell className="text-right">$80</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </DocTile>
                <DocTile label="Sortable header">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead>
                          <span className="flex items-center gap-1">
                            Name
                            <ArrowUpDown className="size-3" />
                          </span>
                        </TableHead>
                        <TableHead>
                          <span className="flex items-center gap-1">
                            Joined
                            <ArrowUpDown className="size-3" />
                          </span>
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MEMBERS.map((member, index) => (
                        <TableRow key={member.name}>
                          <TableCell>{member.name}</TableCell>
                          <TableCell>{2021 + index}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Content">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With badges">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Project</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          name: "Website",
                          status: "Active",
                          variant: "success" as const,
                        },
                        {
                          name: "Mobile app",
                          status: "Paused",
                          variant: "warning" as const,
                        },
                        {
                          name: "Brand kit",
                          status: "Blocked",
                          variant: "error" as const,
                        },
                      ].map((project) => (
                        <TableRow key={project.name}>
                          <TableCell>{project.name}</TableCell>
                          <TableCell>
                            <Badge variant={project.variant}>
                              {project.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </DocTile>
                <DocTile label="With avatar">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Member</TableHead>
                        <TableHead>Role</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MEMBERS.map((member) => (
                        <TableRow key={member.name}>
                          <TableCell>
                            <span className="flex items-center gap-2">
                              <Avatar size="sm">
                                <AvatarFallback>
                                  {member.name
                                    .split(" ")
                                    .map((part) => part[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              {member.name}
                            </span>
                          </TableCell>
                          <TableCell>{member.role}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </DocTile>
                <DocTile label="Selected row">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Role</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MEMBERS.map((member, index) => (
                        <TableRow
                          key={member.name}
                          data-state={index === 1 ? "selected" : undefined}
                        >
                          <TableCell>{member.name}</TableCell>
                          <TableCell>{member.role}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </DocTile>
                <DocTile label="With selection">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-8">
                          <Checkbox aria-label="Select all" />
                        </TableHead>
                        <TableHead>Name</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MEMBERS.slice(0, 2).map((member) => (
                        <TableRow key={member.name}>
                          <TableCell>
                            <Checkbox
                              aria-label={`Select ${member.name}`}
                              defaultChecked
                            />
                          </TableCell>
                          <TableCell>{member.name}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </DocTile>
                <DocTile label="With actions">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Document</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {["Q3 report.pdf", "Brand kit.zip"].map((file) => (
                        <TableRow key={file}>
                          <TableCell>{file}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="icon-sm"
                              variant="ghost"
                              aria-label="More"
                            >
                              <MoreHorizontal />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </DocTile>
                <DocTile label="Empty">
                  <Table className="text-xs">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell
                          colSpan={2}
                          className="h-24 text-center whitespace-normal"
                        >
                          <p className="text-sm font-medium text-foreground">
                            No results
                          </p>
                          <p className="text-xs">Try a different search.</p>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-xl rounded-3xl bg-background p-5 shadow-lg">
              <div className="flex items-center justify-between gap-4 pb-4">
                <div className="space-y-0.5">
                  <h3 className="font-medium">Invoices</h3>
                  <p className="text-sm">October 2026 billing period.</p>
                </div>
                <Button size="sm" variant="outline">
                  Export
                </Button>
              </div>
              <Table className="text-xs sm:text-sm">
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      id: "INV-1042",
                      client: "Acme Studio",
                      status: "Paid",
                      variant: "success" as const,
                      amount: "$1,240",
                    },
                    {
                      id: "INV-1041",
                      client: "Northwind",
                      status: "Pending",
                      variant: "warning" as const,
                      amount: "$860",
                    },
                    {
                      id: "INV-1040",
                      client: "Globex",
                      status: "Overdue",
                      variant: "error" as const,
                      amount: "$420",
                    },
                    {
                      id: "INV-1039",
                      client: "Initech",
                      status: "Paid",
                      variant: "success" as const,
                      amount: "$2,100",
                    },
                  ].map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium text-foreground">
                        {invoice.id}
                      </TableCell>
                      <TableCell>{invoice.client}</TableCell>
                      <TableCell>
                        <Badge variant={invoice.variant}>
                          {invoice.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {invoice.amount}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={3}>Total outstanding</TableCell>
                    <TableCell className="text-right">$1,280</TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Row height",
                values: ["48px", "Compact via padding"],
              },
              {
                label: "Header",
                values: ["Medium weight", "Foreground color", "Bottom border"],
              },
              {
                label: "Cell padding",
                values: ["12px"],
              },
              {
                label: "States",
                values: ["Default", "Hover", "Selected", "Empty"],
              },
              {
                label: "Composition",
                values: [
                  "Header",
                  "Body",
                  "Footer",
                  "Row",
                  "Head",
                  "Cell",
                  "Caption",
                ],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
