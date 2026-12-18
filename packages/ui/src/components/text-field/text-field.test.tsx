import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/react/agent"
import { Search } from "lucide-react"
import { useState } from "react"
import { expect, test, vi } from "vitest"
import { Select } from "../select/select"
import { Switch } from "../switch/switch"
import { TextField } from "./text-field"

const agent = createAgent()

test("labels the input, describes it and reports typing", async () => {
  const onValueChange = vi.fn()
  render(
    <TextField
      label="Owner entity"
      description="As filed with the Texas Secretary of State."
      onValueChange={onValueChange}
      icon={<Search />}
    />,
  )
  const input = screen.getByRole("textbox", { name: "Owner entity" })
  expect(input).toHaveAccessibleDescription("As filed with the Texas Secretary of State.")
  expect(input).not.toHaveAttribute("aria-invalid")
  const user = userEvent.setup()
  await user.tab()
  expect(input).toHaveFocus()
  await user.keyboard("Oak")
  expect(onValueChange).toHaveBeenLastCalledWith("Oak")
  expect(input).toHaveValue("Oak")
})

test("shows an error as invalid and keeps a hidden label as the name", () => {
  render(<TextField label="Cell" hideLabel error="Enter a 10 digit number" defaultValue="512" />)
  const input = screen.getByRole("textbox", { name: "Cell" })
  expect(input).toHaveAttribute("aria-invalid", "true")
  expect(screen.getByText("Enter a 10 digit number")).toBeInTheDocument()
  expect(screen.getByText("Cell")).toHaveClass("pp-visually-hidden")
})

test("follows a controlled value", async () => {
  function Controlled() {
    const [value, setValue] = useState("Casa")
    return (
      <>
        <TextField label="Restaurant" value={value} onValueChange={(next) => setValue(next.toUpperCase())} />
        <output>{value}</output>
      </>
    )
  }
  render(<Controlled />)
  await userEvent.setup().type(screen.getByRole("textbox", { name: "Restaurant" }), "b")
  expect(screen.getByRole("textbox", { name: "Restaurant" })).toHaveValue("CASAB")
})

test("an agent can find and change the form controls", async () => {
  function Form() {
    const [alerts, setAlerts] = useState(false)
    return (
      <form>
        <TextField label="Owner entity" />
        <Select label="Metro" items={["Austin", "Houston", "Dallas"]} defaultValue="Austin" />
        <Switch label="Text alerts" checked={alerts} onCheckedChange={setAlerts} />
      </form>
    )
  }
  render(<Form />)
  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more" && entry.component !== "closed")
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  }
  const labels = components.map((entry) => entry.label)
  for (const label of ["Owner entity", "Metro", "Text alerts"]) {
    expect(labels, `${label} is missing from the snapshot`).toContain(label)
  }
  const result = await agent.act({
    steps: [
      { ref: "Owner entity", action: "setValue", args: ["Pike and Pine Ventures LLC"] },
      { ref: "Metro", action: "setValue", args: ["Houston"] },
      { ref: "Text alerts", action: "setChecked", args: [true] },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  expect(screen.getByRole("textbox", { name: "Owner entity" })).toHaveValue("Pike and Pine Ventures LLC")
  expect(screen.getByRole("combobox", { name: "Metro" })).toHaveTextContent("Houston")
  expect(screen.getByRole("switch", { name: "Text alerts" })).toHaveAttribute("aria-checked", "true")
})
