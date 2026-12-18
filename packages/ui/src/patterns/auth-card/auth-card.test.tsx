import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"
import { AuthCard, OtpInput } from "./auth-card"

test("sends the code, then verifies a typed 6-digit code", async () => {
  const user = userEvent.setup()
  const onSendCode = vi.fn()
  const onVerifyCode = vi.fn()
  render(<AuthCard onSendCode={onSendCode} onVerifyCode={onVerifyCode} />)
  expect(screen.getByRole("heading", { level: 1, name: "Sign in" })).toBeInTheDocument()
  await user.type(screen.getByRole("textbox", { name: "Email" }), "dana@ruizfoods.com{Enter}")
  expect(onSendCode).toHaveBeenCalledWith("dana@ruizfoods.com")
  expect(await screen.findByRole("heading", { name: "Check your email" })).toBeInTheDocument()
  expect(screen.getByText("dana@ruizfoods.com")).toBeInTheDocument()
  const code = screen.getByRole("textbox", { name: "Verification code" })
  expect(code).toHaveAttribute("autocomplete", "one-time-code")
  await user.type(code, "123456")
  expect(onVerifyCode).toHaveBeenCalledWith("dana@ruizfoods.com", "123456")
})

test("shows a thrown send error inline and stays on the email step", async () => {
  const user = userEvent.setup()
  render(
    <AuthCard
      onSendCode={() => Promise.reject(new Error("That address is not on the invite list."))}
      onVerifyCode={vi.fn()}
    />,
  )
  await user.type(screen.getByRole("textbox", { name: "Email" }), "x@y.co")
  await user.click(screen.getByRole("button", { name: "Send sign-in code & link" }))
  expect(await screen.findByText("That address is not on the invite list.")).toBeInTheDocument()
  expect(screen.getByRole("textbox", { name: "Email" })).toHaveAttribute("aria-invalid", "true")
})

test("a rejected code shows its error, and Use a different email goes back", async () => {
  const user = userEvent.setup()
  render(
    <AuthCard
      defaultStep="code"
      defaultEmail="cole@brandtexcavating.com"
      onSendCode={vi.fn()}
      onVerifyCode={() => Promise.reject(new Error("That code expired."))}
      preview={<p>Preview mode: use 000000</p>}
    />,
  )
  expect(screen.getByText("Preview mode: use 000000")).toBeInTheDocument()
  await user.type(screen.getByRole("textbox", { name: "Verification code" }), "999999")
  expect(await screen.findByText("That code expired.")).toBeInTheDocument()
  expect(screen.getByRole("button", { name: /Resend code in \d+s/ })).toHaveAttribute("aria-disabled", "true")
  await user.click(screen.getByRole("button", { name: "Use a different email" }))
  expect(screen.getByRole("textbox", { name: "Email" })).toHaveValue("cole@brandtexcavating.com")
})

test("OtpInput splits six slots into two groups and reports completion", async () => {
  const user = userEvent.setup()
  const onComplete = vi.fn()
  render(<OtpInput onComplete={onComplete} />)
  const input = screen.getByRole("textbox", { name: "Verification code" })
  await user.type(input, "48a2913")
  expect(onComplete).toHaveBeenCalledWith("482913")
  expect(document.querySelectorAll(".pp-otp-slot")).toHaveLength(6)
  expect(document.querySelector(".pp-otp-separator")).toBeInTheDocument()
})
