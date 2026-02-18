import { Routes, Route } from "react-router-dom"
import Landing from "./pages/Landing"
import DevLog from "./pages/DevLog"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dev-log" element={<DevLog />} />
    </Routes>
  )
}
