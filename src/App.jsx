import { Routes , Route } from "react-router"
import Report from "./Report"
import Home from "./Pages/Home"

export default function App() {
  return (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Battle" element={<Report />} />
  </Routes>
  )
}