import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { Avatar, initialsOf } from "./avatar"

test("is a named image with initials hidden from screen readers", () => {
  render(<Avatar name="Carla Reyes" size="lg" />)
  const avatar = screen.getByRole("img", { name: "Carla Reyes" })
  expect(avatar).toHaveAttribute("data-slot", "avatar")
  expect(avatar).toHaveAttribute("data-size", "lg")
  const fallback = avatar.querySelector('[data-slot="avatar-fallback"]')
  expect(fallback).toHaveTextContent("CR")
  expect(fallback).toHaveAttribute("aria-hidden", "true")
})

test("builds initials from one or many words", () => {
  expect(initialsOf("Maria Delgado")).toBe("MD")
  expect(initialsOf("Dana")).toBe("DA")
  expect(initialsOf("Kenji Okafor Jr")).toBe("KJ")
})
