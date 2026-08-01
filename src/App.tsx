import { BrowserRouter, Route, Routes } from "react-router-dom"
import { LandingPage } from "@/pages/landing"
import { LegalPage } from "./pages/legal"
import { Layout } from "./components/layout/layout"
import { ThemeProvider } from "./components/theme-provider"

function App() {
  return (
    <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/legal" element={<LegalPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
