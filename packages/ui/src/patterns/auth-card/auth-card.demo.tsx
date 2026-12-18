import { useState } from "react"
import { bool, str, type DemoMeta, type DemoProps } from "../../demo"
import { Alert } from "../../components/alert/alert"
import { AuthCard, OtpInput, type AuthStep } from "./auth-card"

export const meta: DemoMeta = {
  slug: "auth-card",
  name: "Auth card",
  category: "Forms and inputs",
  description:
    "Two-step passwordless sign-in for Better Auth's combined magic link and 6-digit code: email, then a one-time code with resend, plus a preview slot for zero-secret demo mode.",
  usedBy: ["opening-radar", "iron-sniper"],
  uiSdk: ["@ui-sdk/react/otp-input", "@ui-sdk/react/field", "@ui-sdk/react/input", "@ui-sdk/react/button"],
  behaviors: ["Verifies on the sixth digit", "Shows thrown errors inline"],
  keyboard: [
    { keys: "Enter", action: "Sends the code from the email step, or verifies the code" },
    { keys: "Arrow keys", action: "Move between code slots" },
    { keys: "Control or Command V", action: "Pastes a whole code, dashes removed" },
  ],
  controls: {
    step: { type: "select", label: "Start at", options: ["email", "code"], default: "email" },
    preview: { type: "boolean", label: "Preview mode note", default: true },
  },
  code: (v) =>
    `<AuthCard\n  brand="Opening Radar"\n  onSendCode={(email) => authClient.signIn.magicLink({ email })}\n  onVerifyCode={(email, otp) => authClient.signIn.emailOtp({ email, otp })}${bool(v, "preview") ? `\n  preview={<Alert tone="info">Preview mode: use code 000000.</Alert>}` : ""}\n/>`,
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function SignIn({ start, preview }: { start: AuthStep; preview: boolean }) {
  const [done, setDone] = useState<string>()
  if (done) {
    return (
      <Alert tone="positive" title="Signed in">
        {done} is signed in. In an app this would redirect to /app.
      </Alert>
    )
  }
  return (
    <AuthCard
      key={start}
      brand="Opening Radar"
      defaultStep={start}
      defaultEmail={start === "code" ? "dana@ruizfoods.com" : ""}
      onSendCode={async (email) => {
        await wait(500)
        if (!email.includes("@")) throw new Error("Enter a full email address, like dana@ruizfoods.com.")
      }}
      onVerifyCode={async (email, code) => {
        await wait(500)
        if (code !== "000000") throw new Error("That code did not match. Check the latest email or resend.")
        setDone(email)
      }}
      preview={preview ? <Alert tone="info">Preview mode sends no email. Use code 000000.</Alert> : undefined}
      footer={<span>By signing in you agree to the terms and privacy notice.</span>}
    />
  )
}

export function Demo({ values }: DemoProps) {
  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <SignIn start={str(values, "step", "email") as AuthStep} preview={bool(values, "preview", true)} />
    </div>
  )
}

export function MatrixPreview() {
  return (
    <div style={{ width: 260 }}>
      <OtpInput label="Preview code" defaultValue="482" />
    </div>
  )
}
