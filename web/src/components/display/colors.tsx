export function DisplayColors() {
  return (
    <div className="flex w-full items-center">
      <div className="aspect-square w-1/2 translate-x-1/3 rounded-full border-4 border-secondary bg-foreground"></div>
      <div className="z-10 aspect-square w-1/2 rounded-full border-4 border-secondary bg-primary"></div>
      <div className="z-10 aspect-square w-1/2 -translate-x-1/2 rounded-full border-4 border-secondary bg-background"></div>
    </div>
  )
}
