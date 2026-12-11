import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { CircleAlert, Info, TriangleAlert } from "lucide-react"

export function AlertDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Alert"
      title="Alerts"
      description="An alert highlights a message that needs the user's attention."
      preview={
        <Alert>
          <Info />
          <AlertTitle>Heads up!</AlertTitle>
          <AlertDescription>You can add components here.</AlertDescription>
        </Alert>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Variants">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Default">
                  <Alert>
                    <Info />
                    <AlertTitle>Information</AlertTitle>
                    <AlertDescription>
                      Something worth knowing.
                    </AlertDescription>
                  </Alert>
                </DocTile>
                <DocTile label="Destructive">
                  <Alert variant="destructive">
                    <CircleAlert />
                    <AlertTitle>Something went wrong</AlertTitle>
                    <AlertDescription>
                      Your changes could not be saved.
                    </AlertDescription>
                  </Alert>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Content">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Title only">
                  <Alert>
                    <AlertTitle>Your trial ends soon</AlertTitle>
                  </Alert>
                </DocTile>
                <DocTile label="Title + description">
                  <Alert>
                    <AlertTitle>Your trial ends soon</AlertTitle>
                    <AlertDescription>
                      Upgrade to keep your projects active.
                    </AlertDescription>
                  </Alert>
                </DocTile>
                <DocTile label="Without icon">
                  <Alert>
                    <AlertTitle>Your trial ends soon</AlertTitle>
                    <AlertDescription>
                      Upgrade to keep your projects active.
                    </AlertDescription>
                  </Alert>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With icon">
                  <Alert>
                    <TriangleAlert />
                    <AlertTitle>Unsaved changes</AlertTitle>
                    <AlertDescription>
                      Leaving now will discard them.
                    </AlertDescription>
                  </Alert>
                </DocTile>
                <DocTile label="With action">
                  <Alert>
                    <Info />
                    <AlertTitle>Update available</AlertTitle>
                    <AlertDescription>
                      A new version is ready to install.
                    </AlertDescription>
                    <AlertAction>
                      <Button size="sm" variant="outline">
                        Update
                      </Button>
                    </AlertAction>
                  </Alert>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-lg space-y-4">
              <Alert>
                <Info />
                <AlertTitle>Scheduled maintenance</AlertTitle>
                <AlertDescription>
                  Iroha will be read-only on Saturday from 02:00 to 04:00 UTC.
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <CircleAlert />
                <AlertTitle>Payment failed</AlertTitle>
                <AlertDescription>
                  We could not charge your card ending in 4242.
                </AlertDescription>
                <AlertAction>
                  <Button size="sm" variant="outline">
                    Retry
                  </Button>
                </AlertAction>
              </Alert>
              <Alert>
                <TriangleAlert />
                <AlertTitle>Storage almost full</AlertTitle>
                <AlertDescription>
                  You have used 92% of your plan's storage.
                </AlertDescription>
              </Alert>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Variants",
                values: ["Default", "Destructive"],
              },
              {
                label: "Content",
                values: ["Title", "Title + Description"],
              },
              {
                label: "Icon",
                values: ["True", "False"],
              },
              {
                label: "Action",
                values: ["None", "Button action"],
              },
              {
                label: "State",
                values: ["Static (non-dismissible)"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
