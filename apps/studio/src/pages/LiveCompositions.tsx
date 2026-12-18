import type { ThemeId } from "@pp/tokens"
import { Switch, Tabs } from "@pp/ui"
import { useState } from "react"
import { COMPOSITIONS } from "../compositions"
import { navigate } from "../router"

export function LiveCompositions({ id, theme }: { id?: string; theme: ThemeId }) {
  const [ownTheme, setOwnTheme] = useState(true)
  const active = COMPOSITIONS.find((composition) => composition.id === id) ?? COMPOSITIONS[0]

  return (
    <div className="flex min-w-0 flex-col gap-6 px-4 pt-6 pb-20 sm:px-8 sm:pt-8 xl:px-10">
      <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end lg:gap-10">
        <div className="flex max-w-3xl flex-col gap-2">
          <h1 className="pp-display text-[30px] leading-[1.1] sm:text-[34px]">Compositions</h1>
          <p className="text-[15px] leading-[1.55] text-(--pp-ink-2)">
            The four approved Pa6 screens rebuilt only from <code className="pp-mono text-[13px]">@pp/ui</code> parts. Every
            table row, filter, drawer, calendar night and button below is live.
          </p>
        </div>
        <Switch
          label="Use each product's own theme"
          description="Turn off to render this screen in the theme chosen above"
          checked={ownTheme}
          onCheckedChange={setOwnTheme}
        />
      </div>
      <Tabs
        aria-label="Product compositions"
        variant="pill"
        value={active.id}
        onValueChange={(value) => navigate({ page: "compositions", id: value })}
        items={COMPOSITIONS.map((composition) => ({
          value: composition.id,
          label: composition.product,
          content: (
            <div
              data-theme={ownTheme ? composition.theme : theme}
              className="@container relative mt-5 overflow-hidden rounded-(--pp-radius-lg) border border-(--pp-hairline)"
            >
              <composition.Component />
            </div>
          ),
        }))}
      />
    </div>
  )
}
