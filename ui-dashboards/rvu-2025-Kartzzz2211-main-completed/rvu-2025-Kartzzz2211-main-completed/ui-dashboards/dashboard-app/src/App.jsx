import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Cards1 from './components/Cards1'
import Cards2 from './components/Cards2'
import Charts from './components/Charts'
import Table from './components/Table'
import TablePaginated from './components/TablePaginated'
import './App.css'

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Cards1 />} />
            <Route path="/cards1" element={<Cards1 />} />
            <Route path="/cards2" element={<Cards2 />} />
            <Route path="/charts" element={<Charts />} />
            <Route path="/table" element={<Table />} />
            <Route path="/table-paginated" element={<TablePaginated />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
