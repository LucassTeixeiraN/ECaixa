import { BrowserRouter, Routes, Route } from "react-router"

import './App.css'

import Sidebar from "./components/sidebar/Sidebar"
import Lancamentos from "./pages/lancamentos/Lancamentos"

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/lancamentos" element={<Lancamentos />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}