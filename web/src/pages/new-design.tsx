import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { COLOR_PALETTE_STATER_PACKS } from "@/constants/color-palette"
import { designSchema, type DesignSchema } from "@/schema/design-schema"
import { useDesignStore } from "@/store/use-design"
import {
  getFormProps,
  getInputProps,
  getTextareaProps,
  useForm,
} from "@conform-to/react"
import { parseWithZod } from "@conform-to/zod/v4"
import { useNavigate } from "react-router"
import { motion } from "motion/react"

export function NewDesign() {
  const createDesign = useDesignStore((state) => state.createDesign)
  const setLastDesignId = useDesignStore((state) => state.setLastDesignId)
  const navigate = useNavigate()
  const [form, fields] = useForm<DesignSchema>({
    onValidate({ formData }) {
      return parseWithZod(formData, { schema: designSchema })
    },
    onSubmit(e, { formData }) {
      e.preventDefault()
      const name = formData.get("name") as string
      const description = formData.get("description") as string
      const id = crypto.randomUUID()
      createDesign({
        id,
        name,
        description,
        colorPalette: structuredClone(COLOR_PALETTE_STATER_PACKS),
        typography: { sans: null, serif: null, mono: null },
        radius: null,
        shadow: null,
      })
      setLastDesignId(id)
      navigate(`/designs/${id}`)
      toast.add({
        title: "Design Created",
        description: `Design '${name}' created successfully`,
        type: "success",
      })
    },
    shouldValidate: "onInput",
    shouldRevalidate: "onBlur",
  })

  return (
    <main className="flex min-h-screen items-center justify-center gap-16 p-8">
      {/* Ticket menggantung */}
      <motion.div
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
        dragElastic={0.2}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="relative"
        style={{
          transformOrigin: "top center",
        }}
        animate={{
          rotate: [-2, 2, -2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* String/tali ticket */}
        <div className="absolute top-0 left-1/2 h-20 w-0.5 -translate-x-1/2 -translate-y-full bg-gradient-to-b from-transparent via-zinc-800 to-zinc-900" />

        {/* Lubang ticket */}
        <div className="absolute top-3 left-1/2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-zinc-800 ring-[3px] ring-[#E8E6E1]" />

        {/* Ticket container */}
        <div
          className="relative w-[360px] bg-secondary"
          style={{
            borderRadius: "20px 20px 16px 16px",
          }}
        >
          {/* Notch sudut kiri atas */}
          <div className="absolute top-0 left-0 h-5 w-5 rounded-br-full bg-background" />
          {/* Notch sudut kanan atas */}
          <div className="absolute top-0 right-0 h-5 w-5 rounded-bl-full bg-background" />
          {/* Notch sudut kiri bawah */}
          <div className="absolute bottom-0 left-0 h-5 w-5 rounded-tr-full bg-background" />
          {/* Notch sudut kanan bawah */}
          <div className="absolute right-0 bottom-0 h-5 w-5 rounded-tl-full bg-background" />

          {/* Notch separator 1 kiri - header/content */}
          <div className="absolute top-[115px] left-0 h-6 w-3 rounded-r-full bg-background" />
          {/* Notch separator 1 kanan - header/content */}
          <div className="absolute top-[115px] right-0 h-6 w-3 rounded-l-full bg-background" />

          {/* Notch separator 2 kiri - content/footer */}
          <div className="absolute bottom-[75px] left-0 h-6 w-3 rounded-r-full bg-background" />
          {/* Notch separator 2 kanan - content/footer */}
          <div className="absolute right-0 bottom-[75px] h-6 w-3 rounded-l-full bg-background" />

          {/* Header ticket */}
          <div className="relative px-6 pt-6 pb-5">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h2 className="mb-2 text-[26px] font-bold text-zinc-900">
                  Design System
                </h2>
                <p className="text-xs text-zinc-600">
                  Figma Design System Generator
                </p>
              </div>
              <svg className="h-10 w-10" viewBox="0 0 38 57" fill="none">
                <path
                  d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
                  fill="#1ABCFE"
                />
                <path
                  d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
                  fill="#0ACF83"
                />
                <path
                  d="M0 28.5C0 23.2533 4.25329 19 9.5 19H19V38H9.5C4.25329 38 0 33.7467 0 28.5Z"
                  fill="#A259FF"
                />
                <path
                  d="M0 9.5C0 4.25329 4.25329 0 9.5 0H19V19H9.5C4.25329 19 0 14.7467 0 9.5Z"
                  fill="#FF6154"
                />
                <path
                  d="M19 0H28.5C33.7467 0 38 4.25329 38 9.5C38 14.7467 33.7467 19 28.5 19H19V0Z"
                  fill="#F24E1E"
                />
              </svg>
            </div>
          </div>

          {/* Separator dashed */}
          <div className="relative px-6">
            <div className="border-t border-dashed border-zinc-400" />
          </div>

          {/* Components showcase */}
          <div className="relative bg-white px-6 py-6">
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-[10px] font-medium tracking-wide text-zinc-500 uppercase">
                  Badge
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="default" className="text-[10px]">
                    Primary
                  </Badge>
                  <Badge variant="secondary" className="text-[10px]">
                    Secondary
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    Outline
                  </Badge>
                  <Badge variant="destructive" className="text-[10px]">
                    Destructive
                  </Badge>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-medium tracking-wide text-zinc-500 uppercase">
                  Button
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" className="h-7 text-xs">
                    Default
                  </Button>
                  <Button size="sm" variant="secondary" className="h-7 text-xs">
                    Secondary
                  </Button>
                  <Button size="sm" variant="outline" className="h-7 text-xs">
                    Outline
                  </Button>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-medium tracking-wide text-zinc-500 uppercase">
                  Checkbox
                </p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Checkbox defaultChecked />
                    <label className="text-xs text-zinc-700">
                      Accept terms
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox />
                    <label className="text-xs text-zinc-700">
                      Subscribe to newsletter
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-medium tracking-wide text-zinc-500 uppercase">
                  Radio
                </p>
                <RadioGroup defaultValue="option1" className="gap-1.5">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="option1" />
                    <label className="text-xs text-zinc-700">
                      Default Option
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="option2" />
                    <label className="text-xs text-zinc-700">
                      Alternative Option
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="option3" />
                    <label className="text-xs text-zinc-700">
                      Other Option
                    </label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-medium tracking-wide text-zinc-500 uppercase">
                  Input
                </p>
                <Input placeholder="Type here..." className="h-8 text-xs" />
              </div>
            </div>
          </div>

          {/* Separator dashed */}
          <div className="relative bg-secondary px-6">
            <div className="border-t border-dashed border-zinc-400" />
          </div>

          {/* Footer info */}
          <div className="relative px-6 py-5">
            <div className="text-center">
              <p className="text-[10px] font-medium tracking-wide text-zinc-500 uppercase">
                Built with
              </p>
              <p className="mt-1.5 text-sm font-bold text-zinc-900">
                React + Tailwind CSS
              </p>
              <p className="mt-2 text-[9px] tracking-wide text-zinc-400">
                SHADCN.COM
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Form */}
      <aside className="w-full max-w-md">
        <form {...getFormProps(form)}>
          <Card>
            <CardHeader>
              <CardTitle className="text-4xl">Create New Design</CardTitle>
              <CardDescription>
                Create a new design to start customizing your UI components.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FieldSet>
                <Field>
                  <FieldLabel htmlFor={fields.name.id}>Design Name</FieldLabel>
                  <Input
                    {...getInputProps(fields.name, { type: "text" })}
                    placeholder="Design Name..."
                  />
                  <FieldError>{fields.name.errors}</FieldError>
                </Field>

                <Field>
                  <FieldLabel htmlFor={fields.description.id}>
                    Description
                  </FieldLabel>
                  <Textarea
                    {...getTextareaProps(fields.description)}
                    placeholder="Description of design..."
                  />
                </Field>
                <Button type="submit" variant={"default"}>
                  Create
                </Button>
              </FieldSet>
            </CardContent>
          </Card>
        </form>
      </aside>
    </main>
  )
}
