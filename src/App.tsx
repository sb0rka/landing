import { BrowserRouter, Route, Routes } from "react-router"
import { LandingPage } from "@/pages/landing"
import { Layout } from "./components/layout/layout"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
