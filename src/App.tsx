import { BrowserRouter, Route, Routes } from "react-router"
import { LandingPage } from "@/pages/landing"
import { LegalPage } from "./pages/legal"
import { Layout } from "./components/layout/layout"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/legal" element={<LegalPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
