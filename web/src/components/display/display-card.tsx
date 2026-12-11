import { cn } from "cn"

type Props = React.ComponentProps<"div">

export function DisplayCard({ className, children }: Props) {
  return (
    <div
      className={cn(
        className,
        "flex aspect-square w-full items-center justify-center rounded-4xl bg-background shadow-lg shadow-foreground/2"
      )}
    >
      {children}
    </div>
  )
}
