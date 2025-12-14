import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout'
import Home from './pages/Home'
import Upload from './pages/Upload'
import Requirements from './pages/Requirements'
import Form from './pages/Form'
import Dashboard from './pages/Dashboard'

function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/upload" element={<Upload />} />
                <Route path="/requirements" element={<Requirements />} />
                <Route path="/form" element={<Form />} />
                <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
        </Layout>
    )
}

export default App
