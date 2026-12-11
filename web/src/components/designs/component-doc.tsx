import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { IrohaLogo } from "@/components/designs/iroha-logo"
import { cn } from "cn"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router"

export function ComponentDocLayout({
  designId,
  designName,
  breadcrumbLabel,
  title,
  description,
  preview,
  previewClassName,
  children,
}: {
  designId: string
  designName: string
  breadcrumbLabel: string
  title: string
  description: string
  preview: React.ReactNode
  previewClassName?: string
  children: React.ReactNode
}) {
  return (
    <main className="space-y-15">
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <IrohaLogo className="size-16" />
          <h1 className="text-2xl font-medium">{designName} Design System</h1>
        </div>

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link to={`/designs/${designId}`}>{designName}</Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <Link to={`/designs/${designId}/components`}>Components</Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{breadcrumbLabel}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>

      <section className="space-y-6">
        <div className="flex justify-center">
          <div
            className={cn(
              "flex items-center justify-center overflow-hidden rounded-4xl bg-secondary p-6",
              !previewClassName && "size-40 lg:size-48",
              previewClassName
            )}
          >
            {preview}
          </div>
        </div>
        <div className="space-y-3 text-center">
          <h1 className="text-[40px] font-medium">{title}</h1>
          <p className="mx-auto max-w-[500px]">{description}</p>
          <Button
            variant="link"
            size="sm"
            nativeButton={false}
            render={
              <Link to={`/designs/${designId}/components`}>
                View component set
                <ArrowUpRight />
              </Link>
            }
          />
        </div>
      </section>

      <Separator />

      {children}
    </main>
  )
}

export function DocSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-8">
      <div className="space-y-1">
        <h2 className="text-2xl font-medium">{title}</h2>
        {description ? <p className="text-sm">{description}</p> : null}
      </div>
      {children}
    </section>
  )
}

export function DocGroup({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">{title}</h3>
      {children}
    </div>
  )
}

export function DocTile({
  label,
  children,
  className,
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className="space-y-3">
      <div
        className={cn(
          "flex aspect-square items-center justify-center rounded-3xl border bg-muted/30 p-6",
          className
        )}
      >
        {children}
      </div>
      <p className="text-sm">{label}</p>
    </div>
  )
}

export function DocExample({ children }: { children: React.ReactNode }) {
  return <div className="rounded-4xl bg-secondary p-6 lg:p-12">{children}</div>
}

export function DocSpecs({
  rows,
}: {
  rows: { label: string; values: string[] }[]
}) {
  return (
    <div className="divide-y border-y">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[140px_1fr] gap-6 py-4 md:grid-cols-[240px_1fr]"
        >
          <p className="text-sm">{row.label}</p>
          <div className="space-y-0.5 text-sm">
            {row.values.map((value) => (
              <p key={value}>{value}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
