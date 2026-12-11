import {
  ComponentDocLayout,
  DocExample,
  DocGroup,
  DocSection,
  DocSpecs,
  DocTile,
} from "@/components/designs/component-doc"
import { Button } from "@/components/ui/button"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import type { Design } from "@/store/use-design"
import { ShieldCheck } from "lucide-react"

function FourDigit({
  value,
  disabled,
  invalid,
}: {
  value?: string
  disabled?: boolean
  invalid?: boolean
}) {
  return (
    <InputOTP maxLength={4} value={value} disabled={disabled}>
      <InputOTPGroup>
        {[0, 1, 2, 3].map((index) => (
          <InputOTPSlot
            key={index}
            index={index}
            aria-invalid={invalid || undefined}
          />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )
}

export function InputOTPDoc({ design }: { design: Design }) {
  return (
    <ComponentDocLayout
      designId={design.id}
      designName={design.name}
      breadcrumbLabel="Input OTP"
      title="Input OTPs"
      description="An input OTP accepts a short one-time code, one character per slot."
      preview={
        <InputOTP maxLength={4}>
          <InputOTPGroup>
            {[0, 1, 2, 3].map((index) => (
              <InputOTPSlot key={index} index={index} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      }
    >
      <div className="space-y-15">
        <DocSection title="Overview">
          <div className="space-y-12">
            <DocGroup title="Length">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="4 digits">
                  <FourDigit />
                </DocTile>
                <DocTile label="6 digits">
                  <InputOTP maxLength={6}>
                    <InputOTPGroup>
                      {[0, 1, 2].map((index) => (
                        <InputOTPSlot key={index} index={index} />
                      ))}
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      {[3, 4, 5].map((index) => (
                        <InputOTPSlot key={index} index={index} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </DocTile>
                <DocTile label="With label">
                  <div className="space-y-2">
                    <Label>Verification code</Label>
                    <FourDigit />
                  </div>
                </DocTile>
              </div>
            </DocGroup>

            <DocGroup title="States">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <DocTile label="Active">
                  <InputOTP maxLength={4}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} data-active="true" />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                    </InputOTPGroup>
                  </InputOTP>
                </DocTile>
                <DocTile label="Filled">
                  <FourDigit value="2048" />
                </DocTile>
                <DocTile label="Partial">
                  <FourDigit value="20" />
                </DocTile>
                <DocTile label="Invalid">
                  <FourDigit value="20" invalid />
                </DocTile>
                <DocTile label="Disabled">
                  <FourDigit value="2048" disabled />
                </DocTile>
                <DocTile label="Separated">
                  <InputOTP maxLength={6} value="204815">
                    <InputOTPGroup>
                      {[0, 1, 2].map((index) => (
                        <InputOTPSlot key={index} index={index} />
                      ))}
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      {[3, 4, 5].map((index) => (
                        <InputOTPSlot key={index} index={index} />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </DocTile>
              </div>
            </DocGroup>
          </div>
        </DocSection>

        <Separator />

        <DocSection title="Example">
          <DocExample>
            <div className="mx-auto w-full max-w-sm rounded-3xl bg-background p-6 text-center shadow-lg">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-muted">
                <ShieldCheck className="size-6" />
              </div>
              <h3 className="mt-4 font-medium">Check your email</h3>
              <p className="mt-1 text-sm">
                Enter the 6 digit code we sent to ada@example.com.
              </p>
              <div className="mt-5 flex justify-center">
                <InputOTP maxLength={6} value="204815">
                  <InputOTPGroup>
                    {[0, 1, 2].map((index) => (
                      <InputOTPSlot key={index} index={index} />
                    ))}
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    {[3, 4, 5].map((index) => (
                      <InputOTPSlot key={index} index={index} />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
              </div>
              <Button className="mt-5 w-full">Verify code</Button>
              <p className="mt-3 text-xs">
                Didn&apos;t get a code? Resend in 0:24
              </p>
            </div>
          </DocExample>
        </DocSection>

        <Separator />

        <DocSection title="Specs">
          <DocSpecs
            rows={[
              {
                label: "Length",
                values: ["4 digits", "6 digits", "Custom"],
              },
              {
                label: "Slot",
                values: ["36 × 36px", "Joined borders"],
              },
              {
                label: "States",
                values: ["Default", "Active", "Filled", "Invalid", "Disabled"],
              },
              {
                label: "Composition",
                values: ["Group", "Separator", "Label"],
              },
              {
                label: "Input mode",
                values: ["numeric"],
              },
            ]}
          />
        </DocSection>
      </div>
    </ComponentDocLayout>
  )
}
