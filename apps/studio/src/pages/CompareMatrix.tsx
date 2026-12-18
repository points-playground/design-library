import { THEMES } from "@pp/tokens"
import { DEMO_CATEGORIES } from "@pp/ui"
import { NavLink } from "../chrome/NavLink"
import { DEMOS } from "../registry/discover"

export function CompareMatrix() {
  return (
    <div className="flex min-w-0 flex-col gap-6 px-4 pt-6 pb-16 sm:px-8 sm:pt-8 xl:px-10">
      <div className="flex max-w-3xl flex-col gap-2">
        <h1 className="pp-display text-[30px] leading-[1.1] sm:text-[34px]">Theme matrix</h1>
        <p className="text-[15px] leading-[1.55] text-(--pp-ink-2)">
          The same {DEMOS.length} components, each rendered once inside every theme. A component that only looks right in one
          column is a bug in the component, and this page is where it shows.
        </p>
        <p className="text-[13.5px] text-(--pp-ink-3) xl:hidden">The matrix is 1280px wide. Scroll it sideways to see every theme.</p>
      </div>
      <div className="relative overflow-x-auto rounded-(--pp-radius-lg) border border-(--pp-hairline)">
        <table className="w-full min-w-[1280px] table-fixed border-collapse">
          <caption className="pp-visually-hidden">Every component in all four themes</caption>
          <colgroup>
            <col className="w-40" />
            {THEMES.map((theme) => (
              <col key={theme.id} />
            ))}
          </colgroup>
          <thead className="bg-white">
            <tr className="border-b border-(--pp-hairline)">
              <th scope="col" className="px-4 py-3 text-left text-[13px] font-medium text-(--pp-ink-3)">
                Component
              </th>
              {THEMES.map((theme) => (
                <th key={theme.id} scope="col" data-theme={theme.id} className="px-4 py-3 text-left text-[13px] font-medium">
                  <span className="flex items-center gap-2">
                    <span aria-hidden="true" className="size-2.5 rounded-[3px] bg-(--pp-accent)" />
                    {theme.name}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {DEMO_CATEGORIES.map((category) => {
            const demos = DEMOS.filter((demo) => demo.meta.category === category)
            if (demos.length === 0) return null
            return (
              <tbody key={category}>
                <tr>
                  <th colSpan={5} scope="colgroup" className="bg-(--pp-muted) px-4 py-2 text-left text-[12.5px] font-medium text-(--pp-ink-2)">
                    {category}
                  </th>
                </tr>
                {demos.map(({ meta, MatrixPreview }) => (
                  <tr key={meta.slug} className="border-t border-(--pp-hairline-soft) align-middle">
                    <th scope="row" className="px-2 py-3 text-left align-middle font-normal">
                      <NavLink to={{ page: "components", slug: meta.slug }}>{meta.name}</NavLink>
                    </th>
                    {THEMES.map((theme) => (
                      <td key={theme.id} data-theme={theme.id} className="overflow-hidden border-l border-(--pp-hairline-soft) p-3">
                        <div className="flex min-h-24 items-center justify-center overflow-hidden" inert>
                          <MatrixPreview />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            )
          })}
        </table>
      </div>
    </div>
  )
}
