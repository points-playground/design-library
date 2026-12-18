import { Toaster } from "@pp/ui"
import { TopChrome } from "./chrome/TopChrome"
import { CompareMatrix } from "./pages/CompareMatrix"
import { ComponentsPage } from "./pages/ComponentWorkbench"
import { Foundations } from "./pages/Foundations"
import { LiveCompositions } from "./pages/LiveCompositions"
import { Overview } from "./pages/Overview"
import { useEffect } from "react"
import { persistTheme, useStudioState } from "./router"

export function App() {
  const { route, theme, view } = useStudioState()
  useEffect(() => persistTheme(theme), [theme])
  return (
    <div data-theme={theme} className="min-h-screen">
      <TopChrome route={route} theme={theme} view={view} />
      <main>
        {route.page === "overview" && <Overview theme={theme} />}
        {route.page === "foundations" && <Foundations />}
        {route.page === "components" && <ComponentsPage slug={route.slug} theme={theme} view={view} />}
        {route.page === "matrix" && <CompareMatrix />}
        {route.page === "compositions" && <LiveCompositions id={route.id} theme={theme} />}
      </main>
      <Toaster />
    </div>
  )
}
