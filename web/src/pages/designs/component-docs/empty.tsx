import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { FolderPlus, Inbox, Plus, Search } from "lucide-react"

export function EmptyDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Empty"
      title="Empty States"
      description="An empty state explains why a view has no content and what to do next."
      preview={
        <Empty className="w-full border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Inbox />
            </EmptyMedia>
            <EmptyTitle>No messages</EmptyTitle>
          </EmptyHeader>
        </Empty>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Empty className="w-full border p-6">
                    <EmptyHeader>
                      <EmptyTitle>No content</EmptyTitle>
                      <EmptyDescription>
                        There is nothing here yet.
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                </DocTile>
                <DocTile label="With icon">
                  <Empty className="w-full border p-6">
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <Inbox />
                      </EmptyMedia>
                      <EmptyTitle>No messages</EmptyTitle>
                      <EmptyDescription>
                        New messages will appear here.
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                </DocTile>
                <DocTile label="With action">
                  <Empty className="w-full border p-6">
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <FolderPlus />
                      </EmptyMedia>
                      <EmptyTitle>No projects</EmptyTitle>
                      <EmptyDescription>
                        Create your first project to get started.
                      </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                      <Button size="sm">
                        <Plus />
                        New project
                      </Button>
                    </EmptyContent>
                  </Empty>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Minimal">
                  <Empty className="w-full border p-6">
                    <EmptyTitle>No results</EmptyTitle>
                  </Empty>
                </DocTile>
                <DocTile label="Search">
                  <Empty className="w-full border p-6">
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <Search />
                      </EmptyMedia>
                      <EmptyTitle>No matches</EmptyTitle>
                      <EmptyDescription>
                        Try a different search term.
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                </DocTile>
                <DocTile label="In card">
                  <Card className="w-full">
                    <CardContent>
                      <Empty className="p-6">
                        <EmptyHeader>
                          <EmptyMedia variant="icon">
                            <FolderPlus />
                          </EmptyMedia>
                          <EmptyTitle>No projects</EmptyTitle>
                          <EmptyDescription>
                            Start by creating a project.
                          </EmptyDescription>
                        </EmptyHeader>
                      </Empty>
                    </CardContent>
                  </Card>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md rounded-3xl bg-background p-6 shadow-xl">
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <FolderPlus />
                  </EmptyMedia>
                  <EmptyTitle>No projects yet</EmptyTitle>
                  <EmptyDescription>
                    Projects keep your files, feedback, and releases together.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button>
                    <Plus />
                    Create project
                  </Button>
                  <p className="text-xs">
                    Or import an existing project from GitHub.
                  </p>
                </EmptyContent>
              </Empty>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Types",
                values: ["Default", "With icon", "With action"],
              },
              {
                label: "Anatomy",
                values: ["Header", "Media", "Title", "Description", "Content"],
              },
              {
                label: "Media",
                values: ["Icon", "Illustration", "None"],
              },
              {
                label: "Action",
                values: ["None", "Button", "Button + hint"],
              },
              {
                label: "Container",
                values: ["Bordered", "In card", "Plain"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
