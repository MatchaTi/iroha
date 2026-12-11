import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"

export function PaginationDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Pagination"
      title="Pagination"
      description="Pagination splits long result sets into pages the user can move between."
      preview={
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Basic">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious href="#" />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">1</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">2</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">3</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </DocTile>
                <DocTile label="Active page">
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
                        <PaginationLink href="#">3</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </DocTile>
                <DocTile label="With ellipsis">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious href="#" />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">1</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">8</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#" isActive>
                          9
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">10</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </DocTile>
                <DocTile label="Previous and next">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious href="#" />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#" isActive>
                          1
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </DocTile>
                <DocTile label="Compact">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious href="#" text="" />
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
                        <PaginationLink href="#">3</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#" text="" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </DocTile>
                <DocTile label="Borderless">
                  <Pagination>
                    <PaginationContent className="rounded-full border p-1">
                      <PaginationItem>
                        <PaginationPrevious href="#" text="" />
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
                        <PaginationLink href="#">3</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#" text="" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationLink href="#">1</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">2</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">3</PaginationLink>
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </DocTile>
                <DocTile label="Active">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationLink href="#">1</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#" isActive>
                          2
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">3</PaginationLink>
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </DocTile>
                <DocTile label="Disabled">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          href="#"
                          aria-disabled
                          className="pointer-events-none opacity-50"
                        />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#" isActive>
                          1
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext
                          href="#"
                          aria-disabled
                          className="pointer-events-none opacity-50"
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-lg rounded-3xl bg-background p-4 shadow-lg">
              <div className="space-y-3">
                {[
                  { name: "Q3 report.pdf", meta: "2.4 MB" },
                  { name: "Brand kit.zip", meta: "18.1 MB" },
                  { name: "Roadmap.fig", meta: "6.7 MB" },
                ].map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center justify-between gap-4 rounded-2xl border px-3 py-2.5"
                  >
                    <p className="text-sm font-medium text-foreground">
                      {file.name}
                    </p>
                    <p className="text-xs">{file.meta}</p>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <p className="text-xs">Showing 1–10 of 42 files</p>
                <Pagination className="mx-0 w-auto">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious href="#" text="" />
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
                      <PaginationLink href="#">3</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext href="#" text="" />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Item size",
                values: ["36 × 36px"],
              },
              {
                label: "Variants",
                values: ["Ghost", "Outline (active)"],
              },
              {
                label: "Composition",
                values: ["Previous", "Link", "Ellipsis", "Next"],
              },
              {
                label: "States",
                values: ["Default", "Active", "Disabled"],
              },
              {
                label: "Tokens",
                values: ["text-sm", "bg-muted", "border-border"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
