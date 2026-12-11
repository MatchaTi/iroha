import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"

export function AccordionDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Accordion"
      title="Accordions"
      description="An accordion stacks sections of content and reveals one at a time."
      preview={
        <Accordion defaultValue={["item-1"]}>
          <AccordionItem value="item-1">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>
              Yes. It adheres to the WAI-ARIA pattern.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is it styled?</AccordionTrigger>
            <AccordionContent>
              Yes. It comes with default styles.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Types">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Single">
                  <Accordion defaultValue={["item-1"]} className="text-xs">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>First item</AccordionTrigger>
                      <AccordionContent>Only one opens.</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Second item</AccordionTrigger>
                      <AccordionContent>Others close.</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </DocTile>
                <DocTile label="Multiple">
                  <Accordion
                    multiple
                    defaultValue={["item-1", "item-2"]}
                    className="text-xs"
                  >
                    <AccordionItem value="item-1">
                      <AccordionTrigger>First item</AccordionTrigger>
                      <AccordionContent>Stays open.</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger>Second item</AccordionTrigger>
                      <AccordionContent>Also stays open.</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Content">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Title only">
                  <Accordion defaultValue={["item-1"]} className="text-xs">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>Question</AccordionTrigger>
                      <AccordionContent>Answer content.</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </DocTile>
                <DocTile label="Title + description">
                  <Accordion defaultValue={["item-1"]} className="text-xs">
                    <AccordionItem value="item-1">
                      <AccordionTrigger>
                        <span className="space-y-0.5">
                          <span className="block">Question</span>
                          <span className="block text-xs font-normal">
                            Short supporting text.
                          </span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent>Answer content.</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Interactions">
              <div className="space-y-4">
                <p className="text-sm font-medium">States</p>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <DocTile label="Collapsed">
                    <Accordion className="text-xs">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Question</AccordionTrigger>
                        <AccordionContent>Answer content.</AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </DocTile>
                  <DocTile label="Expanded">
                    <Accordion defaultValue={["item-1"]} className="text-xs">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Question</AccordionTrigger>
                        <AccordionContent>Answer content.</AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </DocTile>
                  <DocTile label="Disabled">
                    <Accordion disabled className="text-xs">
                      <AccordionItem value="item-1">
                        <AccordionTrigger>Question</AccordionTrigger>
                        <AccordionContent>Answer content.</AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </DocTile>
                </div>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-lg space-y-6">
              <div className="space-y-1 text-center">
                <h3 className="text-2xl font-medium">Frequently asked</h3>
                <p className="text-sm">
                  Everything you need to know about the product.
                </p>
              </div>
              <Accordion defaultValue={["item-1"]}>
                <AccordionItem value="item-1">
                  <AccordionTrigger>How do I get started?</AccordionTrigger>
                  <AccordionContent>
                    Create an account, pick a template, and publish your first
                    project in minutes.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Can I change plans later?</AccordionTrigger>
                  <AccordionContent>
                    Yes. You can upgrade or downgrade at any time from your
                    billing settings.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>Do you offer support?</AccordionTrigger>
                  <AccordionContent>
                    Our team replies within one business day on every plan.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>Is there a free trial?</AccordionTrigger>
                  <AccordionContent>
                    Every plan starts with a 14-day free trial, no card needed.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Types",
                values: ["Single", "Multiple"],
              },
              {
                label: "Content",
                values: ["Title only", "Title + Description"],
              },
              {
                label: "State",
                values: ["Collapsed", "Expanded", "Disabled"],
              },
              {
                label: "Icon",
                values: ["Chevron down", "Chevron up"],
              },
              {
                label: "Container",
                values: ["Bordered", "Rounded", "Divided rows"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
