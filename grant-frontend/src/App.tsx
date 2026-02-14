import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { AppLayout } from "@/components/ui/app-layout"
import Landing from "@/pages/Landing"
import Dashboard from "@/pages/Dashboard"
import GrantExplorer from "@/pages/GrantExplorer"
import GrantDetails from "@/pages/GrantDetails"
import Pipeline from "@/pages/Pipeline"
import OrgProfile from "@/pages/OrgProfile"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/grants" element={<GrantExplorer />} />
          <Route path="/grants/:id" element={<GrantDetails />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/organization" element={<OrgProfile />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
