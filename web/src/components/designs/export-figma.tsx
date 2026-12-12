import { useState } from "react"
import { FigmaIcon } from "@/components/shared/figma-icon"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { useDesignStore, type Design } from "@/store/use-design"

/**
 * Exports the active design as the token manifest consumed by the Figma
 * "Iroha Token Importer" plugin: shadcn color tokens (light/dark hex),
 * typography families, base radius and the shadow config.
 *
 * Only tokens are exported. The plugin builds the Button documentation from
 * the native Figma components it generates, so the JSON stays small.
 */

/** "primaryForeground" → "primary-foreground", "chart1" → "chart-1" */
function toKebab(token: string): string {
  return token
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([a-zA-Z])(\d)/g, "$1-$2")
    .toLowerCase()
}

function buildManifest(design: Design) {
  const tokens: Record<string, { light: string; dark?: string }> = {}
  for (const [token, color] of Object.entries(design.colorPalette)) {
    const dark =
      color.darkValue && color.darkValue !== color.value
        ? color.darkValue
        : undefined
    tokens[toKebab(token)] = dark
      ? { light: color.value, dark }
      : { light: color.value }
  }

  return {
    format: "iroha-design-system",
    version: 3,
    name: design.name,
    description: design.description ?? "",
    tokens,
    typography: design.typography ?? { sans: null, serif: null, mono: null },
    radius: design.radius ?? null,
    shadow: design.shadow ?? null,
  }
}

/** Bundles above this size are also downloaded, since pasting is unwieldy. */
const LARGE_BUNDLE_CHARS = 8_000_000

function downloadJson(json: string, filename: string) {
  const blob = new Blob([json], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement("a")
  anchor.href = url
  anchor.download = filename
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

function fileSlug(name: string) {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "design-system"
  )
}

export function ExportFigmaButton({ designId }: { designId: string }) {
  const design = useDesignStore((state) =>
    state.designs.find((d) => d.id === designId)
  )
  const [busy, setBusy] = useState(false)

  const exportManifest = async () => {
    if (!design || busy) return
    setBusy(true)

    try {
      const manifest = buildManifest(design)
      const json = JSON.stringify(manifest)
      const filename = `${fileSlug(design.name)}-figma-tokens.json`

      let copied = false
      try {
        await navigator.clipboard.writeText(json)
        copied = true
      } catch {
        // The clipboard can be blocked; the download still works.
      }

      if (!copied || json.length > LARGE_BUNDLE_CHARS) {
        downloadJson(json, filename)
      }

      if (copied) {
        toast.add({
          title:
            json.length > LARGE_BUNDLE_CHARS
              ? "Tokens copied & downloaded"
              : "Tokens copied",
          description:
            json.length > LARGE_BUNDLE_CHARS
              ? `Paste them into the Iroha Token Importer plugin, or open ${filename}.`
              : "Paste them into the Iroha Token Importer plugin. The plugin generates the Button documentation and the component library.",
          type: "success",
        })
      } else {
        toast.add({
          title: "Tokens downloaded",
          description: `The clipboard was unavailable. Open the plugin and choose ${filename}.`,
          type: "success",
        })
      }
    } catch (error) {
      console.error(error)
      toast.add({
        title: "Export failed",
        description: "The tokens could not be exported. Please try again.",
        type: "error",
      })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Button
      variant="secondary"
      size="lg"
      onClick={exportManifest}
      disabled={busy || !design}
    >
      {busy ? <Spinner className="size-4" /> : <FigmaIcon />}
      {busy ? "Exporting…" : "Export Figma Tokens"}
    </Button>
  )
}
