"use client"

import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field"
import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot } from "@ui-sdk/react/otp-input"
import { Minus, Send } from "lucide-react"
import { useEffect, useState, type FormEvent, type ReactNode } from "react"
import { cx } from "../../lib/cx"
import { Alert } from "../../components/alert/alert"
import { Button } from "../../components/button/button"
import { Card } from "../../components/card/card"
import { Separator } from "../../components/separator/separator"
import { TextField } from "../../components/text-field/text-field"

export interface OtpInputProps {
  label?: string
  hideLabel?: boolean
  length?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onComplete?: (value: string) => void
  description?: ReactNode
  error?: string
  disabled?: boolean
  autoFocus?: boolean
  name?: string
  required?: boolean
  className?: string
}

function range(from: number, to: number) {
  return Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i)
}

export function OtpInput({
  label = "Verification code",
  hideLabel,
  length = 6,
  value,
  defaultValue,
  onValueChange,
  onComplete,
  description,
  error,
  disabled,
  autoFocus,
  name,
  required,
  className,
}: OtpInputProps) {
  const split = length === 6 || length === 8 ? length / 2 : length
  return (
    <Field disabled={disabled} invalid={error ? true : undefined} className={cx("pp-field pp-otp", className)}>
      <FieldLabel className={cx("pp-field-label", hideLabel && "pp-visually-hidden")}>{label}</FieldLabel>
      <OTPInput
        className="pp-otp-input"
        maxLength={length}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange ? (next) => onValueChange(next) : undefined}
        onValueCommit={onComplete ? (next) => onComplete(next) : undefined}
        autoFocus={autoFocus}
        name={name}
        required={required}
        textAlign="center"
      >
        <OTPInputGroup className="pp-otp-group">
          {range(0, split).map((index) => (
            <OTPInputSlot key={index} index={index} className="pp-otp-slot" />
          ))}
        </OTPInputGroup>
        {split < length && (
          <>
            <OTPInputSeparator className="pp-otp-separator">
              <Minus aria-hidden="true" strokeWidth={1.75} />
            </OTPInputSeparator>
            <OTPInputGroup className="pp-otp-group">
              {range(split, length).map((index) => (
                <OTPInputSlot key={index} index={index} className="pp-otp-slot" />
              ))}
            </OTPInputGroup>
          </>
        )}
      </OTPInput>
      {description && <FieldDescription className="pp-field-description">{description}</FieldDescription>}
      {error && (
        <FieldError match className="pp-field-error">
          {error}
        </FieldError>
      )}
    </Field>
  )
}

function messageOf(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : typeof error === "string" && error ? error : fallback
}

function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds)
  useEffect(() => {
    if (left <= 0) return
    const timer = setTimeout(() => setLeft((value) => value - 1), 1000)
    return () => clearTimeout(timer)
  }, [left])
  return [left, setLeft] as const
}

export interface AuthOtpStepProps {
  email: string
  onVerify: (code: string) => unknown
  onResend?: () => unknown
  onChangeEmail?: () => void
  error?: string
  codeLength?: number
  resendCooldown?: number
  title?: ReactNode
  verifyLabel?: string
  headingLevel?: 1 | 2
  autoFocus?: boolean
}

export function AuthOtpStep({
  email,
  onVerify,
  onResend,
  onChangeEmail,
  error,
  codeLength = 6,
  resendCooldown = 30,
  title = "Check your email",
  verifyLabel = "Verify and sign in",
  headingLevel = 1,
  autoFocus = true,
}: AuthOtpStepProps) {
  const [code, setCode] = useState("")
  const [pending, setPending] = useState(false)
  const [ownError, setOwnError] = useState<string>()
  const [resent, setResent] = useState(false)
  const [left, setLeft] = useCountdown(resendCooldown)
  const Heading = headingLevel === 1 ? "h1" : "h2"
  const shownError = ownError ?? error

  const verify = async (value: string) => {
    if (pending || value.length < codeLength) return
    setPending(true)
    setOwnError(undefined)
    try {
      await onVerify(value)
    } catch (caught) {
      setOwnError(messageOf(caught, "That code did not work. Check it or send a new one."))
    } finally {
      setPending(false)
    }
  }

  const resend = async () => {
    setOwnError(undefined)
    setResent(false)
    try {
      await onResend?.()
      setResent(true)
      setCode("")
      setLeft(resendCooldown)
    } catch (caught) {
      setOwnError(messageOf(caught, "We could not send a new code. Try again in a minute."))
    }
  }

  return (
    <form
      className="pp-auth-step"
      aria-busy={pending || undefined}
      onSubmit={(event: FormEvent) => {
        event.preventDefault()
        void verify(code)
      }}
    >
      <div className="pp-auth-heading">
        <Heading className="pp-auth-title">{title}</Heading>
        <p className="pp-auth-description">
          We sent a sign-in link and a {codeLength}-digit code to <strong className="pp-auth-email">{email}</strong>. Open
          the link on this device, or enter the code here.
        </p>
      </div>
      <OtpInput
        length={codeLength}
        value={code}
        onValueChange={(value) => {
          setCode(value)
          if (ownError) setOwnError(undefined)
        }}
        onComplete={(value) => void verify(value)}
        error={shownError}
        disabled={pending}
        autoFocus={autoFocus}
        name="code"
      />
      {resent && !shownError && (
        <Alert tone="positive" live="polite">
          A new code is on its way to {email}.
        </Alert>
      )}
      <Button type="submit" block disabled={pending || code.length < codeLength} focusableWhenDisabled data-pending={pending ? "" : undefined}>
        {pending ? "Checking code" : verifyLabel}
      </Button>
      <div className="pp-auth-links">
        {onResend && (
          <Button type="button" variant="ghost" size="sm" disabled={left > 0} focusableWhenDisabled onClick={resend}>
            {left > 0 ? `Resend code in ${left}s` : "Resend code"}
          </Button>
        )}
        {onChangeEmail && (
          <Button type="button" variant="ghost" size="sm" onClick={onChangeEmail}>
            Use a different email
          </Button>
        )}
      </div>
    </form>
  )
}

