import type { ThemeId, Venture } from "@pp/tokens"
import type { ComponentType } from "react"
import { EstateComp } from "./EstateComp"
import { IronSniper } from "./IronSniper"
import { OpeningRadar } from "./OpeningRadar"
import { Slipmap } from "./Slipmap"

export interface Composition {
  id: Venture
  product: string
  theme: ThemeId
  Component: ComponentType
}

export const COMPOSITIONS: readonly Composition[] = [
  { id: "opening-radar", product: "Opening Radar", theme: "bistro-burgundy", Component: OpeningRadar },
  { id: "iron-sniper", product: "Iron Sniper", theme: "forge-ochre", Component: IronSniper },
  { id: "park-slip-maps", product: "Slipmap", theme: "aegean-coral", Component: Slipmap },
  { id: "estate-comp", product: "Estate Comp", theme: "racing-claret", Component: EstateComp },
]
