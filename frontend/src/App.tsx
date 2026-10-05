import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Devices from './pages/Devices'
import Scenarios from './pages/Scenarios'
import ServerMetrics from './pages/ServerMetrics'
import History from './pages/History'
import Settings from './pages/Settings'

function App() {
    return (<BrowserRouter>
        <Routes>
            <Route path="/" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
            <Route path="/devices" element={<DashboardLayout><Devices /></DashboardLayout>} />
            <Route path="/scenarios" element={<DashboardLayout><Scenarios /></DashboardLayout>} />
            <Route path="/server-metrics" element={<DashboardLayout><ServerMetrics /></DashboardLayout>} />
            <Route path="/history" element={<DashboardLayout><History /></DashboardLayout>} />
            <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
        </Routes>
    </BrowserRouter>)
}

export default App
