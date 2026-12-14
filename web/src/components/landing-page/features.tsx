// mx-auto max-w-[1440px] p-4 md:p-8 lg:px-40 lg:py-32
//relative mt-40 flex min-h-screen w-full items-center justify-center overflow-hidden px-4 text-center lg:px-[400px]
export function Features() {
  return (
    <section className="iroha-container relative text-center">
      <div className="z-10 space-y-8">
        <div className="space-y-6">
          <h1 className="text-4xl font-medium lg:text-7xl">
            Simple <span className="font-architects-daughter">Design</span>{" "}
            <br />
            <span className="font-architects-daughter">Clean</span>{" "}
            Documentation
          </h1>
          <p className="text-lg text-balance text-muted-foreground">
            A functional and easy-to-use tool for creating design system.
          </p>
        </div>

        {/* Features Section */}
        <div className="grid gap-6 text-left lg:grid-cols-2">
          <FeatureCard
            title="Components"
            description="Carefully crafted components for a simple and clean look."
            imageSrc="/component.png"
          />
          <FeatureCard
            title="Documentation"
            description="Including a customizable documentation to guide the design."
            imageSrc="/documentation.png"
          />
        </div>
      </div>
    </section>
  )
}

type FeatureCardProps = {
  title: string
  description: string
  imageSrc: string
}

function FeatureCard({ title, description, imageSrc }: FeatureCardProps) {
  return (
    <div className="rounded-[40px] bg-secondary">
      <div className="space-y-2 p-6 lg:p-15">
        <p>{title}</p>
        <h2 className="text-lg font-medium lg:text-2xl">{description}</h2>
      </div>
      <img src={imageSrc} alt="" className="w-full" />
    </div>
  )
}
