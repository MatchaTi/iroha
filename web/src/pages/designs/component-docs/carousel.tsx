import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"

const SLIDES = [1, 2, 3, 4]

export function CarouselDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Carousel"
      title="Carousels"
      description="A carousel lets the user browse a set of slides one step at a time."
      preview={
        <Carousel className="w-full max-w-40">
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem key={slide}>
                <div className="flex h-20 items-center justify-center rounded-xl bg-muted text-sm">
                  {slide}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2!" />
          <CarouselNext className="right-2!" />
        </Carousel>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Slides per view">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Single">
                  <Carousel className="w-full max-w-40">
                    <CarouselContent>
                      {SLIDES.map((slide) => (
                        <CarouselItem key={slide}>
                          <div className="flex h-20 items-center justify-center rounded-xl bg-muted text-sm">
                            {slide}
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2!" />
                    <CarouselNext className="right-2!" />
                  </Carousel>
                </DocTile>
                <DocTile label="Multiple">
                  <Carousel className="w-full max-w-48">
                    <CarouselContent>
                      {SLIDES.map((slide) => (
                        <CarouselItem key={slide} className="basis-1/2">
                          <div className="flex h-20 items-center justify-center rounded-xl bg-muted text-sm">
                            {slide}
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2!" />
                    <CarouselNext className="right-2!" />
                  </Carousel>
                </DocTile>
                <DocTile label="Vertical">
                  <Carousel orientation="vertical" className="w-40">
                    <CarouselContent className="h-24">
                      {SLIDES.map((slide) => (
                        <CarouselItem key={slide}>
                          <div className="flex h-full items-center justify-center rounded-xl bg-muted text-sm">
                            {slide}
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="top-1!" />
                    <CarouselNext className="bottom-1!" />
                  </Carousel>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="Composition">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="With captions">
                  <Carousel className="w-full max-w-40">
                    <CarouselContent>
                      {SLIDES.map((slide) => (
                        <CarouselItem key={slide}>
                          <div className="space-y-1">
                            <div className="flex h-16 items-center justify-center rounded-xl bg-muted text-sm">
                              {slide}
                            </div>
                            <p className="text-center text-xs">Slide {slide}</p>
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2!" />
                    <CarouselNext className="right-2!" />
                  </Carousel>
                </DocTile>
                <DocTile label="With controls">
                  <div className="flex w-full max-w-40 items-center gap-2">
                    <Carousel className="flex-1">
                      <CarouselContent>
                        {SLIDES.map((slide) => (
                          <CarouselItem key={slide}>
                            <div className="flex h-20 items-center justify-center rounded-xl bg-muted text-sm">
                              {slide}
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="left-2!" />
                      <CarouselNext className="right-2!" />
                    </Carousel>
                  </div>
                </DocTile>
                <DocTile label="With badge">
                  <Carousel className="w-full max-w-40">
                    <CarouselContent>
                      {SLIDES.map((slide) => (
                        <CarouselItem key={slide}>
                          <div className="flex h-20 items-center justify-center rounded-xl bg-muted text-sm">
                            {slide}
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2!" />
                    <CarouselNext className="right-2!" />
                  </Carousel>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-md">
              <Carousel className="w-full">
                <CarouselContent>
                  {[
                    {
                      quote:
                        "The tokens made our Figma and code finally match.",
                      name: "Ada Lovelace",
                      role: "Design lead",
                      initials: "AD",
                    },
                    {
                      quote:
                        "We shipped a full design system in a single sprint.",
                      name: "Linus Nyman",
                      role: "Frontend engineer",
                      initials: "LN",
                    },
                    {
                      quote:
                        "Documentation that the whole team actually reads.",
                      name: "Mika Kudo",
                      role: "Product manager",
                      initials: "MK",
                    },
                  ].map((item) => (
                    <CarouselItem key={item.name}>
                      <div className="space-y-6 rounded-3xl bg-background p-8 shadow-lg">
                        <p className="text-lg font-medium text-foreground">
                          “{item.quote}”
                        </p>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{item.initials}</AvatarFallback>
                          </Avatar>
                          <div className="space-y-0.5">
                            <p className="text-sm font-medium text-foreground">
                              {item.name}
                            </p>
                            <p className="text-xs">{item.role}</p>
                          </div>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2!" />
                <CarouselNext className="right-2!" />
              </Carousel>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Slides per view",
                values: ["Single", "Multiple"],
              },
              {
                label: "Orientation",
                values: ["Horizontal", "Vertical"],
              },
              {
                label: "Controls",
                values: ["Previous", "Next", "Keyboard arrows"],
              },
              {
                label: "State",
                values: ["Start", "Middle", "End"],
              },
              {
                label: "Loop",
                values: ["True", "False"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