export type AuthStep = "email" | "code"

export interface AuthCardProps {
  onSendCode: (email: string) => unknown
  onVerifyCode: (email: string, code: string) => unknown
  onResend?: (email: string) => unknown
  brand?: ReactNode
  title?: ReactNode
  description?: ReactNode
  step?: AuthStep
  defaultStep?: AuthStep
  onStepChange?: (step: AuthStep) => void
  email?: string
  defaultEmail?: string
  onEmailChange?: (email: string) => void
  emailLabel?: string
  emailPlaceholder?: string
  sendLabel?: string
  codeLength?: number
  resendCooldown?: number
  error?: string
  preview?: ReactNode
  footer?: ReactNode
  headingLevel?: 1 | 2
  className?: string
}

export function AuthCard({
  onSendCode,
  onVerifyCode,
  onResend,
  brand,
  title = "Sign in",
  description = "We will email you a sign-in link and a 6-digit code. No password to remember.",
  step,
  defaultStep = "email",
  onStepChange,
  email,
  defaultEmail = "",
  onEmailChange,
  emailLabel = "Email",
  emailPlaceholder = "you@company.com",
  sendLabel = "Send sign-in code & link",
  codeLength = 6,
  resendCooldown = 30,
  error,
  preview,
  footer,
  headingLevel = 1,
  className,
}: AuthCardProps) {
  const [ownStep, setOwnStep] = useState<AuthStep>(defaultStep)
  const [ownEmail, setOwnEmail] = useState(defaultEmail)
  const [pending, setPending] = useState(false)
  const [sendError, setSendError] = useState<string>()
  const currentStep = step ?? ownStep
  const currentEmail = email ?? ownEmail
  const Heading = headingLevel === 1 ? "h1" : "h2"

  const goTo = (next: AuthStep) => {
    if (step === undefined) setOwnStep(next)
    onStepChange?.(next)
  }

  const send = async (event: FormEvent) => {
    event.preventDefault()
    if (pending) return
    setPending(true)
    setSendError(undefined)
    try {
      await onSendCode(currentEmail.trim())
      goTo("code")
    } catch (caught) {
      setSendError(messageOf(caught, "We could not send the email. Check the address and try again."))
    } finally {
      setPending(false)
    }
  }

  return (
    <Card className={cx("pp-auth-card", className)} data-step={currentStep}>
      {brand && <div className="pp-auth-brand">{brand}</div>}
      {currentStep === "email" ? (
        <form className="pp-auth-step" aria-busy={pending || undefined} onSubmit={send}>
          <div className="pp-auth-heading">
            <Heading className="pp-auth-title">{title}</Heading>
            {description && <p className="pp-auth-description">{description}</p>}
          </div>
          <TextField
            label={emailLabel}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            required
            placeholder={emailPlaceholder}
            value={currentEmail}
            onValueChange={(value) => {
              if (email === undefined) setOwnEmail(value)
              onEmailChange?.(value)
              if (sendError) setSendError(undefined)
            }}
            error={sendError ?? error}
            disabled={pending}
          />
          <Button type="submit" block disabled={pending} focusableWhenDisabled data-pending={pending ? "" : undefined}>
            <Send aria-hidden="true" strokeWidth={1.75} />
            {pending ? "Sending" : sendLabel}
          </Button>
        </form>
      ) : (
        <AuthOtpStep
          email={currentEmail}
          codeLength={codeLength}
          resendCooldown={resendCooldown}
          error={error}
          headingLevel={headingLevel}
          onVerify={(code) => onVerifyCode(currentEmail, code)}
          onResend={() => (onResend ?? onSendCode)(currentEmail)}
          onChangeEmail={() => goTo("email")}
        />
      )}
      {preview && (
        <>
          <Separator decorative />
          <div className="pp-auth-preview">{preview}</div>
        </>
      )}
      {footer && <div className="pp-auth-footer">{footer}</div>}
    </Card>
  )
}
