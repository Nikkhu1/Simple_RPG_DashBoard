import { Routes , Route } from "react-router"
import Report from "./Report"
import Home from "./Pages/Home"
import NotFound from "./Pages/NotFound"

export default function App() {
  return (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Battle" element={<Report />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
  )
}